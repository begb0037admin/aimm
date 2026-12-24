const REPO_ROOT='https://raw.githubusercontent.com/begb0037admin/aimm/489d330a9a7674db9f9273f19fc91fb693122370/';
const BASE_URL=REPO_ROOT+'standalone/assets/';
const COOKIE='__Host-aimm-coach-pilot';
const MAX_AGE=5400;
const secureHeaders={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"frame-ancestors 'none'"};
const utf8=new TextEncoder(),LUNA_MAX_TOOLS=128,LUNA_MAX_REQUEST_BYTES=400000;
const hex=buf=>Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('');
const hash=async text=>hex(await crypto.subtle.digest('SHA-256',utf8.encode(text)));
function corsHeaders(){return secureHeaders;}
function corsJsonResponse(value,status){return Response.json(value,{status,headers:secureHeaders});}
async function boundedText(req,cap){
 const reader=req.body?.getReader();if(!reader)throw Error('empty');const chunks=[];let n=0;
 while(true){const p=await reader.read();if(p.done)break;n+=p.value.byteLength;if(n>cap){await reader.cancel();throw Error('request too large');}chunks.push(p.value);}
 const bytes=new Uint8Array(n);let pos=0;for(const chunk of chunks){bytes.set(chunk,pos);pos+=chunk.byteLength;}
 return new TextDecoder().decode(bytes);
}
async function readJson(req){return JSON.parse(await boundedText(req,LUNA_MAX_REQUEST_BYTES));}
async function match(a,b){if(!a||!b||a.length>256)return false;const x=await hash(a),y=await hash(b);let diff=0;for(let i=0;i<x.length;i++)diff|=x.charCodeAt(i)^y.charCodeAt(i);return diff===0;}
function login(){return new Response(`<!doctype html><meta name="referrer" content="no-referrer"><title>AIMM private coaching pilot</title><body style="font-family:system-ui;background:#141719;color:white;padding:2em"><h1>AIMM · private coaching pilot</h1><p id="msg">Opening the temporary test…</p><script>(async()=>{const token=location.hash.slice(1);history.replaceState(null,'',location.pathname);if(!token){document.getElementById('msg').textContent='Use the private test link supplied by Dot.';return;}const r=await fetch('/pilot-login',{method:'POST',body:token});if(r.ok)location.replace('/index.html');else document.getElementById('msg').textContent='Private test link expired or invalid.'})().catch(()=>document.getElementById('msg').textContent='Unable to open the private test.');</script>`,{headers:{...secureHeaders,'Content-Type':'text/html; charset=utf-8'}})}
function fullPage(text){let rows=text.split('\n');for(const [i,old,add] of PATCH.hunks.slice().reverse()){if(JSON.stringify(rows.slice(i,i+old.length))!==JSON.stringify(old))throw Error('patch does not match');rows.splice(i,old.length,...add);}return rows.join('\n');}
function verifiedStagePage(candidate){
 const anchor="const AIMM_PROXY_URL = 'https://aimm-proxy.kevinlelitte.workers.dev';";
 if(candidate.split(anchor).length!==2)throw Error('preview route anchor changed');
 const voiceStart="EL.conversation = await sdk.Conversation.startSession({\n      agentId,";
 if(candidate.split(voiceStart).length!==2)throw Error('native SDK anchor changed');
 return candidate.replace(voiceStart,"const pilotSigned=await fetch('/api/hope/native-ticket',{method:'POST'});if(!pilotSigned.ok)throw Error('Private Hope voice could not connect.');const pilotVoice=await pilotSigned.json();if(!pilotVoice.signed_url)throw Error('Missing private voice ticket.');EL.conversation = await sdk.Conversation.startSession({\n      signedUrl:pilotVoice.signed_url,")
  .replace("const mayFailOver = accountChoice === 'auto'", "const mayFailOver = false && accountChoice === 'auto'")
  .replace(anchor,"const AIMM_PROXY_URL = location.origin;")
  .replace('</head>','<script>if(location.hash)history.replaceState(null,"",location.pathname)</script></head>')
  .replace(/<body[^>]*>/i,m=>m+'<div style="background:#603804;color:#fff;font:12px system-ui;padding:4px;text-align:center">PRIVATE COACHING PILOT · owned audio only · virtual chain only · no live changes</div>')
  .replace('</body>',"<script>hopeUsageGetMode=()=> 'agent';try{hopeUsagePaintRoute()}catch(_){}</script></body>")
  .replace('</body>',"<script>const pilotAllowed=new Set("+JSON.stringify(ALLOWED)+");window.__AIMM_PRIVATE_ALLOWED=pilotAllowed;const pilotSelect=hopeUsageSelectTools;hopeUsageSelectTools=(utterance)=>pilotSelect(utterance).filter(t=>pilotAllowed.has(t.name));</script></body>");
}
function mime(asset){return asset.endsWith('.js')?'application/javascript; charset=utf-8':asset.endsWith('.json')?'application/json; charset=utf-8':asset.endsWith('.woff2')?'font/woff2':asset.endsWith('.md')||asset.endsWith('.txt')?'text/plain; charset=utf-8':'application/octet-stream';}
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(Date.now()>EXPIRES)return new Response('Private pilot expired.',{status:410,headers:secureHeaders});
 if(url.pathname==='/pilot-login'&&request.method==='POST'){
  if(request.headers.get('Origin')!==url.origin)return new Response('Denied',{status:403,headers:secureHeaders});
  let token;try{token=await boundedText(request,256);}catch(_){return new Response('Denied',{status:403,headers:secureHeaders});}
  if(!await match(token,env.PILOT_STAGE_TOKEN))return new Response('Denied',{status:403,headers:secureHeaders});
  return new Response('OK',{headers:{...secureHeaders,'Set-Cookie':COOKIE+'='+env.PILOT_STAGE_TOKEN+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age='+Math.min(MAX_AGE,Math.floor((EXPIRES-Date.now())/1000))}});
 }
 // A private, short-lived signed speech ticket is the only exception to
 // cookie authentication for the socket, so the approved localhost Mac
 // preview can use the same safe endpoint without copying long-lived secrets.
 if(url.pathname==='/api/hope/stt/stream'){
   const webOrigin=request.headers.get('Origin')||'';
   if(![url.origin,'http://127.0.0.1:8001'].includes(webOrigin)||request.method!=='GET')return new Response('Denied',{status:403,headers:secureHeaders});
   const target=new URL('/hope/stt/stream'+url.search,url.origin);
   return routePilotVoice(new Request(target,{headers:request.headers,method:'GET'}),{HOPE_INTERNAL_TOKEN:env.PILOT_STAGE_TOKEN,HOPE_STT_LIMIT:env.HOPE_STT_LIMIT,DEEPGRAM_API_KEY:env.DEEPGRAM_API_KEY});
 }
 const supplied=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 if(!await match(supplied,env.PILOT_STAGE_TOKEN))return request.method==='GET'&&(url.pathname==='/'||url.pathname==='/index.html')?login():new Response('Private pilot sign-in required',{status:401,headers:secureHeaders});
 const route=url.pathname;
 if(request.method==='POST'&&route==='/api/hope/native-ticket'){
  if(request.headers.get('Origin')!==url.origin)return new Response('Denied',{status:403,headers:secureHeaders});
  // This is the isolated owner-only branch; never fall back to main or use a client-supplied agent.
  const u=new URL('https://api.elevenlabs.io/v1/convai/conversation/get_signed_url');
  u.searchParams.set('agent_id','agent_9001m42hnyrwedts40en5a5npapp');
  u.searchParams.set('branch_id','agtbrch_9601makrftz5fr191hpqjx27th21');
  u.searchParams.set('version_id','agtvrsn_6901makx65yneba9fnq15dh6vbvj');
  const key=env.ELEVENLABS_API_KEY||env.ELEVENLABS_DEFAULT_API_KEY;
  if(!key)return corsJsonResponse({error:'Private voice unavailable'},503);
  const r=await fetch(u,{headers:{'xi-api-key':key}});
  if(!r.ok)return corsJsonResponse({error:'Private branch voice unavailable',status:r.status},502);
  const data=await r.json();
  if(typeof data.signed_url!=='string'||!data.signed_url.startsWith('wss://'))return corsJsonResponse({error:'Invalid private voice ticket'},502);
  return corsJsonResponse({signed_url:data.signed_url},200);
 }
 if(request.method==='POST'&&['/api/hope/stt/ticket','/api/hope/stt/probe','/api/hope/tts','/api/hope/read-aloud'].includes(route)){
   if(request.headers.get('Origin')!==url.origin)return new Response('Denied',{status:403,headers:secureHeaders});
   const target=new URL(route.slice(4)+url.search,url.origin);
   const headers=new Headers({Authorization:'Bearer '+env.PILOT_STAGE_TOKEN});
   let body;
   if(route==='/api/hope/tts'||route==='/api/hope/read-aloud'){
     try{body=await boundedText(request,15000);}catch(_){return corsJsonResponse({error:'Speech request too large or invalid'},400);}
     headers.set('Content-Type','application/json');
   }
   const v=await routePilotVoice(new Request(target,{method:'POST',headers,body}),{HOPE_INTERNAL_TOKEN:env.PILOT_STAGE_TOKEN,HOPE_STT_LIMIT:env.HOPE_STT_LIMIT,DEEPGRAM_API_KEY:env.DEEPGRAM_API_KEY,HOPE_USAGE_TTS_API_KEY:env.HOPE_USAGE_TTS_API_KEY});
   if(route==='/api/hope/stt/ticket'&&v.ok){const data=await v.json();return corsJsonResponse({...data,stream_url:url.origin+'/api/hope/stt/stream'},200);}
   return v;
 }
 if(request.method==='POST'&&['/api/hope/listen','/api/hope/luna','/api/hope-explain'].includes(route)){
  if(request.headers.get('Origin')!==url.origin||!request.headers.get('Content-Type')?.startsWith('application/json'))return new Response('Denied',{status:403,headers:secureHeaders});
  let body;const target=route==='/api/hope/listen'?'/hope/listen':'/hope/luna';
  if(target==='/hope/luna'){
    try{
      const b=JSON.parse(await boundedText(request,LUNA_MAX_REQUEST_BYTES));
      if(!Array.isArray(b.input)||!b.input.length||b.input.length>(b.coaching_chain===true?48:24)||b.tools?.some(t=>t.type!=='function'||!ALLOWED.includes(t.name))||route==='/api/hope-explain'&&b.tools?.length)throw Error('scope');
      body=JSON.stringify(b);
    }catch(_){return corsJsonResponse({error:'Invalid or out-of-scope pilot reasoning request'},400);}
  }else body=request.body;
  const h=new Headers({'Content-Type':'application/json',Authorization:'Bearer '+env.HOPE_INTERNAL_TOKEN});
  return routePilotAI(new Request('https://aimm-proxy.internal'+target,{method:'POST',headers:h,body,signal:request.signal}),env);
 }
 if(request.method==='GET'&&route==='/kb/user-videos')return corsJsonResponse({videos:await env.AIMM_KV?.get('yt-user:index','json')||[]},200);
 if(request.method==='GET'&&route==='/kb/transcript'){
   const id=url.searchParams.get('id')||'';
   if(!/^[A-Za-z0-9_-]{11}$/.test(id))return corsJsonResponse({error:'Invalid video ID'},400);
   const video=await env.AIMM_KV?.get('yt-user:'+id,'json');
   return video?corsJsonResponse(video,200):corsJsonResponse({error:'Transcript not found'},404);
 }
 // The pinned real BM25 index and transcripts are read-only; existing
 // semantic retrieval degrades to BM25 if vector/rerank is unavailable.
 if(route.startsWith('/api/')||route.startsWith('/kb/'))return new Response('Other services disabled in this private pilot',{status:503,headers:secureHeaders});
 if(request.method!=='GET')return new Response('Not found',{status:404,headers:secureHeaders});
 try{
  if(route==='/'||route==='/index.html'){
   const res=await fetch(BASE_URL+'index.html');if(!res.ok)throw Error('base unavailable');
   const original=await res.text();if(await hash(original)!==PATCH.base)throw Error('base digest');
   const candidate=fullPage(original);if(await hash(candidate)!==PATCH.target)throw Error('candidate digest');
   return new Response(verifiedStagePage(candidate),{headers:{...secureHeaders,'Content-Type':'text/html; charset=utf-8'}});
  }
  const asset=route.slice(1);
  let dest;
  if(PATCH.files.includes(asset))dest=BASE_URL+asset;
  else if(/^docs\/knowledge\/(?:index\.json|kb-search-index\.json|[A-Za-z0-9_-]{1,160}\.md)$/.test(asset))dest=REPO_ROOT+asset;
  else return new Response('Not found',{status:404,headers:secureHeaders});
  const r=await fetch(dest);return new Response(r.body,{status:r.status,headers:{...secureHeaders,'Content-Type':mime(asset)}});
 }catch(e){return new Response('Preview source verification failed',{status:502,headers:secureHeaders});}
}};
