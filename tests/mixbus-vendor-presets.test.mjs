import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const extract=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const plugins=[{n:'Decapitator',p:'sndtoys',s:'saturation'},{n:'Radiator',p:'sndtoys',s:'saturation'},{n:'NLS Buss',p:'waves',s:'saturation'},{n:'T-RackS Saturator X',p:'other',pLabel:'IK Multimedia',s:'saturation'},{n:'SSL Native Bus Compressor 2',p:'ssl',s:'bus-comp'},{n:'Softube Tape',p:'softube',s:'saturation'}];
const PUBS={sndtoys:['Soundtoys'],ssl:['Solid State Logic'],waves:['Waves'],softube:['Softube'],other:['Other']};
const data={ok:true,schema_version:1,total_for_plugin:1,rows:[]};
let requests=[];
const c=vm.createContext({PUBS,allPlugins:()=>plugins,escapeHtml:x=>String(x),invNorm:x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,''),location:{origin:'https://aimixmasters.com'},URLSearchParams,pcCompanionFetch:async(path)=>{requests.push(path);return {ok:true,json:async()=>structuredClone(data)}}});
vm.runInContext(extract('function getEffectivePubKey','// ========== STAGES')+extract('const AIMM_PRESET_MANUALS','function aimmPresetRef')+extract('function pickerVendorOptions','let pickerActiveBus'),c);
test('category, vendor and searching intersect, custom vendor is selectable',()=>{
 assert.match(c.pickerVendorOptions(),/other:IK Multimedia/);
 assert.equal(plugins.filter(p=>c.pickerPluginMatches(p,'','saturation','sndtoys')).length,2);
 assert.equal(plugins.filter(p=>c.pickerPluginMatches(p,'radiator','saturation','sndtoys')).length,1);
 assert.equal(plugins.filter(p=>c.pickerPluginMatches(p,'','bus-comp','sndtoys')).length,0);
 assert.equal(plugins.filter(p=>c.pickerPluginMatches(p,'','saturation','other:IK Multimedia')).length,1);
 assert.deepEqual(Array.from(c.pickerGroups(plugins.map((p,i)=>({p,i}))),g=>g.label),['IK Multimedia','Softube','Solid State Logic','Soundtoys','Waves']);
 assert.match(html,/id="pickerVendor"/);assert.match(html,/class="replacement-vendor"/);
});
function row(publisher,plugin,name){return {id:'a'.repeat(20),publisher,plugin,name,category:'Factory',formats:['preset']}}
test('SSL canonical vendor and exact IK module aliases retain real native rows',async()=>{
 data.rows=[row('SSL','SSL Native Bus Compressor 2','Drum Bus - Crush Bus')];
 assert.equal((await c.aimmPresetSearch('SSL Native Bus Compressor 2','Solid State Logic')).rows.length,1);
 data.rows=[row('IK Multimedia','Black 76','Black Bass')];
 assert.equal((await c.aimmPresetSearch('T-RackS Black 76 Limiting Amplifier','IK Multimedia')).rows.length,1);
 assert.match(requests.at(-1),/plugin=Black\+76/);
 data.rows=[row('IK Multimedia','Saturator X','A bit of color')];
 assert.equal((await c.aimmPresetSearch('T-RackS Saturator X','IK Multimedia')).rows.length,1);
 data.rows=[row('Waves','Renaissance Vox','BG Vocal')];
 assert.equal((await c.aimmPresetSearch('R-Vox','Waves')).rows.length,1);
 data.rows=[row('Plugin Alliance','Black Box Analog Design HG-2MS','Color')];
 assert.equal((await c.aimmPresetSearch('Black Box HG-2MS','Plugin Alliance')).rows.length,1);
 data.rows=[row('Soundtoys','Decapitator','DarkFat')];
 assert.equal((await c.aimmPresetSearch('Decapitator','Soundtoys')).rows.length,1);
 data.rows=[row('Waves','Decapitator','wrong')];
 assert.equal((await c.aimmPresetSearch('Decapitator','Soundtoys')).ok,false);
});
test('true disclosure indicators are plus/minus without removing navigation or transport arrows',()=>{
 assert.match(html,/\.inv-vendor-toggle::before\{content:"\+"/);
 assert.match(html,/\.inv-vendor-toggle\[aria-expanded="true"\]::before\{content:"−"/);
 assert.match(html,/\.settings-guide-toggle::before\{content:"\+"/);
 assert.match(html,/\.settings-guide\[open\] \.settings-guide-toggle::before\{content:"−"/);
 assert.match(html,/\.collapsed \.collapse-chev\.aimm-disclosure::before\{content:"\+"/);
 assert.match(html,/id="i-play"/);
});
