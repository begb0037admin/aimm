import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('function commitChainPreset('),html.indexOf('function renderChainPresetPicker('));
test('single click sets exact slot and persists while preserving notes and other slots',()=>{
 const p={n:'Ozone 12 EQ',notes:'Gain: 2 dB'},other={n:'Other',preset:{name:'Other preset'}};
 let saves=0;
 const ctx=vm.createContext({STATE:{chain:{vocal:[p,other]}},chainEditing:{vocal:p},chainReplacement:{},aimmPresetRef:r=>({...r,verified:'installed_metadata'}),saveState:()=>{saves++;return Promise.resolve(true)},toast:()=>{}});
 vm.runInContext(code,ctx);
 assert.equal(ctx.commitChainPreset('vocal',p,{id:'abc',name:'Clear Bass'}),true);
 assert.equal(p.preset.name,'Clear Bass');assert.equal(p.notes,'Gain: 2 dB');
 assert.equal(other.preset.name,'Other preset');assert.equal(saves,1);
 assert.equal(ctx.commitChainPreset('vocal',p,{id:'def',name:'Lead Vocal'}),true);
 assert.equal(p.preset.name,'Lead Vocal');assert.equal(saves,2);
 ctx.chainReplacement.vocal={n:'replacement'};assert.equal(ctx.commitChainPreset('vocal',p,null),false);assert.equal(p.preset.name,'Lead Vocal');
 delete ctx.chainReplacement.vocal;assert.equal(ctx.commitChainPreset('vocal',other,null),false);assert.equal(saves,2);
 assert.equal(ctx.commitChainPreset('vocal',p,null),true);assert.equal(p.preset,undefined);assert.equal(saves,3);
});
test('preset row highlight comes from actual persisted preset, not a draft',()=>{
 assert.match(html,/const preselected=\(\)=>p\.preset/);
 assert.match(html,/commitChainPreset\(busId,p,item\)[\s\S]*?checkSelected\(\)/);
 assert.doesNotMatch(html,/chainPresetDraft/);
});
