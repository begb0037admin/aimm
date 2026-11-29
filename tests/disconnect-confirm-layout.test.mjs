import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../standalone/assets/index.html', import.meta.url), 'utf8');

test('disconnect confirmation has its own full-width grid row before the header controls', () => {
  assert.match(html, /\.mc-spotify-disconnect-confirm\{grid-column:1\/-1;display:flex;flex-wrap:wrap;/);
  assert.match(html, /id="mcSpotifyReference">\s*<div class="mc-spotify-disconnect-confirm"[^>]* hidden>.*?Disconnect Spotify\?.*?id="mcSpotifyDisconnectConfirmYes">Disconnect<.*?id="mcSpotifyDisconnectConfirmNo">Cancel<\/button><\/div>\s*<div class="mc-spotify-identity">/s);
  assert.match(html, /\.mc-spotify-disconnect-confirm\[hidden\]\{display:none\}/);
});

test('confirmation label and buttons keep their full width and do not wrap', () => {
  assert.match(html, /\.mc-spotify-disconnect-confirm span,#mixcheck\.oz-mixcheck \.mc-spotify-disconnect-confirm button\{flex:0 0 auto;white-space:nowrap\}/);
  assert.match(html, /\.mc-spotify-disconnect-confirm button\{min-height:32px;/);
  assert.match(html, /if\(isConnected\(\)\)\{\s*confirmation\.hidden=false;/);
  assert.match(html, /if\(!on\)hide\(\)/);
});
