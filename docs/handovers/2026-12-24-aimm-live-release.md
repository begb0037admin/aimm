# AIMM controlled production release — 24 December 2026

**LIVE** with Kevin's explicit approval. He will test the live site on 25 Dec. He chose live cutover after completed private technical checks, with final audible acceptance tomorrow. No ACE project, installed plug-in files or source audio altered.

## Exact production and rollback
| Component | Active 100% | Previous rollback |
|---|---|---|
| Website Worker aimm | version bdcbcd05-7263-482f-8c33-81374aa31245; deployment d619991c-1348-4715-af36-553c94625432 | version f1fb6bcd-3266-49c7-8813-f6bd27714725; deployment 52f31ce0-0a93-494f-bdaa-ac5a5030dffd |
| Listening relay aimm-proxy | version 98cf0a35-605d-43b0-b9c0-3729c9b9b30d; deployment 6527b9ad-daae-4929-bdaa-617870a2ea32 | version 75364b20-0ef7-4f01-9f1d-7004f783f0a9; deployment 9c2f9231-bc5b-4ca6-a37a-05be84b59b93 |
| Primary Hope agent_9001m42hnyrwedts40en5a5npapp | branch agtbrch_9601makrftz5fr191hpqjx27th21; version agtvrsn_5801man15hz8fq89ax8qvc1nggte | Main agtbrch_6701m42hp03veffs2c4rsz0vg1d3; version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn |
| Failover Hope agent_2601kqm4g7txfsvv0pkvpe02389p | branch agtbrch_7501man0ydmvfwyvdsfz8n9ecbks; version agtvrsn_8901man15dryejcspdtxaj8hrdvz | Main agtbrch_1201kqm4g9n1fssrg2ajgetcvkvx; version agtvrsn_4301m8fe8vr3f4evk9tpdv9kphcj |
| Mac Plugin Companion | signed rebuilt and installed ~/Applications/AIMM Plugin Companion.app | verified copy and original-install.app under ~/Library/Application Support/AIMM Release/2026-12-24/rollback/ |

Rollback: stop new traffic by returning both voice accounts to prior Main 100%, redeploy previous app and proxy versions in that order, restore original companion if implicated or coordinated rollback requires it. Verify versions, auth and live dashboard again. Keep Access, DNS, domain and preview configuration intact. Main agents remain intact at 0%, not merged.

## Source and checks
Actual exact released source commit 94392fcd6450d99311c33547bd0a151098a08a97, parent 489d330a9a7674db9f9273f19fc91fb693122370. Verified HTML/worker/preset scanner blobs against tested checkout. [Private checkpoint](https://github.com/begb0037admin/aimm/blob/codex/hope-astra-listening-pilot-20261223/docs/handovers/2026-12-24-aimm-release-checkpoint.md).
- 379 Node tests: 375 pass, 3 skip, 1 pre-existing Logic Adaptive Limiter catalogue assertion; no new failures. Browser preset search, exact Edit/add/reorder/remove, export and overrides passed previously. All 23 of The Balance's original/current exported WAV headers confirmed 78 BPM; 156 BPM double-time working grid. Two private final tempo coaching tests pass.
- Mac reboot cleared temporary build; rebuilt exact source in persistent release folder, self-tests and signature passed. Native status presets/actions true; exact Decapitator DarkFat (01 Bass), DarkFatMix and all 47 Decapitator presets; catalogue 3,086 names / 58 plugins. Unrelated origin refused 403. Previous app backed up and preserved. No changes to plug-in files.
- Live Chrome signed in as authorized owner. Build 2026-12-23.1 displayed; Mix Check, Settings, Auto-listen ON, companion connected, existing user Drum Bus two-plugin chain preserved. SSL Drumstrip exact unindexed response honest; cancelled Edit without changing settings. Export downloaded actual AIMM-MixBus-all (1).zip containing exactly Logic, Splice and ACE Markdown handoffs; no audio. Typed Hope answered no mix could be assessed until imported and made no changes. Anonymous site/API still redirect 302 to Access; proxy /hope/listen, /hope/luna and /hope/stt/ticket reject unauthorized POST 401.
- Normal PUBLIC production voice routes tested with no mic, music or monitor playback. Both spoke expected greeting and readiness reply. Primary returned nine audio chunks / 194560 bytes, Failover ten / 192000 bytes. Production metadata confirms exact final candidate branches and immutable versions, Terra 6.1. Subjective audible identity and actual live human interruption pending Kevin's test.
- Spotify Reference Companion separate, not running after reboot. No Spotify audio sent. No attempt to rename tracks or edit the user's ACE session.

## Tomorrow's checklist
1. Open aimixmasters.com, familiar greeting/voice, interrupt mid-speech, immediate conversational auto submit and original Spacebar behavior. Briefly check backup account.
2. Import six named Switching Beats stems: auto-listen, strongest audible passage, audible drums/bass selection, true measurements and Fix Queue advice, useful premaster context. 142/71 estimated for Switching Beats, not 99; Balance's source metadata 78/156. Key estimates tentative.
3. Exact Soundtoys Decapitator DarkFat on Bass/808; Drive 1, Mix 20%, Punish off; slot-specific Edit, add/reorder/remove, three-DAW ZIP. Keep distinct bass/808 tracks separate.
4. Adam executes approved plan in ACE with actual preset/parameter readback; audition, bounce revised mix, return to Hope. Do not silently improvise unsupported send routing.
5. Rollback if wrong source/slot, voice identity change outside expected clone, misleading measurements or unusable export. Saved project dropdown and broader Waves/IK/Softube preset vendor review follow release. Do not declare a new stable baseline until acceptance.

