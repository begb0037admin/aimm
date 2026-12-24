from pathlib import Path
import subprocess,re,json,hashlib,time
root=Path.cwd()
out=root.parent/'hope-coach-stage'
base=subprocess.check_output(['git','show','HEAD:standalone/assets/index.html'])
target=Path('standalone/assets/index.html').read_bytes()
diff=subprocess.check_output(['git','diff','HEAD','--unified=0','--','standalone/assets/index.html']).decode().splitlines()
hunks=[];now=None
for line in diff:
 m=re.match(r'@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@',line)
 if m:
  n=int(m.group(2) or 1);now=[int(m.group(1))-(1 if n else 0),[],[]];hunks.append(now)
 elif now is not None:
  if line.startswith('-'):now[1].append(line[1:])
  elif line.startswith('+'):now[2].append(line[1:])
lines=base.decode().split('\n')
for i,old,new in reversed(hunks):
 assert lines[i:i+len(old)]==old
 lines[i:i+len(old)]=new
assert '\n'.join(lines).encode()==target
worker=Path('worker/src/index.js').read_text()
a=worker.index("    if (url.pathname === '/hope/listen') {")
b=worker.index("    // /hope/ai",a)
route=worker[a:b]
authstart=worker.index('function hopeAuth(');authend=worker.index('\n}',authstart)+2
auth=worker[authstart:authend]
files=[str(x.relative_to('standalone/assets')) for x in Path('standalone/assets').rglob('*') if x.is_file() and x.name not in ['_headers','index.html','hope-tools-manifest.json']]
meta={'hunks':hunks,'base':hashlib.sha256(base).hexdigest(),'target':hashlib.sha256(target).hexdigest(),'files':files}
allowed=['listen_to_audio','get_context','search_yt_knowledge','read_yt_knowledge','inventory_search','inventory_summary','get_library','list_plugins','vocal_favorites_read','add_plugin_to_bus','set_plugin_settings','remove_plugin_from_bus','clear_bus','move_plugin','clear_plugin_settings','search_plugin_presets','set_plugin_preset','export_mixbus_plan','inventory_add_to_bus','switch_tab','cue_video','set_stem_selection']
# Private startup source is a pinned, public-code asset with checked patch/digest.
head='const EXPIRES='+str(int((time.time()+5400)*1000))+';\nconst PATCH='+json.dumps(meta,ensure_ascii=False)+';\nconst ALLOWED='+json.dumps(allowed)+';\n'+auth+'\nasync function routePilotAI(request,env){const url=new URL(request.url),origin="https://aimixmasters.com";\n'+route+'\nreturn new Response("Not found",{status:404});\n}'
voice_helpers=worker[worker.index('async function speechTicketRateKey('):worker.index('async function readJson(')]
speech=worker[worker.index("    if (url.pathname === '/hope/stt/ticket')"):worker.index('    // /hope/stt — short,')]
tts=worker[worker.index("    if (url.pathname === '/hope/tts'"):worker.index('    // /captures — durable')]
head+='\n'+voice_helpers+'\nasync function routePilotVoice(request,env){const url=new URL(request.url),origin=url.origin;\n'+speech+tts+'\nreturn new Response("Not found",{status:404});\n}\n'
(out/'preview.mjs').write_text(head+'\n'+(out/'wrapper.mjs').read_text())
print('Verified base/target SHA256',meta['base'][:12],meta['target'][:12],len(hunks),'patch hunks')
