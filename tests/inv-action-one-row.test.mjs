import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../standalone/assets/index.html', import.meta.url), 'utf8');
const rule = selector => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.match(new RegExp(escaped + '\\s*\\{([^}]*)\\}'))?.[1] ?? '';
};

test('inventory actions share a centred single row with equal widths', () => {
  const actions = rule('#plugins .inv-actions');
  const action = rule('#plugins .inv-action');
  assert.match(actions, /display\s*:\s*flex/);
  assert.match(action, /display\s*:\s*inline-flex/);
  assert.match(action, /flex\s*:\s*1(?:;|$)/);
  assert.match(action, /flex-direction\s*:\s*row/);
  assert.match(action, /align-items\s*:\s*center/);
  assert.match(action, /justify-content\s*:\s*center/);
  assert.match(action, /white-space\s*:\s*nowrap/);
  assert.doesNotMatch(html, /\.inv-action(?:\.[\w-]+)?\s*\{[^}]*flex-direction\s*:\s*column/);
});

test('link labels truncate and icons follow them in the same flex row', () => {
  const label = rule('#plugins .inv-action-label');
  assert.match(label, /min-width\s*:\s*0/);
  assert.match(label, /overflow\s*:\s*hidden/);
  assert.match(label, /text-overflow\s*:\s*ellipsis/);
  assert.match(label, /white-space\s*:\s*nowrap/);
  const markup = html.match(/const actionsHTML=.*$/m)?.[0] ?? '';
  assert.match(markup, /<span class="inv-action-label">Installer hub<\/span><svg class="ic ic-16"/);
  assert.match(markup, /<span class="inv-action-label">'\+invEsc\(websiteLabel\)\+'<\/span><svg class="ic ic-16"/);
  assert.match(markup, /<span class="inv-action-label">Mark all /);
});
