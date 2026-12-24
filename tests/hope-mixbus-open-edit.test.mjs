import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';
const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf("      case 'open_plugin_edit':{"),html.indexOf("      case 'set_plugin_preset':{"));
function fixture(){
  const chain=[{n:'Decapitator'},{n:'Devil-Loc'}], chainEditing={};
  const STATE={chain:{'808':chain}};
  let active=false, rendered=false, clicks=0;
  const tab={classList:{contains:()=>active},click(){active=true;clicks++;}};
  const c=vm.createContext({STATE,chainEditing,EL:{},document:{querySelector:q=>q.includes('.tab')?tab:rendered?{}:null},editChainNotes(bus,idx){chainEditing[bus]=chain[idx];rendered=true;}});
  const run=vm.runInContext('(async (args)=>{switch("open_plugin_edit"){'+code+'}})',c);
  return {chain,chainEditing,run,clicks:()=>clicks};
}
test('opens exact MixBus slot visibly without changing saved settings',async()=>{
  const f=fixture(), original=JSON.stringify(f.chain);
  const result=await f.run({bus:'808',position:2});
  assert.equal(result.ok,true);assert.equal(result.plugin,'Devil-Loc');assert.equal(f.clicks(),1);assert.equal(JSON.stringify(f.chain),original);
  assert.equal((await f.run({bus:'808',position:2})).ok,true);assert.equal(f.clicks(),1);
});
test('wrong slot or open draft is never silently overwritten',async()=>{
  const f=fixture();assert.equal((await f.run({bus:'808',position:99})).ok,false);
  f.chainEditing['808']=f.chain[0];
  assert.equal((await f.run({bus:'808',position:2})).ok,false);assert.equal(f.chainEditing['808'],f.chain[0]);assert.equal(f.clicks(),0);
});
