import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const helpers=html.slice(html.indexOf('  function mcLiveSpecsStage('),html.indexOf('  let mcLiveSpecsTimer='));
const context=vm.createContext({});vm.runInContext(helpers,context);
test('readings occur at ten, twenty and forty-five seconds then hold',()=>{
  for(const [stage,seconds] of [[0,10],[1,20],[2,45]]){assert.equal(context.mcLiveSpecsStage(seconds-.1,stage),false);assert.equal(context.mcLiveSpecsStage(seconds,stage),true);}
  assert.equal(context.mcLiveSpecsStage(100,3),false);
});
test('audio is accumulated rather than cut to a trailing window',()=>{
  const chunks=[];context.mcLiveSpecsAppend(chunks,new Float32Array([1,2]));context.mcLiveSpecsAppend(chunks,new Float32Array([3,4]));
  assert.deepEqual(chunks.flatMap(x=>Array.from(x)),[1,2,3,4]);
  assert.match(html,/refTrimCapturedSilence\(raw\)/);assert.match(html,/refAnalyse\(buffer\)/);
});
test('playback starts readings, pause holds, and a new track or restart resets',()=>{
  assert.match(html,/mcLiveSpecsPlayback\(id,data\)/);assert.match(html,/mcLiveSpecsPlayback\(uri\.startsWith/);
  assert.match(html,/if\(data\.isPaused\)\{mcLiveSpecsPaused=true;return;\}/);
  assert.match(html,/mcLiveSpecsTrack===id&&!restarted/);assert.match(html,/mcLiveSpecsStop\(\);mcLiveSpecsTrack=id/);
  assert.match(html,/!mcSpotifyCompanionConnected/);
});
test('handover and cleanup stop and acknowledge the background session',()=>{
  assert.match(html,/const backgroundStopped=mcLiveSpecsStop\(\)/);assert.match(html,/await backgroundStopped/);
  const section=html.slice(html.indexOf('  function mcLiveSpecsStop('),html.indexOf('  function mcSpotifyCompanionFetch'));
  assert.match(section,/\/capture\/stop/);assert.match(section,/const ack=await mcSpotifyCompanionFetch\('\/capture\/ack'/);
  assert.match(section,/mcLiveSpecsQueue=mcLiveSpecsQueue\.then/);assert.match(section,/if\(stage===3\)/);
  assert.match(section,/MutationObserver/);assert.doesNotMatch(section,/localStorage|refSave|refPersist/);
});
test('live values cannot replace mix specs or save a reference',()=>{
  const start=html.indexOf('    function setLive(r,buffer,classify)');const live=html.slice(start,html.indexOf('    function clearLive()',start));
  assert.match(live,/if\(mcSpecsHasStems\(\)\|\|mixAnalysis\|\|mixBuffer\|\|refBuffer\)return/);
  assert.doesNotMatch(live,/refSave|refPersist|spotifyAnalysis\s*=/);
  assert.match(html,/spotifyButton\.disabled=stemsLoaded\|\|!spotifyAnalysis/);
});
