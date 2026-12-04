import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const live=html.slice(html.indexOf('  function mcLiveSpecsStage('),html.indexOf('  function mcSpotifyCompanionFetch('));
const cancel=html.slice(html.indexOf('  let mcSpotifyListPreview=null;'),html.indexOf('  function mcSpotifyShowTracks('));
function setup(fetcher=async()=>({ok:true})){
  const calls=[],panel={active:true,classList:{contains:()=>panel.active}},observers=[];
  const c=vm.createContext({window:{MC_SPECS:{clearLive:()=>calls.push('clear')}},document:{getElementById:()=>panel},MutationObserver:class{constructor(fn){observers.push(fn)}observe(){} disconnect(){}},clearInterval(){},setInterval(){return 1},clearTimeout(){},console:{warn(){}},mcSpotifyCompanionConnected:true,mcSpotifyCaptureStartedAt:0,mcSpotifyUsingCompanion:false,LIVE:{active:false},mcSpotifyNewSessionId:(()=>{let n=0;return()=>`s${++n}`})(),mcSpotifyCompanionFetch:async(path,options)=>{calls.push(path);return fetcher(path,options)},mcSpotifyListAdvance:()=>({})});
  vm.runInContext(live+cancel,c);
  return {c,calls,panel,hide(){panel.active=false;observers[0]()},show(){panel.active=true},run:s=>vm.runInContext(s,c),async settle(){for(let i=0;i<12;i++)await new Promise(r=>setImmediate(r))}};
}
test('hiding freezes the reading; same song holds and a different song restarts',async()=>{
  const t=setup();t.run("mcLiveSpecsPlayback('one',{position:5000})");await t.settle();t.calls.length=0;
  t.hide();await t.settle();assert.equal(t.run('mcLiveSpecsTrack'),'one');assert.ok(!t.calls.includes('clear'));
  t.show();t.run("mcLiveSpecsPlayback('one',{position:6000})");await t.settle();assert.ok(!t.calls.includes('/capture/start'));assert.ok(!t.calls.includes('clear'));
  t.run("mcLiveSpecsPlayback('two',{position:1000})");await t.settle();assert.ok(t.calls.includes('clear'));assert.ok(t.calls.includes('/capture/start'));
});
test('hidden list cancel keeps specs; ordinary cancel clears',()=>{
  const t=setup();t.run("mcLiveSpecsTrack='one';mcSpotifyListPreview={state:{},close(){}};mcSpotifyCancelListPreview(true)");assert.equal(t.run('mcLiveSpecsTrack'),'one');assert.ok(!t.calls.includes('clear'));
  t.run('mcSpotifyListPreview={state:{},close(){}};mcSpotifyCancelListPreview()');assert.ok(t.calls.includes('clear'));
});
test('list observer keeps a hidden panel playing but cancels removed or hidden results',()=>{
  const observer=html.match(/preview\.observer=new MutationObserver\((.*)\);/)[1];
  for(const scenario of ['panel hidden','row removed','results hidden']){
    const t=setup(),destroyed=[],row={isConnected:scenario!=='row removed',getClientRects:()=>[]};
    t.c.row=row;t.c.preview={state:{},controller:{destroy:()=>destroyed.push(true)},close(){}};
    t.run('mcSpotifyListPreview=preview');t.panel.active=scenario!=='panel hidden';
    vm.runInContext(`(${observer})()`,t.c);
    assert.equal(destroyed.length,scenario==='panel hidden'?0:1,scenario);
    assert.equal(t.run('mcSpotifyListPreview===preview'),scenario==='panel hidden',scenario);
  }
});
test('automatic advance while hidden preserves reading until the new song returns',async()=>{
  const t=setup();t.run("mcLiveSpecsPlayback('one',{position:5000})");await t.settle();t.hide();await t.settle();t.calls.length=0;
  const handoff=html.match(/if\(next&&next\.mcSpotifyOpenPreview\)\{(mcSpotifyCancelListPreview\([^;]+;)/)[1];
  t.run('mcSpotifyListPreview={state:{},close(){}}');t.run(handoff);
  t.run("mcLiveSpecsPlayback('two',{position:1000})");await t.settle();
  assert.equal(t.run('mcLiveSpecsTrack'),'one');assert.ok(!t.calls.includes('clear'));assert.ok(!t.calls.includes('/capture/start'));
  t.show();t.run("mcLiveSpecsPlayback('two',{position:2000})");await t.settle();
  assert.ok(t.calls.includes('clear'));assert.ok(t.calls.includes('/capture/start'));assert.equal(t.run('mcLiveSpecsTrack'),'two');
});
for(const failed of ['/capture/stop','/capture/ack'])test(`queue recovers after ${failed} returns 409`,async()=>{
  let fail=true;const t=setup(async path=>path===failed&&fail?(fail=false,{ok:false,status:409}):({ok:true}));
  t.run("mcLiveSpecsPlayback('one',{})");await t.settle();t.hide();await t.settle();t.show();t.run("mcLiveSpecsPlayback('two',{})");await t.settle();
  assert.equal(t.calls.filter(x=>x==='/capture/start').length,2);
});
test('Capture waits for a pending release and receives its result',async()=>{
  let resolve;const t=setup(path=>path==='/capture/stop'?new Promise(r=>resolve=r):Promise.resolve({ok:true}));
  t.run("mcLiveSpecsPlayback('one',{})");await t.settle();t.hide();await t.settle();
  let done=false;const capture=t.run('mcLiveSpecsStop()').then(result=>{done=true;return result});await t.settle();assert.equal(done,false);resolve({ok:true});assert.equal(await capture,true);
  assert.match(html,/const backgroundStopped=mcLiveSpecsStop\(\)/);assert.match(html,/if\(!await backgroundStopped\)/);
});
test('a 409 start can be retried on the next playback update',async()=>{
  let first=true;const t=setup(async path=>path==='/capture/start'&&first?(first=false,{ok:false,status:409}):({ok:true}));
  t.run("mcLiveSpecsPlayback('one',{})");await t.settle();t.run("mcLiveSpecsPlayback('one',{})");await t.settle();assert.equal(t.calls.filter(x=>x==='/capture/start').length,2);
});
