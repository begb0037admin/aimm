import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('standalone/assets/index.html', 'utf8');
const source = html.match(/  function mcSpotifyListAdvance\(state, action\)\{[\s\S]*?\n  \}/)[0];
const advance = vm.runInNewContext(`(${source.trim()})`);
const ids = ['1234567890', '', 'abcdefghij'];
const initial = () => ({active:true, fired:false, nearEnd:false, index:0});
const update = (position, isPaused = false) => ({type:'update',position,duration:10000,isPaused,ids});

test('advances in row order and skips invalid ids', () => {
  const state = advance(initial(), update(10000, true));
  assert.equal(state.next, 2);
  assert.equal(state.fired, true);
});
test('stops at the end and fires only once', () => {
  const state = advance({...initial(), index:2}, update(10000, true));
  assert.equal(state.next, -1);
  assert.equal(advance(state, update(10000, true)), state);
});
test('recognises a reset after the end, but not a mid-track pause or seek', () => {
  assert.equal(advance(initial(), update(5000, true)).fired, false);
  const near = advance(initial(), update(9500));
  assert.equal(advance(near, update(0, true)).next, 2);
  const seek = advance(near, update(4000));
  assert.equal(advance(seek, update(0, true)).fired, false);
});
test('cancel prevents further advances', () => {
  const cancelled = advance(initial(), {type:'cancel'});
  assert.equal(advance(cancelled, update(10000, true)).fired, false);
});
test('close, new render and search cancel the player and listener', () => {
  assert.match(html, /close\.addEventListener\('click',\(\)=>mcSpotifyCancelListPreview\(\)\)/);
  assert.match(html, /if\(!append\)\{mcSpotifyCancelListPreview\(\);host\.replaceChildren\(\);\}/);
  assert.match(html, /async function mcSpotifySearch\(\)[\s\S]*?mcSpotifyCancelListPreview\(\)/);
  assert.match(html, /preview\.observer\.disconnect\(\)/);
  assert.match(html, /preview\.controller\.destroy\(\)/);
});
