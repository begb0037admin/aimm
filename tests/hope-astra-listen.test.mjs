import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const load = async (path) => (await import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL(path, import.meta.url))).toString('base64'))).default;
const site=await load('../standalone/src/index.js'), proxy=await load('../worker/src/index.js');
const env={HOPE_INTERNAL_TOKEN:'internal',HOPE_STT_TOKEN:'legacy',OPENAI_API_KEY:'mock',HOPE_STT_LIMIT:{limit:async()=>({success:true})}};
const frames=48000,wav=Buffer.alloc(44+frames*4);
wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(48000,24);wav.writeUInt32LE(192000,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(frames*4,40);
for(let i=0;i<frames;i++){wav.writeInt16LE(Math.round(Math.sin(i/48000*440*2*Math.PI)*1000),44+i*4);wav.writeInt16LE(500,46+i*4);}
const body={source:'imported-audio',audio:wav.toString('base64'),label:'Vocal',start:4,duration:1,question:'Listen to this stem'};
const siteReq=(b,headers={})=>new Request('https://site.test/api/hope/listen',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(b)});
const proxyReq=(b,token='internal')=>new Request('https://proxy.test/hope/listen',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token,Origin:'https://aimixmasters.com'},body:JSON.stringify(b)});
test('pilot requires signed-in access, rejects unapproved sources and oversized audio',async()=>{
 assert.equal((await site.fetch(siteReq(body),env)).status,401);
 assert.equal((await site.fetch(siteReq({...body,source:'spotify'},{'Cf-Access-Jwt-Assertion':'ok'}),env)).status,400);
 assert.equal((await site.fetch(siteReq({...body,audio:'x'.repeat(5200001)},{'Cf-Access-Jwt-Assertion':'ok'}),env)).status,413);
 assert.equal((await proxy.fetch(proxyReq(body,'legacy'),env)).status,403);
 assert.equal((await proxy.fetch(proxyReq({...body,source:'spotify'}),env)).status,400);
 assert.equal((await proxy.fetch(proxyReq({...body,audio:'YWJj'}),env)).status,400);
 assert.equal((await proxy.fetch(proxyReq({...body,duration:2}),env)).status,400);
});
test('signed-in site forwards real WAV to native Astra, returns completed listening report with no tools',async()=>{
 const old=globalThis.fetch;let payload,requests=0;
 try{
  globalThis.fetch=async(url,options)=>{requests++;
   if(String(url).endsWith('/hope/listen'))return proxy.fetch(new Request('https://proxy.test/hope/listen',options),env);
   assert.equal(url,'https://api.openai.com/v1/responses');
   payload=JSON.parse(options.body);
   return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:'I can hear a sustained tone.'}]}],usage:{input_tokens:100,output_tokens:10}});
  };
  const res=await site.fetch(siteReq(body,{'Cf-Access-Jwt-Assertion':'ok'}),env);
  assert.equal(res.status,200);
  assert.equal((await res.json()).text,'I can hear a sustained tone.');
  assert.equal(requests,2);assert.equal(payload.model,'gpt-6.3-astra');assert.equal(payload.store,false);assert.equal(payload.tools,undefined);
  assert.equal(payload.input[0].content[1].audio_url,'data:audio/wav;base64,'+body.audio);
 }finally{globalThis.fetch=old;}
});
test('upstream refusal or incomplete result is not presented as actual listening',async()=>{
 const old=globalThis.fetch;
 try{globalThis.fetch=async()=>Response.json({status:'incomplete',output:[]});assert.equal((await proxy.fetch(proxyReq(body),env)).status,502);globalThis.fetch=async()=>new Response('no', {status:429});assert.equal((await proxy.fetch(proxyReq(body),env)).status,429);}
 finally{globalThis.fetch=old;}
});
test('only deliberate chat command routes to listener; current normal route and imported PCM remain in place',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const fn=html.match(/function hopeIsListeningRequest\(text\)\{[\s\S]*?\n\}/)[0];
 const queueFn=html.match(/function hopeIsQueueListeningRequest\(text\)\{[^\n]*\}/)[0];
 const namesFn=html.slice(html.indexOf('function hopePlayListeningTarget('),html.indexOf('function hopeIsListeningRequest('));
 const isListen=Function(queueFn+';'+namesFn+';'+fn+'; return hopeIsListeningRequest;')();
 assert.equal(isListen('Hope, listen to the drums in this section. What do you think?'),true);
 for(const spoken of ['Go ahead Hope listen to the drums and bass','Listen to the drums and bass together and recommend any necessary processing','Hope, analyze the 808 and drums together','Could you hear the vocals please?','Hope, check the bass here'])assert.equal(isListen(spoken),true,spoken);
 const scope=Function(queueFn+';'+namesFn+';'+fn+';return hopeNamedListeningTarget;')();
 assert.deepEqual(scope('Go ahead Hope listen to the drums and bass'),{mode:'drums-bass'});
 assert.deepEqual(scope('Hope, analyze the 808 and drums together'),{mode:'drums-bass'});
 assert.equal(isListen('Hope, listen to the instrumental'),true);
 assert.equal(isListen('Hope, listen to vocals only'),true);
 assert.equal(isListen('Hope, listen to drums and bass'),true);
 assert.equal(isListen('Hope, listen to my mix and update my Fix Queue'),true);
 assert.equal(isListen('Hope, can you listen to this part of the song and tell me what you think?'),true);
 assert.equal(isListen('Hope, listen to this section'),true);
 assert.equal(isListen('Hope, can you analyse my mix?'),true);
 const isQueue=Function(queueFn+';return hopeIsQueueListeningRequest;')();
 for(const natural of [
  'Hope, analyze this mix using the strongest sustained section. Tell me the likely style and main mix issues, then update the Fix Queue.',
  'Hope, listen to the loaded audio and update the Fix Queue.',
  'Could you please review my mix and tell me what needs fixing?',
  'Hope, assess the current mix, give me your thoughts and refresh my Fix Queue.',
  'Listen to this mix and tell me what you hear, then update the Fix Queue.',
 ]) {assert.equal(isListen(natural),true,natural);assert.equal(isQueue(natural),true,natural);}
 for(const unrelated of ['How do I analyze my mix?', 'Do not analyze my mix', 'Analyze the Spotify reference track', 'Hope, play the instrumental', 'Hope, show me the Fix Queue', 'Hope, listen to this section'])assert.equal(isQueue(unrelated),false,unrelated);
 assert.equal(isListen('Hope, listen to the loaded audio'),true);

 assert.equal(isListen('Hope, play the instrumental and listen to it'),true);
 assert.equal(isListen('Hope, play that there and listen'),true);
 assert.equal(isListen('Hope, play the instrumental'),false);
 const optedIn=Function('hopeAutoListeningEnabled',queueFn+';'+namesFn+';'+fn+';return hopeIsListeningRequest;')(()=>true);
 assert.equal(optedIn('Hope, play the drums and bass'),true);
 for(const q of ["Hope, let's audition the drum and bass. See how it sounds. Tell me what you can hear.",'Hope, can we monitor the drum and bass? Can you play that in the player and let’s listen and see what we can hear.', 'Hope, play the drum and bass only.',"Play the drum and bass and let’s monitor it. Tell me what you hear.",'Can you play the uh, drum and bass?'])assert.equal(optedIn(q),true,q);

 assert.equal(optedIn('Hope, select the drums and bass and play them'),true);
 assert.equal(optedIn('Hope, play the instrumental'),true);
 assert.equal(optedIn('How do I play the instrumental?'),false);
 assert.equal(isListen('Hope, listen to my mix'),true);
 assert.equal(isListen('listen to this stem and tell me what you hear'),true);
 assert.equal(isListen('what is sidechain compression?'),false);
 assert.equal(isListen('how do I listen to my mix?'),false);
 assert.equal(isListen('Hope, listen to the selected stems'),true);
 assert.match(html,/group\?stemSession\.filter\(s=>stemAuditionKeys\.includes\(s\.key\)/);
 assert.equal(isListen('listen to Spotify'),false);
 assert.match(html,/if\(!pendingImage&&hopeIsListeningRequest\(text\)\)return hopeListenInChat/);
 assert.match(html,/window.hopeImportedMusicExcerpt=async function/);
 assert.match(html,/if\(mcSpotifyIsPlaying\|\|mcSpotifyUsingCompanion\|\|LIVE.active\)throw/);
});

test('explicit Fix Queue listening integrates measured facts, rejects missing/duplicate IDs',async()=>{
 const old=globalThis.fetch;
 const assessment={fixes:[{id:'quiet',title:'Integrated -19.9 LUFS',measured:'-19.9 LUFS, 5.9 dB below target'},{id:'sub',title:'Sub energy',measured:'Sub energy above selected reference'}],metrics:{integratedLufs:-19.9,targetLufs:-14}};
 try{
  let notes=[{id:'quiet',verdict:'refine',note:'Preserve transients; consider mastering only after mix approval.'},{id:'sub',verdict:'defer',note:'Listen to kick and bass in a denser section.'}];
  globalThis.fetch=async(url,options)=>{
   const payload=JSON.parse(options.body);
   assert.match(payload.input[0].content[0].text,/-19.9 LUFS/);
   assert.match(payload.instructions,/every supplied fix exactly once/);
   return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({summary:'A soft low sustained tone, sparse production.',assessments:notes})}]}]});
  };
  const b={...body,assessment};
  const ok=await proxy.fetch(proxyReq(b),env);assert.equal(ok.status,200);
  const actual=await ok.json();assert.deepEqual(actual.assessments,notes);assert.equal(actual.summary,'A soft low sustained tone, sparse production.');
  notes=[notes[0],notes[0]];assert.equal((await proxy.fetch(proxyReq(b),env)).status,502);
  notes=[];assert.equal((await proxy.fetch(proxyReq(b),env)).status,502);
  assert.equal((await proxy.fetch(proxyReq({...b,assessment:{fixes:[assessment.fixes[0],assessment.fixes[0]]}}),env)).status,400);
 }finally{globalThis.fetch=old;}
});

test('normal Hope tools receive current listening evidence without confusing it with stem or full-track measurements',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const helper=html.slice(html.indexOf('function hopeListeningGroundedContext(){'),html.indexOf('const HOPE_LISTENING_COACH_RULES'));
 let notes={};
 const q={list:()=>[{id:'#01',title:'Integrated loudness',why:'Measured -19.9 LUFS'}],breakdownData:()=>({fileSignature:'current-mix',analysisRev:2,listeningAssessments:notes})};
 const read=Function('window',helper+';return hopeListeningGroundedContext;')({MC_FIXQUEUE:q});
 assert.equal(read(),null);
 notes={'#01':{text:'Astra · refine · listened 0.0–20.0s: Preserve headroom.'}};
 const evidence=read();assert.equal(evidence.findings[0].measured,'Measured -19.9 LUFS');assert.match(evidence.source,/NOT a solo stem or an entire-song/);
 assert.equal(evidence.analysis_revision,2);
 notes={};assert.equal(read(),null);
 assert.match(html,/listening_evidence:ctx.listening_evidence/);
 assert.match(html,/full_mix_listening_evidence:hopeListeningGroundedContext\(\)/);
 assert.match(html,/retrieve|read_yt_knowledge on the relevant result/);
 assert.match(html,/do not mark a measured fix done merely because a virtual chain was added/);
 assert.match(html,/result.summary.trim\(\).*?I’ve updated your Fix Queue/);
});

test('Fix Queue excerpt chooses a sustained loud passage rather than the intro or an isolated transient',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const fn=html.slice(html.indexOf('function hopeDenseSectionStart('),html.indexOf('function hopeIsQueueListeningRequest('));
 const select=Function(fn+';return hopeDenseSectionStart;')();
 const rate=2000,make=(sec,amp)=>{const pcm=new Float32Array(sec*rate);for(let i=0;i<pcm.length;i++)pcm[i]=amp(i/rate)*Math.sin(i*.3);return {duration:sec,sampleRate:rate,length:pcm.length,numberOfChannels:1,getChannelData:()=>pcm};};
 const mix=make(100,t=>t<.1?1:t>=51&&t<78?.35:.025);
 const at=select(mix);assert.ok(at>=50&&at<=59,'expected dense body, got '+at);
 assert.equal(select(make(12,()=>.1)),0);
 assert.ok(Math.abs(select(make(90,()=>.2))-35)<=1);
 assert.match(html,/dense\?hopeDenseSectionStart\(refBuffer,20\)/);
});

test('auto-listening respects disabled state, runs once per stable upload and does not supersede duplicate events',async()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const section=html.slice(html.indexOf('let hopeAutoListenTimer='),html.indexOf('async function hopeUsageSendLunaTurn('));
 const {default:vm}=await import('node:vm');
 let current={fileSignature:'trackA',analysisRev:1},enabled=false,requests=0,sequence=0,change;
 const timers=new Map(),events={};
 const checkbox={get checked(){return enabled;},addEventListener:(name,fn)=>{change=fn;}};
 const sandbox={document:{getElementById:id=>id==='hopeAutoListen'?checkbox:{disabled:false}},window:{mcFixQueue:{breakdownData:()=>current},addEventListener:(event,fn)=>events[event]=fn},setTimeout:fn=>{timers.set(++sequence,fn);return sequence;},clearTimeout:id=>timers.delete(id),AbortController,AICHAT:{busy:false,history:[]},aichatStatus(){},aichatRender(){},aichatSave(){},hopeRunListeningRequest:async()=>{requests++;return {reply:'Audio report',queue_updated:true};},hopeOfferCoachingNext:()=> ' Offer lesson or chain.'};
 vm.runInNewContext(section,sandbox);
 const dispatch=()=>events['aimm:analysis-complete']({detail:current});
 const flush=async()=>{const next=[...timers.values()];timers.clear();for(const f of next)await f();};
 dispatch();await flush();assert.equal(requests,0);
 enabled=true;dispatch();dispatch();await flush();assert.equal(requests,1);
 dispatch();await flush();assert.equal(requests,1);
 current={fileSignature:'trackB',analysisRev:2};dispatch();
 current={fileSignature:'trackC',analysisRev:3};dispatch();await flush();assert.equal(requests,2);
 current={fileSignature:'trackD',analysisRev:4};dispatch();enabled=false;change();await flush();assert.equal(requests,2);
 assert.equal(sandbox.AICHAT.history.length,2);
});

test('auto-listen is connected by default, lives under companions, and persists an off choice',async()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 assert.match(html,/<input type="checkbox" id="hopeAutoListen" checked hidden>/);
 assert.ok(html.indexOf('id="settingsPluginCompanion"')<html.indexOf('id="settingsAutoListen"'));
 assert.ok(html.indexOf('id="settingsAutoListen"')<html.indexOf('id="settingsReset"'));
 assert.doesNotMatch(html,/Auto-listen to my uploads/);
 const section=html.slice(html.indexOf('let hopeAutoListenTimer='),html.indexOf('// A tool-heavy voice turn'));
 const {default:vm}=await import('node:vm');
 const persisted=new Map();
 function setup(){
   let change,click;
   const checkbox={checked:true,addEventListener:(event,fn)=>change=fn,dispatchEvent:()=>change()};
   const button={dataset:{},setAttribute(k,v){this[k]=v},addEventListener:(event,fn)=>click=fn};
   const sandbox={document:{getElementById:id=>id==='hopeAutoListen'?checkbox:button},window:{addEventListener(){}},localStorage:{getItem:k=>persisted.get(k)||null,setItem:(k,v)=>persisted.set(k,v)},clearTimeout(){},Event:class{},AbortController};
   vm.runInNewContext(section,sandbox);
   return {checkbox,button,toggle:()=>click()};
 }
 let browser=setup();assert.equal(browser.button.textContent,'Connected');assert.equal(browser.checkbox.checked,true);
 browser.toggle();assert.equal(browser.checkbox.checked,false);assert.equal(browser.button['aria-checked'],'false');
 browser=setup();assert.equal(browser.checkbox.checked,false);assert.equal(browser.button.textContent,'Connect');
 browser.toggle();assert.equal(browser.checkbox.checked,true);assert.equal(setup().checkbox.checked,true);
});

test('listening-based chain writes need a retrieved library video and exact installed ownership evidence',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const src=html.slice(html.indexOf('function hopeListeningChainTurn('),html.indexOf('async function handleToolCall('));
 const current={question:'Create a MixBus plugin chain from what you heard'};
 const guard=Function('HOPE_KB_DECISION','hopeListeningGroundedContext','resolvePubKey','invNorm',src+'\nreturn hopeListeningChainGuard;')(current,()=>({findings:[{}]}),(_,s)=>s.toLowerCase(),s=>String(s).toLowerCase());
 assert.match(guard('Pro-Q','FabFilter'),/Search the knowledge library/);
 current.readVideoIds=['real-video'];
 assert.match(guard('Pro-Q','FabFilter'),/Verify this exact installed/);
 current.verifiedListeningPlugins=[{name:'Pro-Q',publisher:'Other'}];
 assert.match(guard('Pro-Q','FabFilter'),/Verify this exact installed/);
 current.verifiedListeningPlugins.push({name:'Pro-Q',publisher:'FabFilter'});
 assert.equal(guard('Pro-Q','FabFilter'),null);
 assert.match(html,/video_id:reqId,url:knownVideo.url\|\|null/);
});

test('revision comparison keeps only current/prior measured notes and never claims old audio was replayed',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const helper=html.slice(html.indexOf('let HOPE_LISTENING_LATEST='),html.indexOf('const HOPE_LISTENING_COACH_RULES'));
 let bd={fileSignature:'mix-A',analysisRev:1};
 const api=Function('window','hopeListeningGroundedContext',helper+';return {remember:hopeRecordListeningVersion,compare:hopeListeningComparisonContext};')({MC_FIXQUEUE:{breakdownData:()=>bd}},()=>({findings:[]}));
 const record=(sig,rev,lufs)=>({sig,rev,evidence:{metrics:{integratedLufs:lufs}}});
 const excerpt={start:50,duration:20,selection:'sustained-dense'};
 api.remember(record('mix-A',1,-20),excerpt,'Before');
 assert.equal(api.compare(),null);
 bd={fileSignature:'mix-B',analysisRev:2};
 assert.equal(api.compare().previous_assessed_export.metrics.integratedLufs,-20);
 assert.equal(api.compare().current_assessed_export,null);
 api.remember(record('mix-B',2,-16),excerpt,'After');
 const c=api.compare();assert.equal(c.current_assessed_export.metrics.integratedLufs,-16);assert.equal(c.previous_assessed_export.metrics.integratedLufs,-20);
 assert.match(c.guidance,/Only compare these as before\/after if Kev confirms/);
 assert.equal(JSON.stringify(c).includes('mix-A'),false);
});

test('coaching context keeps measurements and audible evidence but does not send massive raw FFT arrays to Luna',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const src=html.slice(html.indexOf('function hopeListeningChainContext('),html.indexOf('function hopeListeningChainGuard('));
 const compact=Function(src+';return hopeListeningChainContext;')();
 const points=Array.from({length:50000},(_,i)=>[i,-90]);
 const full={listening_evidence:{findings:[{assessment:'Heard masking'}]},mix_check:{breakdown:{loudness_vs_target:{lufsI:-19.9}},spectral_balance:{spectrum:points,target_corridor:{label:'Reference',curve_points:points}},stem_sources:[{track_name:'Bass',measurements:{lufs:-22},spectrum:points,spectrum_without_selected:points}],fix_queue:{all:[{id:'#01',why:'-19.9 LUFS'}]}},selected_stem_analysis:{track_name:'Bass',measurements:{lufs:-22},all_sources:[{spectrum:points}]}};
 const c=compact(full);assert.ok(JSON.stringify(c).length<3000);assert.equal(c.mix_check.breakdown.loudness_vs_target.lufsI,-19.9);assert.equal(c.mix_check.stem_sources[0].measurements.lufs,-22);assert.equal(c.listening_evidence.findings[0].assessment,'Heard masking');
 assert.match(html,/return hopeListeningChainTurn\(\)\|\|revisionReview\?hopeListeningChainContext\(ctx\):ctx/);
});

test('successful mix assessment offers a conversational next step with revision-bound choices and no write tools',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const src=html.slice(html.indexOf('let hopeCoachingOffer=null;'),html.indexOf('async function hopeListenInChat('));
 let d={fileSignature:'mix',analysisRev:1};
 const {offer,choose}=Function('window',src+';return {offer:hopeOfferCoachingNext,choose:hopeTakeCoachingChoice};')({mcFixQueue:{breakdownData:()=>d}});
 assert.match(offer(),/lesson.*MixBus chain/);assert.equal(choose('yes please'),'lesson');
 offer();assert.equal(choose('MixBus chain please'),'chain');
 offer();assert.equal(choose('not now'),null);
 offer();d={fileSignature:'other',analysisRev:2};assert.equal(choose('yes'),null);
 offer();assert.equal(choose('tell me the tempo'),null);assert.equal(choose('yes'),null);
 assert.match(html,/const allowedAdviceTools=new Set\(\['get_context','search_yt_knowledge','read_yt_knowledge'/);
 assert.match(html,/coachingChoice&&!allowedAdviceTools.has\(call.name\)/);
});

test('automatic listening suppresses the competing measure-only greeting and keeps the technical source off the spoken summary',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 assert.match(html,/function pushRead\(d, list\)\{\s*if\(hopeAutoListeningEnabled\(\)\|\|buildSelectedStemAnalysisState\(\)\)return/);
 assert.match(html,/rev = thisRev; movesById = \{\}; read = '';\s*if\(hopeAutoListeningEnabled\(\)\)return/);
 assert.match(html,/reply=result.summary.trim\(\)\+'\\n\\nI’ve updated your Fix Queue/);
 assert.match(html,/listening:\{source:result.source,start:result.start,duration:result.duration,selection:result.selection\}/);
 assert.match(html,/Listening to your mix<\/span>/);
});

test('opted-in coaching can ask the listener for a bounded source from a normal conversational turn',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const resolver=html.slice(html.indexOf('function hopeResolveListeningToolRequest('),html.indexOf('// One listener for typed chat'));
 const route=Function('hopeIsListeningRequest',resolver+';return hopeResolveListeningToolRequest;')(()=>false);
 assert.equal(route('Go ahead',{scope:'drums-bass'},true),'Hope, listen to the drums and bass together');
 assert.equal(route('Go ahead',{scope:'drums-bass'},false),null);
 assert.equal(route('Please listen to Spotify',{scope:'current'},true),null);
 assert.equal(route('Don’t listen yet',{scope:'current'},true),null);
 assert.match(html,/handleToolCall\(call.name,args,\{lunaTurn:true,signal\}\)/);
 assert.match(html,/if\(AICHAT.busy&&!context.lunaTurn\)/);
});

test('named playback skips the silent intro using selected PCM; explicit section is not moved',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const fn=html.slice(html.indexOf('function hopeFirstAudibleSection('),html.indexOf('function hopeIsQueueListeningRequest('));
 const first=Function(fn+';return hopeFirstAudibleSection;')();
 const rate=1000,make=(duration,onset,amp)=>{const pcm=new Float32Array(duration*rate);for(let i=onset*rate;i<pcm.length;i++)pcm[i]=amp*Math.sin(i*.3);return {duration,sampleRate:rate,length:pcm.length,numberOfChannels:1,getChannelData:()=>pcm};};
 const bass=make(60,15,.12),drums=make(60,15,.08);
 assert.equal(first([bass,drums],0),15);
 assert.equal(first([bass,drums],45),45);
 assert.equal(first([make(30,30,0)],0),null);
 assert.match(html,/!dense&&named&&!exactPosition&&\(play\|\|start<\.5\)/);
 assert.match(html,/mcTransport\?\.seek\(audible\)/);
 assert.match(html,/if\(play&&!await window\.mcTransport\?\.play\(\)\)/);
});

test('voice MixBus coaching speaks progress and a verified receipt even if final model text is missing',()=>{
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const fn=html.slice(html.indexOf('function hopeMixBusVoiceReceipt('),html.indexOf('async function hopeUsageSendLunaTurn('));
 const receipt=Function(fn+';return hopeMixBusVoiceReceipt;')();
 const step=Function(fn+';return hopeMixBusStepNarration;')();
 assert.match(step('add_plugin_to_bus',{ok:true,added:'Exciter',bus:'808'}),/added Exciter to the bass bus/);
 assert.match(step('set_plugin_settings',{ok:true,plugin:'Exciter',settings:'Gentle saturation for upper harmonics.'}),/Gentle saturation for upper harmonics/);
 assert.equal(step('add_plugin_to_bus',{ok:false,added:'Wrong'}),'');
 assert.match(html,/enqueueSpeech\(step,true\);await speechQueue/);
 const events=[{name:'add_plugin_to_bus',result:{ok:true,added:'Ozone Exciter'}},{name:'set_plugin_settings',result:{ok:true,plugin:'Ozone Exciter',settings:'Gentle saturation'}},{name:'add_plugin_to_bus',result:{ok:false,reason:'Failed',added:'Wrong plugin'}}];
 assert.match(receipt(events),/added Ozone Exciter.*pinned the starting settings for Ozone Exciter/);assert.doesNotMatch(receipt(events),/Wrong plugin/);
 assert.equal(receipt([{name:'inventory_add_to_bus',result:{ok:true,needs_confirmation:true,plugin:'X'}}]),'');
 assert.match(html,/enqueueSpeech\('Right, Kev\. I’m working through the MixBus plan now\.',true\)/);
 assert.match(html,/if\(!speechModelChunks&&finalText.trim\(\)\)enqueueSpeech\(finalText\)/);
 assert.match(html,/enqueueSpeech\(failureReply\);await speechQueue/);
});

test('Deepgram keeps the mic connected during a reply, drains interrupted request, and supports explicit mute and end',async()=>{
 const {default:vm}=await import('node:vm');
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const code=html.slice(html.indexOf('function hopeUsageStopTracks()'),html.indexOf('async function hopeUsageSpeak('));
 const state={continuous:true,processing:false,recording:false,turnId:0,sessionEpoch:1,pendingSpeech:'',interrupted:false,startedAt:0,sessionInputSeconds:0};
 let stopped=0,paused=0,ttsAbort=0,lunaAbort=0,turns=[],socket,finish;
 const stream={getTracks:()=>[{stop(){stopped++;}}]};
 class WS{static OPEN=1;static CLOSING=2;constructor(){socket=this;this.readyState=1;}send(){}close(){this.readyState=3;}}
 class MR{static isTypeSupported(){return true;}start(){this.state='recording';}stop(){this.state='inactive';}}
 const input={value:'',dispatchEvent(){}};
 const context={setTimeout,clearTimeout,HOPE_USAGE_VOICE:state,AICHAT:{busy:false},TTS:{playingIdx:-1,loadingIdx:-1,abort:{abort(){ttsAbort++;}}},EL:{},HOPE_TTS_TAP:{prepare(){}},navigator:{mediaDevices:{getUserMedia:async()=>stream}},window:{MediaRecorder:MR,WebSocket:WS},MediaRecorder:MR,WebSocket:WS,URL,location:{href:'https://aimixmasters.com'},fetch:async()=>({ok:true,json:async()=>({ticket:'fixture',stream_url:'https://example.test/speech'})}),performance:{now:()=>5},document:{getElementById:()=>input},Event:class{},hopeUsageStatus(){},hopeUsageSetMode(){},hopeWebSearchBeginTurn(){},aichatTtsAudioEl:()=>({pause(){paused++;},removeAttribute(){},load(){}}),aichatSend:async()=>{turns.push(input.value);state.lunaAbort={abort(){lunaAbort++;}};await new Promise(r=>finish=r);}};
 vm.createContext(context);vm.runInContext(code,context);
 await vm.runInContext('hopeUsageStartDeepgramStream()',context);socket.onopen();
 const emit=(event,transcript='')=>socket.onmessage({data:JSON.stringify({type:'TurnInfo',event,transcript})});
 emit('EndOfTurn','first request');await Promise.resolve();assert.equal(state.processing,true);assert.equal(stopped,0);assert.equal(socket.readyState,1);
 // First turn was received with no earlier user speech; clear fixture playing marker before simulating an interruption.
 state.interrupted=false;context.TTS.playingIdx=-2;
 emit('StartOfTurn');assert.equal(paused,1);assert.equal(ttsAbort,1);assert.equal(lunaAbort,1);assert.equal(socket.readyState,1);
 emit('Update','play the drums');emit('EndOfTurn','play the drums and bass only');assert.equal(turns.length,1);
 finish();for(let i=0;i<5;i++)await Promise.resolve();
 assert.deepEqual(turns,['first request','play the drums and bass only']);assert.equal(state.processing,true);
 vm.runInContext('hopeUsagePauseMic()',context);assert.equal(state.continuous,true);assert.equal(state.micPaused,true);assert.equal(socket.readyState,3);assert.equal(stopped,1);
 finish();for(let i=0;i<5;i++)await Promise.resolve();assert.equal(state.processing,false);assert.equal(turns.length,2);
 vm.runInContext('hopeUsageEndVoice()',context);assert.equal(state.continuous,false);assert.equal(state.micPaused,false);
});

test('interrupted TTS settles without relying on audio pause or ended events',async()=>{
 const {default:vm}=await import('node:vm');
 const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
 const code=html.slice(html.indexOf('async function hopeUsageSpeak('),html.indexOf('// Explicit opt-in only'));
 const state={turnId:1,lastObjectUrl:'',sessionSpeechChars:0,sessionSpeechCredits:0,sessionSpeechCreditsKnown:true};
 let cleaned=0;
 const audio={dataset:{},duration:3,addEventListener(){},removeEventListener(){},play:async()=>{},pause(){},removeAttribute(){},load(){}};
 const context={HOPE_USAGE_VOICE:state,HOPE_VOICE:{isMuted:()=>false,setSpeaking(){}},TTS:{},HOPE_TTS_TAP:{attach(){},detach(){cleaned++;}},AbortController,setTimeout,clearTimeout,URL:{createObjectURL:()=> 'blob:fixture',revokeObjectURL(){}},aichatStripMd:s=>s,aichatTtsAudioEl:()=>audio,hopeUsageSetMode(){},hopeUsageStatus(){},hopeUsageTurnSummary:()=>'',fetch:async()=>({ok:true,headers:{get:()=>null},blob:async()=>({})})};
 vm.createContext(context);vm.runInContext(code,context);
 const work=vm.runInContext("hopeUsageSpeak('fixture',1)",context);
 for(let i=0;i<10&&!state.speechCancel;i++)await Promise.resolve();
 assert.equal(typeof state.speechCancel,'function');
 state.turnId++;state.speechCancel();await work;
 assert.equal(state.speechCancel,null);assert.equal(cleaned,1);assert.equal(context.TTS.playingIdx,-1);
});
