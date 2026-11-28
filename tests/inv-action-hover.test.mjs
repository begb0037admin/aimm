import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../standalone/assets/index.html', import.meta.url), 'utf8');
const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({ selector: selector.trim(), body }));
const base = '#plugins .inv-action';
const hub = '#plugins .inv-action.hub';
const enabled = ':is(:hover,:focus-visible):not(:disabled):not([aria-disabled="true"])';
const expected = [base, hub, base + enabled, hub + enabled];
function rule(selector) {
  const found = rules.filter(r => r.selector === selector);
  assert.equal(found.length, 1, `one rule for ${selector}`);
  return found[0].body;
}
function declarations(body) {
  return Object.fromEntries(body.split(';').filter(Boolean).map(part => part.trim().split(/:\s*(.+)/s).slice(0, 2)));
}
function contrast(a, b) {
  const luminance = hex => {
    const rgb = hex.slice(1).match(/../g).map(v => parseInt(v, 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
test('inventory action colours and focus states are clear and readable', () => {
  const states = [
    [base, '#3a3f45', '#4a5058', '#fff'],
    [hub, '#2dd4bf', '#2dd4bf', '#0b0d10'],
    [base + enabled, '#4a5058', '#5a626b', '#fff'],
    [hub + enabled, '#55e3d0', '#55e3d0', '#0b0d10'],
  ];
  for (const [selector, background, border, color] of states) {
    const d = declarations(rule(selector));
    assert.equal(d.background, background);
    assert.equal(d.color, color);
    assert.ok((d['border-color'] || d.border).includes(border));
    assert.ok(contrast(background, color === '#fff' ? '#ffffff' : color) >= 4.5, selector);
  }
  assert.match(rule(base), /cursor:pointer/);
  assert.match(rule(base), /transition:background-color/);
  assert.match(rule(base), /display:inline-flex;flex:1;flex-direction:row/);
});
test('no other action selector can override the state rules', () => {
  const actionRules = rules.filter(r => /\.inv-action(?![\w-])/.test(r.selector) && !r.selector.includes(':not(.inv-action)'));
  assert.deepEqual(actionRules.map(r => r.selector), expected);
  for (const r of actionRules) assert.doesNotMatch(r.body, /!important/);
  const globalBorder = rules.find(r => r.selector.includes('#plugins *:not(.inv-action)') && r.body.includes('border-color:transparent!important'));
  assert.ok(globalBorder, 'global border reset excludes actions');
  assert.ok(rules.some(r => r.selector.includes(':not(.inv-action):is(:focus,:focus-visible,:active)') && r.body.includes('border-color:transparent!important')), 'focus reset excludes actions');
});
