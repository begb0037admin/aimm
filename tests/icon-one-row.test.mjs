import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../standalone/assets/index.html', import.meta.url), 'utf8');

for (const [name, selector] of [
  ['Open Spotify', '#mixcheck.oz-mixcheck .mc-spotify-result-actions .mc-spotify-open'],
  ['Top up and Account', '.rt-cost-card .actions button.topup'],
  ['source links', '#plugins .inv-status-detail a.inv-status-source'],
  ['Added', '#invTagManagerOverlay .inv-tag-action[data-tag-item]'],
]) {
  test(`${name} keeps its icon on one row`, () => {
    const start = html.indexOf(selector + '{');
    assert.notEqual(start, -1, 'row rule exists');
    const rule = html.slice(start + selector.length + 1, html.indexOf('}', start));
    for (const property of ['display:inline-flex', 'align-items:center', 'gap:4px', 'white-space:nowrap']) {
      assert.ok(rule.includes(property), `${name}: ${property}`);
    }
  });
}

test('row rules are attached to the intended label and icon', () => {
  assert.match(html, /open\.className='mc-spotify-open';open\.innerHTML='Open Spotify <svg class="ic ic-16"/);
  assert.match(html, /id="elTopup"[^>]*>Top up <svg class="ic ic-16"/);
  assert.match(html, /id="elAccountLink"[^>]*>Account <svg class="ic ic-16"/);
  assert.equal((html.match(/class="inv-status-source" href=/g) || []).length, 2);
  assert.equal((html.match(/>source <svg class="ic ic-16"/g) || []).length, 2);
  assert.match(html, /button\.className="inv-tag-action";button\.innerHTML=isAdded\?'Added <svg class="ic ic-16"/);
  assert.match(html, /button\.dataset\.tagItem=group\.name/);
});
