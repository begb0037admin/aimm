import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
test('all single-selection native pickers share closed plus and actual open minus',()=>{
  assert.match(html,/select:not\(\[multiple\]\):not\(\[size\]\),select\[size="1"\]:not\(\[multiple\]\)\{[\s\S]*?appearance:none!important;[\s\S]*?background-image:var\(--aimm-picker-plus\)!important/);
  assert.match(html,/select:not\(\[multiple\]\):not\(\[size\]\):open[\s\S]*?background-image:var\(--aimm-picker-minus\)!important/);
  assert.doesNotMatch(html,/<svg class="cs-caret[^>]*>\s*<use href="#i-chevron-down"/);
  assert.match(html,/\.cs\.open \.cs-fold-v\{opacity:0\}/);
  assert.match(html,/#mcInputCaret\[aria-expanded="true"\]::before\{content:"−"\}/);
});
test('both MixBus pickers leave search and filter labels breathing room',()=>{
  assert.match(html,/#pickerModal \.modal-filters,#mixbus \.replacement-filters\{\s*display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\);gap:14px/);
  assert.match(html,/#pickerModal \.modal-filters input,#mixbus \.replacement-filters input\{\s*grid-column:1\/-1;width:100%/);
  assert.match(html,/@media\(max-width:440px\)\{[\s\S]*?grid-template-columns:minmax\(0,1fr\);gap:12px/);
});
