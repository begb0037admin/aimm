#!/usr/bin/env python3
"""Read-only localhost staging bridge for AIMM's approved Plugin Companion origin.
No production changes. The browser uploads only to the normal bounded preview
routes; this bridge never stores audio, inventory or credentials in files.
Start only when Kevin chooses to test the real local installed inventory.
"""
import getpass, http.server, os, re, subprocess, sys, urllib.parse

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

POST_LIMITS={'/api/hope/listen':5_200_000,'/api/hope/luna':400_000,'/api/hope-explain':59_999,'/api/hope/stt/ticket':0,'/api/hope/stt/probe':0,'/api/hope/tts':15000,'/api/hope/read-aloud':15000}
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
        if parts.scheme or parts.netloc or not eligible_get(parts.path):return self.send_error_plain(404,'Not part of the private coaching preview.')
        self.relay(None)
    def do_POST(self):
        if not self.origin_ok() or self.headers.get('Origin')!=LOCAL:
            return self.send_error_plain(403,'Local AIMM origin required.')
        parts=urllib.parse.urlsplit(self.path)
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
