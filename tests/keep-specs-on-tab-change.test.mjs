import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf('  function mcLiveSpecsStage('),html.indexOf('  function mcSpotifyCompanionFetch'));
function setup(){
  const calls=[],panel={active:true,classList:{contains(){return panel.active;}}};
  let observer,session=0;
  const specs={clearLive(){calls.push('clear');},setLive(){calls.push('set');}};
  const context=vm.createContext({
    window:{MC_SPECS:specs},MC_SPECS:specs,document:{getElementById(){return panel;}},
    MutationObserver:class{constructor(callback){observer=callback;}observe(){}},
    setInterval(){return 1;},clearInterval(){},console,
    mcSpotifyCompanionConnected:true,mcSpotifyCaptureStartedAt:0,mcSpotifyUsingCompanion:false,LIVE:{active:false},
    mcSpotifyNewSessionId(){return 'session-'+(++session);},
    async mcSpotifyCompanionFetch(path){calls.push(path);return {ok:true};},
  });
  vm.runInContext(source,context);
  return {context,calls,panel,leave(){panel.active=false;observer();},returnToTab(){panel.active=true;}};
}
async function settled(context){await vm.runInContext('mcLiveSpecsQueue',context);}

test('leaving keeps the reading and releases the companion session',async()=>{
  const s=setup();s.context.mcLiveSpecsPlayback('track-a',{position:10000});await settled(s.context);
  vm.runInContext('mcLiveSpecsReadingStage=3',s.context);
  s.calls.length=0;s.leave();await settled(s.context);
  assert.deepEqual(s.calls,['/capture/stop','/capture/ack']);
  assert.equal(vm.runInContext('mcLiveSpecsTrack',s.context),'track-a');
  assert.equal(vm.runInContext('mcLiveSpecsReadingStage',s.context),3);
});
test('returning to the same track keeps a finished or partial reading',async()=>{
  for(const stage of [1,3]){
    const s=setup();s.context.mcLiveSpecsPlayback('track-a',{position:10000});await settled(s.context);
    vm.runInContext(`mcLiveSpecsReadingStage=${stage}`,s.context);
    s.leave();await settled(s.context);s.calls.length=0;s.returnToTab();
    s.context.mcLiveSpecsPlayback('track-a',{position:15000});await settled(s.context);
    assert.deepEqual(s.calls,[]);
    assert.equal(vm.runInContext('mcLiveSpecsReadingStage',s.context),stage);
  }
});
test('a different track clears the held reading and starts again',async()=>{
  const s=setup();s.context.mcLiveSpecsPlayback('track-a',{position:10000});await settled(s.context);
  s.leave();await settled(s.context);s.calls.length=0;s.returnToTab();
  s.context.mcLiveSpecsPlayback('track-b',{position:1000});await settled(s.context);
  assert.deepEqual(s.calls,['clear','/capture/start']);
  assert.equal(vm.runInContext('mcLiveSpecsTrack',s.context),'track-b');
});

function setupListPreview(s,connected,visible){
  const advance=html.slice(html.indexOf('  function mcSpotifyListAdvance('),html.indexOf('  function mcSpotifyShowTracks('));
  const observer=html.match(/preview\.observer=new MutationObserver\((\(\)=>\{[^\n]+\})\);/)[1];
  s.context.row={isConnected:connected,getClientRects(){return visible?[{}]:[];}};
  s.context.clearTimeout=()=>{};
  vm.runInContext(advance,s.context);
  vm.runInContext("mcSpotifyListPreview={state:{active:true},observer:{disconnect(){}},controller:{destroy(){}},close(){}}; var preview=mcSpotifyListPreview;",s.context);
  return vm.runInContext(`(${observer})`,s.context);
}
test('hiding a connected preview keeps the reading and track',async()=>{
  const s=setup();s.context.mcLiveSpecsPlayback('track-a',{position:10000});await settled(s.context);
  vm.runInContext('mcLiveSpecsReadingStage=3',s.context);
  const observe=setupListPreview(s,true,false);s.calls.length=0;observe();await settled(s.context);
  assert.deepEqual(s.calls,['/capture/stop','/capture/ack']);
  assert.equal(vm.runInContext('mcLiveSpecsTrack',s.context),'track-a');
  assert.equal(vm.runInContext('mcLiveSpecsReadingStage',s.context),3);
  s.calls.length=0;s.context.mcLiveSpecsPlayback('track-a',{position:15000});await settled(s.context);
  assert.deepEqual(s.calls,[]);
});
test('removing a preview or cancelling it normally clears the reading',async()=>{
  for(const removed of [true,false]){
    const s=setup();s.context.mcLiveSpecsPlayback('track-a',{position:10000});await settled(s.context);
    const observe=setupListPreview(s,!removed,true);s.calls.length=0;
    if(removed)observe();else vm.runInContext('mcSpotifyCancelListPreview()',s.context);
    await settled(s.context);
    assert.deepEqual(s.calls,['clear','/capture/stop','/capture/ack']);
    assert.equal(vm.runInContext('mcLiveSpecsTrack',s.context),'');
  }
});
