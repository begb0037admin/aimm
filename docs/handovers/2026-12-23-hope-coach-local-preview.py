"""Read-only, filename-only index of installed vendor preset directories.
Neither opens preset contents nor executes plugins. No user folders, network,
arbitrary paths, preview audio, licence data, or plugin housekeeping.
"""
from pathlib import Path
import hashlib, json, os, re, unicodedata
from datetime import datetime, timezone
from urllib.parse import parse_qs

def preset_norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',str(s)).casefold() if c.isascii() and c.isalnum())

def preset_scan(soundtoys=Path('/Users/Shared/Soundtoys/Soundtoys 5'), audio=Path('/Library/Audio/Presets'), izotope=Path('/Library/Application Support/iZotope')):
    rows={}; found=[]; truncated=False; max_files=30000; walked=0
    def visit(root,vendor,plugin,exts,source):
        nonlocal truncated,walked
        if not root.is_dir() or root.is_symlink():return
        for directory,folders,files in os.walk(root,followlinks=False):
            here=Path(directory)
            rel=here.relative_to(root)
            if len(rel.parts)>8:
                folders[:]=[];truncated=True;continue
            folders[:]=sorted(x for x in folders if not x.startswith('.') and not (here/x).is_symlink() and x.casefold() not in ('user','user presets','custom','custom presets','trash','backup','backups','nks'))
            for file in sorted(files):
                if walked>=max_files:truncated=True;return
                walked+=1
                f=here/file
                if f.is_symlink() or f.suffix.lower() not in exts or file.startswith('.'):continue
                name=f.stem;category=' / '.join(rel.parts) or 'Presets'
                if len(name)>180 or len(category)>240 or len(plugin)>120 or any(ord(c)<32 for c in name+category+plugin):continue
                key=(vendor,plugin,category,name)
                if key not in rows:
                    ident=hashlib.sha256('\0'.join(key).encode('utf-8')).hexdigest()[:20]
                    rows[key]={'id':ident,'publisher':vendor,'plugin':plugin,'name':name,'category':category,'formats':[],'source':source}
                fmt=exts[f.suffix.lower()]
                if fmt not in rows[key]['formats']:rows[key]['formats'].append(fmt)
    if soundtoys.is_dir() and not soundtoys.is_symlink():
        found.append('Soundtoys')
        for d in sorted(soundtoys.iterdir()):
            if d.name in ('Rhythms','ShapeRhythms','StepRhythms','WaveShapes') or d.name.startswith('.'):continue
            visit(d,'Soundtoys',d.name,{'.toy':'Soundtoys preset'},'installed vendor preset folder')
    if audio.is_dir() and not audio.is_symlink():
        for vendor in ('Sonnox','Softube','Plugin Alliance','Universal Audio'):
            vd=audio/vendor
            if not vd.is_dir() or vd.is_symlink():continue
            found.append(vendor)
            for d in sorted(vd.iterdir()):
                if d.name.startswith('.') or d.name=='NKS':continue
                visit(d,vendor,d.name,{'.aupreset':'AU preset','.vstpreset':'VST3 preset','.papreset':'Plugin Alliance preset'},'installed system preset folder')
    if izotope.is_dir() and not izotope.is_symlink():
        found.append('iZotope')
        for d in sorted(izotope.iterdir()):
            if not d.is_dir() or d.is_symlink() or d.name.startswith('.'):continue
            visit(d/'Presets','iZotope',d.name,{'.xml':'iZotope preset'},'installed vendor preset folder')
    items=sorted(rows.values(),key=lambda x:(x['publisher'].casefold(),x['plugin'].casefold(),x['category'].casefold(),x['name'].casefold()))
    return {'schema_version':1,'scanned_at':datetime.now(timezone.utc).isoformat(),'rows':items,'providers':sorted(set(found)),'truncated':truncated,
            'count':len(items),'plugins':len({(x['publisher'],x['plugin']) for x in items})}

def preset_query(index,plugin,publisher='',query='',limit=1000):
    if not plugin or len(plugin)>120 or len(publisher)>120 or len(query)>180:return {'ok':False,'error':'Invalid preset search'}
    pn,vn,qn=map(preset_norm,(plugin,publisher,query))
    matching=[x for x in index['rows'] if preset_norm(x['plugin'])==pn and (not vn or preset_norm(x['publisher'])==vn)]
    providers={x['publisher'] for x in matching}
    if len(providers)>1:return {'ok':False,'error':'Ambiguous plugin publisher'}
    results=[x for x in matching if not qn or qn in preset_norm(x['name']+' '+x['category'])]
    return {'ok':True,'schema_version':1,'plugin':plugin,'publisher':publisher,'count':len(results),'total_for_plugin':len(matching),'catalogue_count':index['count'],'catalogue_plugins':index['plugins'],'providers':index['providers'],'truncated':index['truncated'] or len(results)>limit,'rows':results[:limit]}
#!/usr/bin/env python3
"""Read-only localhost staging bridge for AIMM's approved Plugin Companion origin.
No production changes. The browser uploads only to the normal bounded preview
routes; this bridge never stores audio, inventory or credentials in files.
Start only when Kevin chooses to test the real local installed inventory.
"""
import getpass, http.server, os, re, subprocess, sys, urllib.parse, time, json

PORT=8001
LOCAL='http://127.0.0.1:'+str(PORT)
PREVIEW=os.environ.get('AIMM_COACH_PREVIEW_URL','').rstrip('/')
TOKEN=os.environ.get('AIMM_COACH_PREVIEW_TOKEN','')
if not PREVIEW:
    PREVIEW=input('Private preview origin (without path or token): ').strip().rstrip('/')
u=urllib.parse.urlsplit(PREVIEW)
if u.scheme!='https' or u.path or u.query or u.fragment or not re.fullmatch(r'hope-[a-z0-9-]+-aimm-proxy\.kevinlelitte\.workers\.dev',u.netloc):
    sys.exit('Expected the verified AIMM private preview HTTPS origin.')
if not TOKEN:
    TOKEN=getpass.getpass('Temporary preview access token: ')
if not re.fullmatch(r'[a-f0-9]{64}',TOKEN):
    sys.exit('Invalid temporary access token.')

POST_LIMITS={'/api/hope/native-ticket':0,'/api/hope/listen':5_200_000,'/api/hope/luna':400_000,'/api/hope-explain':59_999,'/api/hope/stt/ticket':0,'/api/hope/stt/probe':0,'/api/hope/tts':15000,'/api/hope/read-aloud':15000}
STATIC={'/','/index.html','/vocal-favs.js','/publisher-names.js','/uad-licence.js','/mwtm-cue-map.js','/standalone-tools.js','/vocal-favs.json','/uad-licence.json','/fonts/inter-latin-wght.woff2','/fonts/roboto-latin-wght.woff2','/kb/user-videos','/kb/transcript'}
def eligible_get(path):
    return path in STATIC or re.fullmatch(r'/docs/knowledge/(?:index\.json|kb-search-index\.json|[A-Za-z0-9_-]{1,160}\.md)',path)

class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.0'
    def log_message(self,*args):
        # Do not log URL/query, auth, content, or filenames.
        pass
    def send_error_plain(self,code,msg):
        self.send_response(code);self.send_header('Content-Type','text/plain; charset=utf-8');self.send_header('Cache-Control','no-store');self.end_headers()
        self.wfile.write(msg.encode('utf-8'))
    def origin_ok(self):
        if self.headers.get('Host')!='127.0.0.1:'+str(PORT):
            return False
        site=self.headers.get('Sec-Fetch-Site','none')
        if site in ('none','same-origin'):
            return True
        return self.command=='GET' and urllib.parse.urlsplit(self.path).path in ('/','/index.html') and self.headers.get('Sec-Fetch-Mode')=='navigate'
    def do_GET(self):
        if not self.origin_ok():return self.send_error_plain(403,'Local AIMM origin required.')
        parts=urllib.parse.urlsplit(self.path)
        if parts.path=='/api/hope/plugin-presets' and not parts.scheme and not parts.netloc:
            # Explicit same-origin request; never relay locally installed preset names.
            if self.headers.get('Sec-Fetch-Site') not in (None,'none','same-origin'):
                return self.send_error_plain(403,'Local AIMM origin required.')
            try:
                qs=parse_qs(parts.query,keep_blank_values=True,max_num_fields=3)
                if any(k not in ('plugin','publisher','q') or len(v)!=1 for k,v in qs.items()):return self.send_error_plain(400,'Invalid preset search.')
                plugin=qs.get('plugin',[''])[0];publisher=qs.get('publisher',[''])[0];query=qs.get('q',[''])[0]
                if not plugin or len(plugin)>120 or len(publisher)>120 or len(query)>180:return self.send_error_plain(400,'Invalid preset search.')
                payload=json.dumps(preset_query(preset_scan(),plugin,publisher,query),ensure_ascii=False).encode()
            except Exception:return self.send_error_plain(503,'Local preset scan unavailable.')
            self.send_response(200);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(payload);return
        if parts.scheme or parts.netloc or not eligible_get(parts.path):return self.send_error_plain(404,'Not part of the private coaching preview.')
        self.relay(None)
    def do_POST(self):
        if not self.origin_ok() or self.headers.get('Origin')!=LOCAL:
            return self.send_error_plain(403,'Local AIMM origin required.')
        parts=urllib.parse.urlsplit(self.path)
        if parts.path=='/api/hope/native-ticket' and not parts.query and not parts.scheme and not parts.netloc:
            signed=os.environ.get('AIMM_NATIVE_VOICE_TICKET','')
            if signed and time.time()<float(os.environ.get('AIMM_NATIVE_VOICE_TICKET_EXPIRES','0')):
                payload=json.dumps({'signed_url':signed}).encode()
                self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(payload);return
            if signed:return self.send_error_plain(410,'Private voice ticket expired. Ask Adam to renew the preview.')
        cap=POST_LIMITS.get(parts.path)
        if cap is None or (parts.query and not (parts.path=='/api/hope/stt/probe' and re.fullmatch(r'ticket=[0-9a-f.%-]+',parts.query))) or parts.scheme or parts.netloc:return self.send_error_plain(404,'Not part of the coaching pilot.')
        try:length=int(self.headers.get('Content-Length','0'))
        except ValueError:return self.send_error_plain(400,'Invalid request length.')
        if length<0 or length>cap or (cap>0 and length<1):return self.send_error_plain(413,'Request exceeds the private preview limit.')
        if cap>0 and not self.headers.get('Content-Type','').startswith('application/json'):return self.send_error_plain(415,'JSON required.')
        data=self.rfile.read(length)
        if len(data)!=length:return self.send_error_plain(400,'Incomplete request.')
        self.relay(data)
    def relay(self,data):
        # Use curl's system TLS trust and proxy support. Pass the temporary
        # token through an inherited pipe rather than a process argument,
        # on-disk config, browser storage or log.
        rfd,wfd=os.pipe()
        process=None
        try:
            config='header = "Cookie: __Host-aimm-coach-pilot='+TOKEN+'"\n'
            if data is not None:
                config+='header = "Origin: '+PREVIEW+'"\nheader = "Content-Type: application/json"\n'
            os.write(wfd,config.encode());os.close(wfd);wfd=None
            args=['curl','--silent','--show-error','--max-time','110','--include','--no-buffer','--suppress-connect-headers','--config','/dev/fd/'+str(rfd)]
            if data is not None:args+=['--request','POST','--data-binary','@-']
            args+=[PREVIEW+self.path]
            process=subprocess.Popen(args,stdin=subprocess.PIPE if data is not None else subprocess.DEVNULL,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,pass_fds=(rfd,))
            os.close(rfd);rfd=None
            if data is not None:
                process.stdin.write(data);process.stdin.close()
            # Intermediate HTTP 100 is legal. Never follow redirects.
            while True:
                status_line=process.stdout.readline().decode('ascii','replace').strip()
                if not re.match(r'^HTTP/[^ ]+ [0-9]{3}',status_line):raise RuntimeError('No HTTPS response')
                status=int(status_line.split()[1]);headers={}
                while True:
                    line=process.stdout.readline()
                    if line in (b'\r\n',b'\n',b''):break
                    if b':' in line:
                        name,value=line.split(b':',1);headers[name.decode('ascii','ignore').lower()]=value.decode('latin1').strip()
                if not (100<=status<200):break
            self.send_response(status)
            self.send_header('Content-Type',headers.get('content-type','application/octet-stream'))
            self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff')
            self.send_header('Referrer-Policy','no-referrer');self.send_header('Content-Security-Policy',"frame-ancestors 'none'")
            self.end_headers()
            while True:
                chunk=process.stdout.read1(16384)
                if not chunk:break
                self.wfile.write(chunk);self.wfile.flush()
        except (BrokenPipeError,ConnectionResetError):
            return
        except Exception:
            try:self.send_error_plain(502,'Private coaching preview is unavailable or expired.')
            except Exception:pass
        finally:
            if rfd is not None:os.close(rfd)
            if wfd is not None:os.close(wfd)
            if process is not None:
                if process.poll() is None:process.terminate()
                try:process.wait(timeout=3)
                except subprocess.TimeoutExpired:process.kill()

if __name__=='__main__':
    print('AIMM private coaching preview at '+LOCAL+' (Ctrl-C to stop).')
    http.server.ThreadingHTTPServer(('127.0.0.1',PORT),Handler).serve_forever()
