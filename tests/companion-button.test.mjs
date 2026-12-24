import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const html=readFileSync(new URL('../standalone/assets/index.html',import.meta.url),'utf8');
const section=id=>html.split(`<div class="settings-section" id="${id}">`)[1].split('<div class="settings-section"')[0];
const element=()=>({hidden:false,disabled:false,textContent:'',attributes:{},setAttribute(k,v){this.attributes[k]=v;}});

test('each companion card has one button and a hidden live status',()=>{
  for(const [card,status] of [['settingsAudioReference','mcSpotifyCompanionConnectionStatus'],['settingsPluginCompanion','pcCompanionConnectionStatus']]){
    const markup=section(card);
    assert.equal((markup.match(/<button\b/g)||[]).length,1);
    assert.match(markup,new RegExp(`id="${status}" hidden role="status" aria-live="polite"`));
  }
  assert.doesNotMatch(html, /#elKeySave,#rtKeySave,\.settings-companion-connect-row button/);
});

test('companion state colours beat the Settings cascade',()=>{
  const selector='#settings :is(#settingsAudioReference,#settingsPluginCompanion) .settings-companion-connect-row button:is(#mcSpotifyCompanionConnect,#pcCompanionConnect)';
  const rule=(suffix, declarations)=>assert.ok(html.includes(selector+suffix+'{'+declarations+'}'), suffix);
  rule(':not([data-connected="true"])','background:#3a3f45;border-color:#4a5058;color:#fff');
  rule(':not([data-connected="true"]):is(:hover,:focus-visible):not(:disabled)','background:#4a5058;color:#fff');
  rule('[data-connected="true"]','background:var(--gteal);border-color:var(--gteal);color:var(--gblk)');
  rule(':not([data-connected="true"]):disabled','color:#fff!important;opacity:1!important');
  rule('[data-connected="true"]:disabled','color:var(--gblk)!important;opacity:1!important');
  // The three IDs and class beat the earlier Settings :is() background rule,
  // whose most specific branch has two IDs. The disabled rule needs !important.
  const stateAt=html.indexOf(selector);
  assert.ok(stateAt>html.indexOf('#settings :is(button,input,select):disabled{color:var(--goff)!important;opacity:.76!important}'));
  assert.ok(stateAt>html.indexOf('.settings-companion-connect-row button,#settingsReset #resetBtn){background:var(--g2)}'));
  const styles=[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
  const stateEnd=styles.indexOf('/* H. Destructive actions:',styles.indexOf(selector));
  assert.ok(stateEnd>0);
  // Flag later Settings or direct companion selectors that could change the result.
  const later=styles.slice(stateEnd).replace(/\/\*[\s\S]*?\*\//g,'');
  for(const match of later.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
    const [,sel,body]=match;
    if(/(?:#settings\b|settings-companion-connect-row|#pcCompanionConnect\b|#mcSpotifyCompanionConnect\b)/.test(sel)
       && /(?:^|[;{])\s*(?:background(?:-color|-image)?|color|opacity)\s*:/.test(body)){
      assert.doesNotMatch(sel, /(?:settings-companion-connect-row|#pcCompanionConnect\b|#mcSpotifyCompanionConnect\b|\bbutton\b|:is\([^)]*button)/, `later rule may override companion state: ${sel.trim()}`);
    }
  }
});

test('audio button follows connection and busy states',()=>{
  const code=html.split('function mcSpotifyRenderCompanionAccess(){')[1].split('function mcSpotifyStartCompanionPolling()')[0];
  const row=element(),button=element(),status=element();
  const context={document:{getElementById:id=>({mcSpotifyCompanionConnectRow:row,mcSpotifyCompanionConnect:button,mcSpotifyCompanionConnectionStatus:status})[id]},mcSpotifyCompanionConnected:false,mcSpotifyCompanionConnectBusy:false};
  vm.runInNewContext('function render(){'+code+';globalThis.render=render;',context);
  for(const connected of [false,true]){
    context.mcSpotifyCompanionConnected=connected;context.mcSpotifyCompanionConnectBusy=connected;context.render();
    assert.equal(row.hidden,false);assert.equal(button.textContent,connected?'Connected':'Connect');
    assert.equal(button.attributes['data-connected'],String(connected));assert.equal(button.disabled,connected);
    assert.equal(button.attributes['aria-label'],`Spotify Reference Companion ${connected?'connected':'disconnected'}`);
  }
});

test('plugin button follows connection and busy states',()=>{
  const code=html.split('function pcCompanionRender(state,message){')[1].split('function pcCompanionAdopt(')[0];
  const button=element(),status=element(),label=element(),scan=element();
  const context={document:{getElementById:id=>({pcCompanionConnect:button,pcCompanionSettingsStatus:status,pcCompanionConnectionStatus:label,invScanBtn:scan})[id]},pcCompanionBusy:false,pcCompanionConnected:false,INV_SCAN_ACTIVE:false,INV_ROOTS:[]};
  vm.runInNewContext('function render(state,message){'+code+';globalThis.render=render;',context);
  for(const connected of [false,true]){
    context.pcCompanionConnected=connected;context.pcCompanionBusy=connected;context.render(connected?'Connected':'Disconnected','');
    assert.equal(button.textContent,connected?'Connected':'Connect');assert.equal(button.attributes['data-connected'],String(connected));assert.equal(button.disabled,connected);
    assert.equal(button.attributes['aria-label'],`Plugin companion ${connected?'connected':'disconnected'}`);
  }
});
