import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('  function mcReadWavTempo('),html.indexOf('  async function mcDetectTempo('));
const {mcReadWavTempo,mcTempoConsensus,mcReconcileTempo}=vm.runInNewContext(code+'\n({mcReadWavTempo,mcTempoConsensus,mcReconcileTempo})',{TextDecoder});
function chunk(id,body){const h=Buffer.alloc(8);h.write(id);h.writeUInt32LE(body.length,4);return Buffer.concat([h,body,Buffer.alloc(body.length%2)]);}
function wave(labels){const list=chunk('LIST',Buffer.concat([Buffer.from('adtl'),...labels.map(s=>chunk('labl',Buffer.concat([Buffer.alloc(4),Buffer.from(s+'\0')])))]));const b=chunk('RIFF',Buffer.concat([Buffer.from('WAVE'),list]));return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);}
test('reads constant exporting DAW tempo metadata, including repeated precise markers',()=>{assert.equal(mcReadWavTempo(wave(['Tempo: 78.0','Tempo: 78.0001'])),78);});
test('refuses variable maps, missing metadata and disagreeing stems',()=>{assert.equal(mcReadWavTempo(wave(['Tempo: 78','Tempo: 94'])),null);assert.equal(mcReadWavTempo(wave(['not a tempo'])),null);assert.equal(mcTempoConsensus([78,null]),null);assert.equal(mcTempoConsensus([78,79]),null);});
test('preserves source tempo and valid half/double grid while exposing conflicting beat estimates',()=>{assert.equal(mcReconcileTempo(78,156,null).bpm,156);assert.equal(mcReconcileTempo(78,99,null).bpm,78);assert.match(mcReconcileTempo(78,99,null).note,/disagreed/);assert.equal(mcReconcileTempo(78,null,null).bpm,78);});
test('unanchored conflicting estimates stay provisional and do not become verified facts',()=>{const r=mcReconcileTempo(null,99,142);assert.equal(r.kind,'warn');assert.equal(r.bpm,142);assert.match(r.note,/disagree/);assert.match(r.label,/approx/);assert.equal(mcReconcileTempo(null,71,142).kind,'ok');});
