import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const helpers=html.slice(html.indexOf('  function mcLiveSpecsMayRun('),html.indexOf('  let mcLiveSpecsTimer='));
const context=vm.createContext({Float32Array});
vm.runInContext(helpers,context);

test('live specs run only while capturing, visible and idle',()=>{
  assert.equal(context.mcLiveSpecsMayRun('capturing',false,true),true);
  for(const args of [['idle',false,true],['processing',false,true],['capturing',true,true],['capturing',false,false]]) assert.equal(context.mcLiveSpecsMayRun(...args),false);
});
test('live samples keep only the newest bounded window',()=>{
  const tail=context.mcLiveSpecsTail;
  assert.deepEqual(Array.from(tail(new Float32Array([1,2,3]),new Float32Array([4,5]),4)),[2,3,4,5]);
  assert.deepEqual(Array.from(tail(new Float32Array([1]),new Float32Array([2,3,4]),2)),[3,4]);
  assert.deepEqual(Array.from(tail(new Float32Array([]),new Float32Array([1]),4)),[1]);
});
test('capture lifecycle stops and invalidates live work',()=>{
  assert.match(html,/async function mcSpotifyCaptureCancel\(\)\{\s*mcLiveSpecsStop\(\)/);
  assert.match(html,/async function refSpotifyCaptureStop\(\)\{\s*mcLiveSpecsStop\(\)/);
  assert.match(html,/catch\(error\)\{if\(current\(\)\)\{mcLiveSpecsStop\(\)/);
  assert.match(html,/window\.refClearFile=function\(\)\{\s*mcLiveSpecsStop\(\)/);
  assert.match(html,/MutationObserver\(\(\)=>\{if\(!mcLiveSpecsPanel\.classList\.contains\('active'\)\)mcLiveSpecsStop\(\)/);
  assert.match(html,/clearInterval\(mcLiveSpecsTimer\).*mcLiveSpecsGeneration\+\+/);
});
test('live specs stay separate from saved references and the source button',()=>{
  const start=html.indexOf('    function setLive(r,buffer,classify)');
  const live=html.slice(start,html.indexOf('    function clearLive()',start));
  assert.match(live,/if\(mcSpecsHasStems\(\)\|\|mixAnalysis\|\|mixBuffer\|\|refBuffer\)return/);
  assert.doesNotMatch(live,/refSave|refPersist|spotifyAnalysis\s*=|spotifyButton/);
  assert.match(html,/spotifyButton\.disabled=stemsLoaded\|\|!spotifyAnalysis/);
  assert.match(html,/\/capture\/chunk\?sessionId=/);
  assert.match(html,/mcLiveSpecsPanel=document\.getElementById\('mixcheck'\)/);
});
