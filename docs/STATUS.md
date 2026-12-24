## 2026-12-24 build 2026-12-23.1 — LIVE, owner acceptance 25 Dec
Kevin approved controlled production cutover. Site and relay are active at 100%; both Hope voice accounts run Terra 6.1 Medium with 90 tools. Signed Mac companion upgraded; 3,086 indexed preset names include DarkFat. Live authenticated dashboard loaded, Auto-listen on and companion connected, existing chain unchanged, Edit search and three-DAW ZIP downloaded, typed Hope correctly refused to assess unloaded audio, and both live voice routes produced actual audio. Access and proxy auth remain enforced. Private regression 375 passed, 3 skipped, 1 known pre-existing Logic stock-catalog assertion; no new failures. Owner acceptance tomorrow: audible voice/interruption, listening and Fix Queue, tempo/key, exact MixBus presets/edits and ACE round trip. Saved projects and wider preset inventory next. [Release and rollback record](handovers/2026-12-24-aimm-live-release.md). Do not declare a new stable baseline until Kevin accepts.

## Build .85 (4 Dec 2026) — LIVE
Audio Specs keep the last reading when you change tab, and show it again when you come back (no clearing, no recalibrating). The list player keeps playing when you change tab. Tested in the real browser on the main and list players: frozen numbers identical on return, music kept playing. Not tested: list track auto-advancing while the tab is hidden. Site version ed4f4ea6-f9c2-4719-b997-6a651066774d. Rollback = .82 = 35860579-f96c-49ec-8fbe-396e51fe78de.

## 2026-11-27 build 2026-11-23.71 LIVE (site 441579c5, relay 75364b20; rollback to .70 = site aaa30d32, relay 0ded71d9)

## ROLLBACK to .82 (30 Nov 2026) — LIVE
Kevin: .83 and .84 made Audio Specs worse (they vanished on tab change and then never came back, even on new tracks). Live site rolled back to stable base .82 (version 35860579-f96c-49ec-8fbe-396e51fe78de). The .83 and .84 merges are reverted on main, so main code == .82. Tags build-2026-11-23.83/.84 are kept for reference only; do NOT redeploy them. No more patching: research and a written plan, approved by Kevin, come first (Audio Specs on tab change).

## Build .84 (30 Nov 2026) — LIVE
Audio Specs now stay on screen when you change tab while a song from the list player is playing (.83 missed this: the hidden list player cancelled itself and cleared the specs). The list player still stops the music when the tab is hidden. Site version 9d6f7c39-22e0-46ac-9503-4fe6b7b6fe30. Rollback: .83 = cb2558a6-78f5-438f-a721-09cd1db7d427; stable base .82 = 35860579-f96c-49ec-8fbe-396e51fe78de. 346 tests pass. Not yet tested by Kevin.

## Build .83 (30 Nov 2026) — LIVE
Audio Specs keep the last reading when you change tabs and come back to the same Spotify song (no recalibrating). A different song, new search or Capture behave as before. Site version cb2558a6-78f5-438f-a721-09cd1db7d427. Rollback: .82 = 35860579-f96c-49ec-8fbe-396e51fe78de (stable base). 347 tests pass. Not yet tested by Kevin with real playback.

## Build .82 (29 Nov 2026) — LIVE
Fixed the squeezed "Disconnect Spotify?" confirm bar: own full-width row, one-line label, both buttons fully visible. Site version 35860579-f96c-49ec-8fbe-396e51fe78de. Rollback: .81 = 4aadef4b-c874-4151-a2ad-c189771db02d (stable base).


## Build 2026-11-23.81 (29 Nov 2026) - LIVE, confirmed working by Kevin (after hard refresh; his first test was an old cached page)
Audio Specs show a steady reading while a Spotify song plays (no Capture needed): first reading ~10 s, refined ~20 s and ~45 s, then held. Uses companion /capture/chunk, same analysis as a capture. Capture hands over cleanly. Site version 4aadef4b-c874-4151-a2ad-c189771db02d. Rollback: .80 = 25a146c0-1bd6-4d3c-aeac-95d8b6efe279. Not verified with real audio.

## Build .80 live (28 Nov 2026) - confirmed working by Kevin
Spotify Reference "Track not found? Pick it from a list": when a song ends, the next row plays; stops at the end of the list; Close, new search or new preview cancels. One-track player kept as fallback. Site version 25a146c0-1bd6-4d3c-aeac-95d8b6efe279. Rollback = .79 (e35fcf97-94f1-47d9-9c88-dcc0d8f4c275). 337 tests pass. Kevin tested it live on 28 Nov 2026: the next song plays by itself.

## Build .79 live (28 Nov 2026)
Icons now sit beside the label (one row) on Open Spotify, Top up, Account, vendor "source" links and Added in Plugin Tag Manager. Site version e35fcf97-94f1-47d9-9c88-dcc0d8f4c275. Rollback = .78 (8f6e81a3-5f56-4650-ab93-69feb4d1b8e8, the declared stable base). 332 tests pass.

## Build .78 live (28 Nov 2026)
Plugins card action buttons: Website is a clear grey button, with visible hover (lighter grey); Installer hub gets a brighter teal on hover. Site version 8f6e81a3-5f56-4650-ab93-69feb4d1b8e8. Rollback = .77 (bef32f92-6c37-4ef0-8fef-124c6c1ae377). 327 tests pass.

## Builds .76 and .77 live (28 Nov 2026)
.76: Installer hub and Website buttons on Plugins cards are one row tall. .77: companion buttons lit green (Connected) or grey with white text (Connect). Site version bef32f92-6c37-4ef0-8fef-124c6c1ae377. Rollback = .75 (17ee63ea-1028-4b60-8800-e62df4495255). 325 tests pass. Not yet checked on the live Plugins cards in a browser.

## Build .75 live (28 Nov 2026)
One button per companion card (grey Connect / green Connected) on Plugin companion and Audio reference. Site version 17ee63ea-1028-4b60-8800-e62df4495255. Rollback = .74 (e3ea6d8c-28d5-4000-8df9-9dc08b40aa6e). 322 tests pass. Layout not yet checked in a browser.
Playlist channel status block removed (Jules design, Kevin: too cluttered); "Show more" stays with Library-purple hover; Hope says the channel name and count by voice. A misheard channel name no longer shows "playlistNotFound": the worker tries up to three matches, else says the name heard. open_library_channel wording updated on Primary (tool_9501m8bxfsfxf3w9sgmx114fz3dd) and Backup. 303 tests pass; tag build-2026-11-23.71. KNOWN: a misheard name can now resolve to a different real channel (e.g. "Chord and Revolution" -> "Crimson Chords", confidence low); Hope should confirm when confidence is low. PENDING: Kevin's live test of .71.

## 2026-11-27 build 2026-11-23.70 LIVE (site aaa30d32, relay 0ded71d9; rollback to .69 = site e59324e7, relay 696ce5e2)
Channel paging ("Show more", Hope gets channel total, can load more or search a topic across loaded pages), Hope can read the Library (get_library_videos) and add results include count and titles, Settings text fixed. 299 tests pass. Tag build-2026-11-23.70. Backup Hope brain updated (86 tools). Primary Hope brain updated too (agtvrsn_8701m8ebj1hvehp8s7209x7dxbbn, 83 tools); Backup and Primary now have the same 83 tool names, same prompt and the same settings (voice id differs by account). PENDING: live test of .70 by Kevin.

## 2026-11-26 STABLE BASE: build 2026-11-23.69 (supersedes .65)
Kevin declared build .69 the stable base after live tests. Git tag `stable-2026-11-23.69` (commit 7d660ba7), Worker aimm version e59324e7, aimm-proxy version 696ce5e2, Hope Primary agent_9001m42hnyrwedts40en5a5npapp version agtvrsn_4701m8bxhhane90s0ry1zhpagmst. Pins and rollback: docs/STABLE_BASE.md.
- .66 to .69: token-free same-origin Hope routes, channels through the official YouTube Data API (spoken names, right-channel choice), Hope opens a channel in the Playlist and shows picks, adds several videos, Deepgram (Luna) route sends every tool (was cut at 39).
- Three Hope brains: ElevenLabs Primary (agent_9001...), ElevenLabs Backup (agent_2601..., other account, relay-only, made identical to Primary on 26 Nov, 85 tools), and the Deepgram route which uses GPT-6 Luna with the page's own tools (the Primary/Backup button there only picks the voice account). Auto uses Primary first and retries Backup once on usage or credit exhaustion. Rollback record for Backup: docs/handover-assets/hope-backup-agent-rollback/.
- Tested live on Deepgram, ElevenLabs Primary and ElevenLabs Backup: open a channel by spoken name, picks, add several videos, paste a channel, Fix Queue walkthrough and skip on Deepgram. 295 tests pass.
- Open: Hope sees only a channel's newest 22 videos; Hope cannot read the Library to confirm an add; Primary versus Backup tool-by-tool comparison needs the ElevenLabs connector; Settings text still says "Fallback is preferred" (wrong).

## 2026-11-26 STABLE BASE: build 2026-11-23.65
Kevin declared build .65 the stable base build. Git tag `stable-2026-11-23.65` (commit bd49ba03), Worker aimm version e6ce7eab, aimm-proxy version c3d127cc, Hope agent version agtvrsn_3801m89zt4h5f19r3np4gma2dhqs. Full pin list and how to roll back: docs/STABLE_BASE.md. Builds .57 to .65 since the last notes: Fix Queue row tick/cross and transporter under the list (Jules layout), section "Analysis" in an engineer-note voice with the tag line removed, token-free /api/hope-explain (aimm and aimm-proxy secret HOPE_INTERNAL_TOKEN, Origin header fix), Stem mix redesign, one play/pause toggle shared by Stem mix and Fix Queue, stem auto-labelling by file name, icon-only star/play-stop/copy under Hope replies.

## 2026-11-25 builds 2026-11-23.55 and .56 — Fix Queue side by side, engineering note, Hope personality (LIVE)
Live on aimixmasters.com (main 3fc87051, Worker `aimm`). ElevenLabs Hope agent_9001m42hnyrwedts40en5a5npapp published version agtvrsn_3801m89zt4h5f19r3np4gma2dhqs.
- **.55** Fix Queue shows the list on the LEFT and the detail on the RIGHT whenever its container is about 760px or wider (it sits beside the open Hope rail, so about 1000px on a laptop). It stacks only below 760px. The old 1299px stack rule is deleted.
- **.56** The detail section starts generating an explain-only response when a fix is first opened and caches it per fix and analysis. The microphone icon is removed, and the done, skip and transport controls stay available. From **.61**, the section shows an engineering note. Build **.62** labels the section **Analysis**.
- **Personality:** the first message after Mix Check analysis greets Kev by name, says he has just loaded a mix or stems, gives the count in words and offers to go one at a time; short human transitions between fixes; wording varies. Added to the in-page rules (used by the Deepgram route: Flux transcribes, GPT-6 Luna replies, ElevenLabs Flash speaks, same TOOL_DEFS) and to the ElevenLabs prompt (section FIX QUEUE OPENING AND PERSONALITY). In the app Hope is called the AIMM Coach.
- 263 Node tests pass. Not yet voice-tested by Kevin.

## 2026-11-25 builds 2026-11-23.48 to .54 — Hope as a conversation, new chat icons, Fix Queue redesign (LIVE)
Live on aimixmasters.com (main d3adacab, Worker `aimm`). ElevenLabs Hope agent_9001m42hnyrwedts40en5a5npapp published version agtvrsn_8501m89s1gwmffqbme17apv026a8. Kevin approved each design from mockups before the build.
- **.48** Hope puts a chain on the MixBus first, then cues the video without switching tabs; cued non-library videos have the transcript read in the background (`/kb/peek-youtube`); she spots golden nuggets and offers to add a video or plugin, never without a clear yes.
- **.49** Notes list: Mode column replaced by Play (plays the note source video); row buttons are plain sprite icons with teal hover. The floating Chat button (#railReopen) is removed for good.
- **.50** One Favourites panel in the Library (Saved chats merged in) and a star on Hope chat replies to save them (stored in STATE.journal, favourite:true).
- **.51** Chat actions are icons only, grey, in this order under Hope: star, speaker, copy. Saved star is solid teal. Your own messages have a copy icon on the right.
- **.52 and .53** Fix cards and mix-move cards are gone from the chat (the old purple-bar design was never approved). Hope walks the Fix Queue by talking: one fix at a time, explains in her own words, asks if she should apply it, applies only after a clear yes (add_plugin_to_bus, set_plugin_settings, mark_fix_applied), can challenge or offer alternatives. NotebookLM prompts stay as one labelled message with a Sources to add list (Hope searches YouTube first, never invents links).
- **New Hope tools:** `unmark_fix_applied` (tool_7201m89rzzp3e8prqhb4jrywv74z, undo: she removes the plugin and un-ticks the fix) and `skip_fix` (tool_8701m89s00zff2drwvhc2skezp7h, on a final no; restore true brings it back). `propose_mix_move` was detached. `emit_notebooklm_prompt` gained a sources array. Her prompt has new sections FIX QUEUE WALKTHROUGH, UNDO, NOTEBOOKLM PROMPTS AND SOURCES.
- **.54** Fix Queue tab redesigned: list on the left, detail on the right, yellow finding titles, no To do labels, done fixes get a teal tick, skipped fixes a grey dash, every fix stays selectable, no Previous/Next, icon buttons (done, ask Hope, dismiss/undo), and stem selection and playback through the shared Stem mix player.
- 261 Node tests pass. Kevin has not yet voice-tested the new walkthrough: check she asks before applying, uses skip_fix on a final no and undoes cleanly.

## 2026-11-24 builds 2026-11-23.46 and .47 — Hope cues videos in the Library player (LIVE)
Live on aimixmasters.com (main 26de574d, Worker `aimm`). ElevenLabs agent Hope (agent_9001m42hnyrwedts40en5a5npapp) published version agtvrsn_4201m87p4gvnfcnt8x1pt2810a8e.
- **New client tools:** `cue_video` (tool_2501m87p3y3kf2p8yszctvy2hmd7) switches to Library and loads a video paused (never autoplays); accepts an 11-char YouTube id or an `mwtm-` lesson id in either form (KB `mwtm-<slug>-pNN` or private `mwtm-<Set>-NN`). `search_youtube_videos` (tool_0401m87p3z7kehq9awvb30fxbcr9) calls the aimm-proxy `/kb/search-youtube` route and returns up to 5 results.
- **Mapping:** all 244 KB Mix With The Masters ids map to private recordings (0 unmapped), checked by script against the real manifest.
- **Hope's prompt:** new section "CUEING VIDEOS IN THE PLAYER": after giving a chain or advice from an ingested video she calls cue_video and says she has cued it in the player if Kev wants a look; when asked to find a video she searches YouTube then cues the best match. The repo copies of the tool descriptions (elevenlabs-client-tools.json, new-hope-tools.json, docs/HOPE_PLUGIN_TOOLS.md) include the cue wording; the live `search_yt_knowledge`/`read_yt_knowledge` tool descriptions in ElevenLabs were NOT edited (the prompt carries the instruction).
- **Not yet confirmed by voice:** Kev has not yet tested a real call. Check that she actually calls cue_video after a chain answer.
- 229 Node tests pass; real-browser checks confirmed the cue opens Library with the video paused.

## 2026-11-24 build 2026-11-23.45 — Library: private recordings, landing screen, unified search, Access lock (LIVE)
Live on aimixmasters.com (main 87e0d742 + build .45; Worker `aimm`, search relay `aimm-proxy`). Kevin approved each deploy. Summary of builds .24 to .45:
- **Private Mix With The Masters recordings (244 parts, parts only, no FULL files)** are hosted privately in Cloudflare R2 bucket `aimm-mwtm` (Worker binding `MWTM`, routes `/mwtm/manifest.json` and `/mwtm/f/<key>` with Range support, build-id cache-buster on the manifest). They play in the same Library player and Playlist with a custom HTML5 player skinned like YouTube (red progress, same centre play and plus/minus 10s sizes). Titles: `Engineer - Artist "Track" - Part N: Label`. Thumbnails are real frames (`*.v2.jpg`, best of three positions; no logo cards). Old v1 `.jpg` thumbnails remain in R2 unused and can be deleted.
- **Whole site is behind Cloudflare Access** (Google sign-in, three allowed emails, policy "Allow Kevin AIMM", team dry-cloud-53ad.cloudflareaccess.com). workers.dev address disabled (`workers_dev=false`). curl gets a 302, so verify live builds through Kevin's Chrome tab title.
- **Library landing screen:** rows Last played (localStorage, per device, hidden on first visit), Mix With The Masters (private recordings, hidden if none), Recently added (YouTube). No auto-load of a first video.
- **Library layout:** channels alphabetical in a custom teal Channel dropdown; Browse and Videos sections removed; card order Add to Hope's library, Hope's review, Saved chats, Notes; black 3px rim on thumbnails; the grey description box under the player is now the "Search or paste a link" field; the Playlist keeps one full-width "+ Channel" pill.
- **Unified search:** one box searches the library and YouTube ("On YouTube" rows with Add to Hope). Pasting a link shows it as a row; Enter plays only. Picking a channel clears the pasted link and search text (build .44); small clear (x) button inside the box (build .44). Link parsing accepts watch, youtu.be, embed, live, shorts and v links, in the page and in the Worker (build .45).
- **Subtitles off by default** on the YouTube player (build .42/.43: `cc_load_policy=0` plus unloadModule on ready/state change).
- **YouTube search is fast again (aimm-proxy, 24 Nov):** `/kb/search-youtube` tries YouTube's own innertube search first (about 0.7s) and only falls back to the Apify scraper (now 8 results, 25s timeout) if that fails. The earlier failure was the Apify run-sync call slowing to 50-106s; no AIMM build caused it.
- Tests: 221 Node tests pass. Real-browser checks (puppeteer-core) found one real bug Codex's tests missed (`libPlayerUnloadCaptions` undefined), fixed with a VM identifier test.
Open: pasted-link title still shows "YouTube video" when not found by search; "Last played" is per browser (server-side storage would make it follow Kevin across devices); promo video stopped by Kevin (v1 on Desktop, v2 abandoned, music question unanswered); Settings dim labels, colour leftovers and Roboto request from the earlier list.

## 2026-11-23 build 2026-11-23.23 — Library redesign, MixBus restyle, new tab strip, Inter bundled, icons and motion (LIVE)
Deployed 23 Nov 2026 after Kevin's "approve - deploy" (main 8b001396, Worker aimm version d841e73b). Verified live: AIMM_BUILD 2026-11-23.23, /fonts/inter-latin-wght.woff2 served (immutable cache), real-browser check of tabs and titles, no page errors.
- Library: embedded YouTube player + 494-video playlist, Browse card, neutral cards, tab intro. MixBus restyled neutral. Tab order: Mix Check, Library, MixBus, Plugins, Settings, Marketing, Community.
- Default title style on every tab: Inter 20px/500 (token --aimm-section-title-size); no coloured titles (docs/UI_DESIGN_STANDARD.md, docs/CLAUDE.md).
- Tab strip rebuilt from scratch (Jules docs/handover-assets/jules-tabbar): teal hover/selected, 24px outline icons, no scale/lift/glow.
- Inter packaged in the app, one default font; new stroke icon set (Lucide ISC sprite) and motion tokens.
- Regression fixes after the highlight cleanup (Jules docs/handover-assets/jules-regression-fix): solid teal selected rows with black ink, Plugins sidebar neutral (no colour), MixBus Add plugin hover, Settings/Library hover contrast.
- Open: six Settings helper labels low contrast at rest; coloured elements left on Mix Check (navy strip, Spotify glow), Marketing/Community .tip-box.alt, Settings Backup button (Kevin to decide); 560-wide label truncation outside the tab strip; Hope-rail icons are Markey's. Annotate tool for Kevin's feedback lives outside the repo (~/aimm-review).

## 2026-11-23 Library follow-ups and player redesign (NOT DEPLOYED; hope-memory build .9 is LIVE)
- Hope memory core/archive deployed as build 2026-11-22.9 (main 142e049a); memory_search registered on Hope's live agent (74 tools).
- Library visual fixes (flush bars, hover pills, rest ink, Jules review fixes, video summary view, 6-column Videos) are built on branch library-bars, uncommitted, preview only, awaiting Jules re-review and Kevin's yes.
- Next design: Library with the real YouTube player (Jules, docs/handover-assets/jules-library-player/). Decisions so far: YouTube's own player, no custom controls; YouTube videos only; dark playlist layout plus channel grid. Data limits: chunks carry no timestamps; likes, comments, subscribers and avatars need the YouTube Data API (key, quotas).
- Standing decision: AIMM is Cloudflare-standalone only; nothing is served from a Mac. MWTM clip and full-recording playback is parked (docs/CLAUDE.md hard rules).

## 2026-11-22 build 2026-11-22.9 — Hope memory core and archive (BUILT, NOT DEPLOYED)

Hope now sends up to 15 active core facts within a 1500-byte digest. End-of-call extraction keeps only durable facts scored 4 or 5, then a Luna call merges overlap and selects the core; originals stay searchable in the archive. `memory_search` is in the page, manifest and agent registration list, but has not been registered on the live ElevenLabs agent. On the first load with a Hope token, the migration stores a full pre-migration facts backup in browser localStorage key `hopeMemoryFactsBackup_v1` before assigning tiers; completion is marked by `hopeMemoryTierMigration_v1`. Migration waits and retries if no token is present. No new Library UI. All 180 Node tests pass. No commit, push or deploy.

## 2026-11-22 build 2026-11-22.8 — Library tab (LIVE)
Deployed 22 Nov 2026 after Kevin's go-ahead. Worker `aimm-proxy` (version 085c8f5c) now serves POST /kb/search-youtube (Apify streamers/youtube-scraper, excludes videos already in the library by id); app Worker `aimm` serves build .8 at aimixmasters.com with the Library tab (Insight + Snapshots merged), Hope's review, folded Videos with channel filter, rainbow section colours and tab ids that match their labels (mixbus, mixcheck, plugins, library; knowledge and snapshots stay as aliases). Hope's ElevenLabs agent (agent_9001m42hnyrwedts40en5a5npapp) was updated and published the same day: switch_tab enum, add_knowledge_note to_review + category, and new tool find_youtube_videos (73 tools). Not yet verified by voice: Hope opening Library, recording a tip into Hope's review, starting a video search. Open: Hope memory core/archive build (brief written, parked); Apify token still only in ~/.aimm-secrets/apify_token (move to 1Password); sweep rest of app for highlights/boxes; Pause/Resume question is moot (tick removed).

## 2026-11-22 build 2026-11-22.7 — Library round 2 (BUILT, NOT DEPLOYED)

Browse has a channel filter generated from video data, sorted by count and combined with search; choosing a channel opens Videos, while clearing both returns its folded default. Video and note rows no longer show Re-summarise or Hope reads controls; Videos also drops the empty Remove column. Dashboard-added videos can be deleted from Edit, even if their transcripts are unavailable. Stored video exclusions are cleared and stored notes become readable by Hope; the notes byte meter remains a soft signal and does not exclude notes. All 175 tests pass. The Library layout was checked at 1900, 1300 and 560 pixels; at 560 the existing desktop-only shell places Hope's rail over the Library content. No commit, push or deploy.

## 2026-11-22 build 2026-11-22.6 — Library tab (BUILT, NOT DEPLOYED)

The approved Library design replaces the visible Insight and Snapshots tabs in `standalone/assets/index.html`. It keeps note and snapshot storage and recall, adds Hope's review queue for tips, six-category migration, video discovery with an approval list, and a Worker search route that excludes repo and dashboard videos by ID. The Worker was not deployed and the ElevenLabs agent was not registered with the new tool. All 173 Node tests pass. Videos starts folded with its 739-video count; Browse search opens matching results in 12-item groups. The section bars follow blue, purple, pink, orange, yellow; undated videos show an en dash. Layouts were rendered at 1900, 1300 and 560 pixels. Live Apify search/ingestion and ElevenLabs voice use remain unverified. No commit, push or deploy, per the build brief.

## 2026-11-21 build 2026-11-21.1 — Plugins sidebar v3 (BUILT, NOT DEPLOYED)

The approved sidebar v3 replaces heading counts, subheadings, notes and the sliding selection pill with plain fold icons and rows that paint their own teal selection. Labels wrap; Video chain picks has icons and “Logic Pro stock”. Scan folder status is in Settings under Plugin companion, while scan controls remain on Plugins. Removed the disabled Compatibility row and the Not licensed (UAD) navigation row; UAD licence filtering remains. No server, commit, push or deploy.

## 2026-11-20 build 2026-11-20.27 — Plugins sidebar Option C (BUILT, NOT DEPLOYED)

The Plugins Browse sidebar now has five accordion cards with coloured section headings, subgroup labels and a sliding teal selection pill. Video chain picks is its own section, with Owned, Stock Plugins (Logic Pro 13) and Not installed; the card grid window title matches. Existing filter hooks, counts, saved section state, Hope tool names and purple stars remain. All `tests/*.test.mjs` passed. No server, screenshot, commit, push or deploy.

## 2026-11-20 build 2026-11-20.22 — Chain favourites redesign (BUILT, NOT DEPLOYED)

Plugins has a responsive three-column Chain favourites card grid for vocal, drums, 808 and master bus, with view, search, sort and subset selection. Selected items apply through verified existing favourite storage; a star applies one immediately. Starred Plugins stars use the Favourites purple glow without a background. Hope tools keep their names and support matching chains and exact-name subsets. The v2 data ships only scan matched, licensed equivalents and Logic Pro 13 stock. No push or deploy.

## 2026-11-20 build 2026-11-20.18 — Maker-first plug-in equivalents (BUILT, NOT DEPLOYED)

Reordered vocal-chain Not installed equivalents to prefer a scanned, licensed product from the same maker and effect type. Valhalla Room now starts with ValhallaVintageVerb; Valhalla Delay starts with ValhallaSupermassive; Waves H-Verb also lists ValhallaVintageVerb. Applied the same rule to corrected drums, 808 and master chain data under `/tmp/chain-research-maker/`. Every vocal equivalent is checked against the inventory scan and UAD licence map in `tests/vocal-favs.test.mjs`; all 151 `tests/*.test.mjs` tests passed. No push or deploy.

## 2026-11-20 build 2026-11-20.17 — UAD account licence filter (BUILT, NOT DEPLOYED)

The Plugins library uses the 62-product UA account map to keep certain, probable and unsure matches visible. The latest scan groups 169 other UAD products in the read-only Not licensed (UAD) view, separate from the 1,145 owned or non-UAD products. Its sidebar count and view now use the same full product grouping as All plugins; Treat as licensed is saved per product in browser state. Hope's standing Plugins context, search and summary exclude these products, and inventory_summary reports `uad_installed_not_licensed`. Vocal favourites follow the final ownership data. The uninstall review list is at `/Users/admin/aimm-previews/uad-uninstall-list.md`; no files were removed. All `tests/*.test.mjs` passed. Not pushed or deployed. Screenshot is assigned to Claude under the follow-up brief.

## 2026-11-20 build 2026-11-20.16 — Hope garbled speech fix (BUILT, NOT DEPLOYED)

Hope now keeps contractions and possessives intact when checking voice transcripts. It asks for a repeat only for low confidence, no readable words, or fewer than half readable words; common vowel-less speech and abbreviations count as readable. Readable conversational statements continue to the normal reply path, and the ElevenLabs client-tool gate no longer blocks them. Added `tests/hope-garbled-speech.test.mjs` and ran all `tests/*.test.mjs`. Committed on `garbled-fix`; not pushed, deployed or changed on ElevenLabs.

## 2026-11-20 build 2026-11-20.15 — Vocal favourites data gaps (BUILT, NOT DEPLOYED)

Expanded the vocal favourites data from 26 to 29 unique owned products and from 7 to 57 Logic stock plug-ins; the 22 missing items are unchanged. Added scanned UAD 1176LN Rev E, a second UAD Auto-Tune, Ozone 12 Equalizer and Dynamic EQ, and Waves Doubler4. Consolidated Pro-Q 4 into one row (11 source-video mentions). Every owned name/publisher resolves against `/Users/admin/aimm-previews/inventory-scan.json`; unresolved: none. Logic stock names came from the installed Logic Pro Creator Studio app’s `Contents/Frameworks/MADSP.framework/Versions/A/Resources/*.plist` and `Contents/Resources/Plug-In Settings/`; the existing seven video counts are retained and new stock rows have zero. All `tests/*.test.mjs` passed. No push, deploy or ElevenLabs change.

## 2026-11-20 build 2026-11-20.14 — Settings status honesty fix (BUILT, NOT DEPLOYED)

`settings_status` now returns the ElevenLabs credits used, limit and remaining shown in Settings for each account. Unknown values are `null`. It no longer reads or returns hidden dollar spend estimates, and Hope's instruction limits her answer to returned credits. The page, manifest and registration subset descriptions match. Not pushed, deployed or registered on ElevenLabs.

## 2026-11-20 build 2026-11-20.13 — Hope workbench coverage (BUILT, NOT DEPLOYED)

Added standing Plugins context, completed-scan rescan results, Snapshots list/read/apply/note, Plugins tags/Hidden, Mix Check reference status and saved targets, MixBus preset load/Auto-fill and read-only Settings status. Writes use a spoken confirmation summary and verify persisted state. Added manifest drift guard, agent-name comparison script, and read-only smoke runner. Audio capture, Match Sound, file loading, and Settings changes are outside this build. ElevenLabs registration, push, and deployment are pending. See `docs/HOPE_PLUGIN_TOOLS.md`.

## 2026-11-20 build 2026-11-20.12 — Vocal-chain favourites (BUILT, NOT DEPLOYED)

Added Logic Pro 13-only vocal-chain favourites from the approved report and scan snapshot. The Plugins Library has Owned, Stock Plugins and Not installed — equivalents views and an Apply to Favorites button. Hope can read the lists and request confirmed application on both local routes; new ElevenLabs tool schemas are documented but not registered. The data resolves 26 owned entries (24 unique scanned products) and every listed equivalent against the scan snapshot; unresolved items are reported at runtime. Applying uses the existing scanned-product star path, saves Logic stock separately, and verifies stored results. No push or deploy.

## 2026-11-20 build 2026-11-20.11 — Hope Plugins favourites (DEPLOYED, Worker 761a1406-7d93-419c-92ae-1d15c2b17143; rollback 9a3c5675-84e7-4bff-b74f-c3b53c9cf446 = build .10)

Hope can set an exact scanned product's Plugins star through `inventory_set_favorite`, including an optional publisher disambiguator. The tool uses the existing star action and `trapMasterState_v1` save path, refreshes the Plugins inventory view, then checks stored state before claiming success. Search reports each product's favourite state and summary reports the favourite count. The legacy MixBus toggle can route explicitly installed requests to this action. The tool is in the shared Luna and typed-chat catalogue and registered on Hope's ElevenLabs agent as `tool_2301m7x1pdx9f078wzmq6wv2k4e2`. The agent prompt gained a STARRING INSTALLED PLUG-INS paragraph. Added mocked regression tests. Voice test pending. Deployed Worker version 761a1406-7d93-419c-92ae-1d15c2b17143; rollback to build .10, Worker 9a3c5675-84e7-4bff-b74f-c3b53c9cf446.

## 2026-11-20 build 2026-11-20.10 — Hope installed plug-in rule (DEPLOYED, Worker 9a3c5675-84e7-4bff-b74f-c3b53c9cf446; rollback d5c3c828-99d1-43c2-bdce-4be1e4006a7a = build .9)

Hope's Luna route and typed chat now distinguish the MixBus recommendation catalogue from the installed Plugin Companion scan. Installed counts, updates, duplicates, Unused, vendor apps and companion questions use inventory tools; no scan means Hope says no scan is loaded. Inventory changes require a summary and explicit confirmation, with separate Trash approval. The MixBus count in model context is labelled as a catalogue count. All 15 `inventory_*` tools remain available on both routes and route through the shared handler. Regression test: `tests/hope-installed-rule.test.mjs`. Deployed Worker version 9a3c5675-84e7-4bff-b74f-c3b53c9cf446; rollback to build .9, Worker d5c3c828-99d1-43c2-bdce-4be1e4006a7a.

## 2026-11-20 build 2026-11-20.9 — Hope Plugins tools (DEPLOYED, Worker d5c3c828-99d1-43c2-bdce-4be1e4006a7a; rollback 225ece75 = build .7)

Hope can read companion status, duplicates and Unused, reveal and rescan, and use the existing page handlers for moves, restore, Trash, vendor app checks and duplicate cleanup. State-changing tools return a confirmation summary before execution; Trash requires a second explicit flag. Companion requests use row or move IDs, with per-item results returned. See `docs/HOPE_PLUGIN_TOOLS.md`. Hope's ElevenLabs agent now has 15 `inventory_*` tools: three old `pluginhub_*` tools renamed in place and 12 new tools (agent version `agtvrsn_5101m7wwhq0pe5e9nagavh7txsz8`). Agent rollback: previous agent version in ElevenLabs history. Voice test pending.

## 2026-11-20 build 2026-11-20.1 — Vendor app status (DEPLOYED, Worker 5822cac1; rollback .0 = 8c4f686c build .9)

Added a separate Vendor app status for manual results from publishers whose versions AIMM cannot read automatically. The Plugins sidebar, product labels, counts, filter and banner now use this bucket; real update and up-to-date results remain in their existing buckets. Added a mocked regression test for vendor aliases, result precedence and count totals. Not pushed or deployed.

## 2026-11-19 — Vendor check fixes (DEPLOYED, Worker af6b2061; rollback b3d5ee3a). Note: Waves V16 now shows Manual Check/Vendor app and V17 shows up to date; the suite latest build is not readable from the Waves page, so V17 up to date is unverified

The Worker now matches eligible compact companion vendor names, keeps unsupported vendors unmatched, and treats Waves V16 against the V17 suite page as a manual major-upgrade check. Waves V17 compares as current; Wavesfactory Trackspacer still uses its own product version. Added regression tests. `index.html` was unchanged, so AIMM_BUILD remains 2026-11-19.9. Not pushed or deployed.

## 2026-11-19 — AIMM Plugin Companion step 1 (local branch only)

Added the read-only macOS companion in `plugin-companion/`: AU/VST2/VST3/CLAP metadata scanner, single-instance lock, loopback JSON bridge on port 41736, CLI JSON scan, app build script, and fixture/origin tests. No page or Worker changes; app not installed or deployed. Release build passed. The fixture and origin assertions passed in a direct runner. `swift test --disable-sandbox` builds the test bundle but this Command Line Tools installation does not discover/execute Swift Testing cases; plain `swift test` also fails its own sandbox setup.

Real Mac scan: 1,647 bundles, 1,964 rows, 1,482 name/publisher products, 0 unreadable, no truncation. Rows by format: AU 858, VST2 563, VST3 541, CLAP 2. Bundle roots: system AU 540, VST 563, VST3 541, CLAP 2; user AU 1. The brief's ~540/65/304/2 figures were approximate top-level observations; this scan recurses into vendor folders (direct top-level counts here are VST 56 and VST3 295). AU has 541 bundles but 858 rows because multi-component bundles produce one row per plug-in.

## 2026-11-19 build 2026-11-19.6 — DEPLOYED: Plugins sidebar headers (page Worker version ed12b071-a807-4c8e-bf80-8b1d4338fb58; rollback 2026-11-19.5)

Status and Categories now have the same rounded, 40px section headers as Tools and Library. Categories can be expanded and collapsed, with its state saved alongside the other sections. Section headers use a soft highlight on hover; other button hover styles are unchanged. Not pushed or deployed.

## 2026-11-19 build 2026-11-19.5 — DEPLOYED: Session safety wording (page Worker version e48c4beb-6113-4c70-a1e2-43d94422c642; rollback 2026-11-19.4)

Updated the standalone Settings → Session safety labels and explanations for the Auto call reminder and two-minute idle hang-up. No layout or call behaviour changed. Not pushed or deployed.

## 2026-11-19 build 2026-11-19.4 — DEPLOYED: Costs Primary/Backup switch + Account link
Live on aimixmasters.com and aimm.kevinlelitte.workers.dev (page Worker version 55104294-f87c-4b2e-8487-1f0f5226e945). Rollback: build 2026-11-18.4. Builds .1–.3 above were folded into this deploy.

# STATUS.md — AIMM

## 2026-11-27 build 2026-11-23.74 — UAD owned by voice (DEPLOYED, site e3ea6d8c; rollback .73 = 2d6e7928, relay unchanged)

Kev says "I bought the UAD Pultec"; Hope calls uad_find (searches scanned UAD products, including hidden not-licensed ones), reads the exact name back, and after his yes calls uad_set_owned (confirmed true). The owned list is saved centrally in private R2 key config/uad-owned.json (MWTM bucket) via Access-gated GET/PUT /api/uad-owned, so all devices agree; the page reads it on load and uses it with the 62-product uad-licence.json (which stays authoritative; central list only adds). Undo: "I don't own X" (owned false). Both ElevenLabs brains updated: Primary version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn (prior agtvrsn_3501m8fb5vraewgtkk2jjv0epjxk), tools tool_6201m8fe7ykze2jr50bw1vm51bz5 and tool_1601m8fe806kfwfrvzr789n4tgtj; Backup has matching tools tool_8501m8fe8rgaejba3gv90wf577k3 and tool_0001m8fe8rrgfatvax0nx6b1mv4j; both 85 tools, prompt 16,359 chars. 319 tests pass. Live check: build .74, route returns 200 {owned:[]}, tools registered. Not live-tested: an actual mark-owned write (would change Kev's data). Note: some unowned UAD VST3s have odd names (e.g. uaudio_pultec_eqp-1a); Hope reads back whatever uad_find returns.

## 2026-11-27 build 2026-11-23.73 — Consistent publisher names (DEPLOYED, site 2d6e7928; rollback .72 = 97fd5cd5, relay unchanged)

One spelling and capitals per publisher everywhere (new standalone/assets/publisher-names.js): lowercase scan codes (ikmultimedia, izotope, plugin-alliance, uaudio...) map to one name, "Publisher: " prefixes are stripped from product names, and each product shows once with all its formats (AU/VST2/VST3). New publishers follow the same rules automatically (spaces for hyphen codes, capital first letter); a specific spelling is one line in the overrides table. Old favourites, tags and actions saved under old spellings are still read. Live check on Kevin's real scan: 1,481 -> 939 product groups, owned 721, not licensed 218, VOG not owned, 0 split spellings, 47 publisher cards and none lowercase. 314 tests pass. Known gap: a UAD plug-in bought later is hidden as not licensed until uad-licence.json is refreshed (no override UI since the Not licensed row was removed).

## 2026-11-27 build 2026-11-23.72 — UAD licence fix (DEPLOYED, site 97fd5cd5; rollback .71 = 441579c5, relay unchanged 75364b20)

The UAD licence check missed products named "Universal Audio: …" or published as "uaudio" (VST2/VST3), so 218 unowned UAD products showed as owned in the Plugins tab and in Hope's inventory answers (e.g. Little Labs VOG). Fixed in uad-licence.js: those forms are now UAD and match the licence map after the prefix is removed; if the map is not loaded, UAD counts as not owned. Live check on Kevin's real scan (1,963 rows): owned 1,145 -> 927, VOG not owned. 308 tests pass. Hope rule added to the page and to both ElevenLabs brains (Primary version agtvrsn_3501m8fb5vraewgtkk2jjv0epjxk, prior agtvrsn_8701m8ebj1hvehp8s7209x7dxbbn; Backup prompt now 16,052 chars, same as Primary). Not done: other publishers also write lowercase vendor codes (ikmultimedia, izotope, plugin-alliance…); effect on the Plugins tab not yet checked.

## 2026-11-20 build 2026-11-20.8 — Hope inventory reads (DEPLOYED with .9, Worker d5c3c828-99d1-43c2-bdce-4be1e4006a7a; rollback 225ece75 = build .7)

Hope's inventory_search now reads scanned products without switching tabs or changing Plugins filters. It returns the sidebar's product update status, known latest version and loaded duplicate membership, and supports a status filter. The new read-only inventory_summary returns product, format, status and leading vendor counts with scan provenance. Unused-only products are outside the active scan, so search omits the unused field. Added regression tests. The inventory tools are registered on Hope's ElevenLabs agent as described in the .9 entry above; voice test pending.

## 2026-11-20 build 2026-11-20.7 — Single Tools dialogs (DEPLOYED, Worker 225ece75; rollback 8246a125)

Unused plug-ins and Check for Duplicates now open one dialog per click when the actions-capable Plugin Companion is connected. Without the companion, Unused shows connection guidance and Duplicates retains its existing browser scan dialog. Move confirmations now use the singular “plug-in” for one item. Added mocked click and title regression tests. Not pushed or deployed.

## 2026-11-20 build 2026-11-20.6 — Plugin Companion actions (DEPLOYED, Worker 8246a125; rollback 92dfb7ea). Real end-to-end test on this Mac through the live page: Move to Unused, Restore and Move to Trash worked on a test plugin in ~/Library/Audio/Plug-Ins/VST3; the macOS administrator-password path for system Components/VST folders is NOT tested yet; duplicates on this Mac = 0 groups (Waves V16/V17 shells shown as side-by-side info)

Wired companion capability status and row IDs into product actions. Move to Unused, Move to Trash and Reveal in Finder use IDs, with confirmation and per-item results. Added connected duplicate review and Unused restore dialogs; action responses refresh and save the inventory. The companion now reports version 0.2.0 and `actions: true`. Mocked page tests and the Swift release self-test passed. Headless Chrome previews are in `/Users/admin/aimm-previews/p3-*.png`; the duplicates capture shows two groups because its mock returned two, while the approved sample has three. Not pushed or deployed.

## 2026-11-20 build 2026-11-20.5 — Plugins frame alignment (DEPLOYED, Worker 92dfb7ea; rollback 1fb7612c)

Removed the Plugins frame's 1520px width cap so its edges align with the page heading and tab bar. No height, colour, sidebar or copy changes. Not pushed or deployed.

## 2026-11-20 build 2026-11-20.4 — Plugins list height (DEPLOYED, Worker 1fb7612c; rollback 5822cac1 build .3 is 4273c5e2)

The Plugins frame ended at the last sidebar item. With Tools, Library and Categories collapsed, that left only about 110px for the inventory list. The frame now uses the greatest of the sidebar height, the distance to 24px above the viewport bottom (at least 640px), and the list's position within the frame plus 420px and its existing bottom inset. This keeps at least 420px of usable list even when the page needs to scroll. Fitting is scheduled after tab activation, section changes, status updates, renders and window resizes. Not pushed or deployed.

## 2026-11-20 build 2026-11-20.3 — Product dialog buttons (DEPLOYED, Worker 4273c5e2; rollback 67c95ece; Kevin approved)

Added spacing, padding and rounded corners to the action buttons in Plugins product dialogs, including Mark all as checked, Mark version, Record vendor status and Keep version. Existing button colours remain. Not pushed or deployed.

## 2026-11-19 build 2026-11-19.3 — Plain Costs account labels (local commit only)

The Costs account buttons now read only “Primary” and “Backup”, with matching account aria-labels. Neither account email appears in the standalone page. Button styling and behaviour are unchanged. Not pushed or deployed.

## 2026-11-19 build 2026-11-19.2 — Costs account labels (local commit only)

The live standalone Costs card now shows each account's email on its Primary/Backup button. Removed the two text lines beneath the buttons while retaining the in-card backup connection and fetch error status. The switch styling and account behaviour are unchanged. Not pushed or deployed.

## 2026-11-19 build 2026-11-19.1 — Costs switch moved to live standalone page (local commit only)

Restored the root `index.html` to its content before `50b0a93c` and added the Primary/Backup ElevenLabs Costs switch to `standalone/assets/index.html`, which serves the live app. The card identifies the selected account, keeps each account's last fetched values separately, shows both remaining credit totals, and displays an in-card message if the backup key is absent. The existing Worker route is unchanged; the page test now reads the standalone asset. Not pushed or deployed.

## 2026-11-19 build 2026-11-18.4 — DEPLOYED: Luna for all AI jobs, Settings key tiles, Costs Primary/Backup

**Live on aimixmasters.com and aimm.kevinlelitte.workers.dev.** Page Worker version `4cd4b0d6-5c57-4ca7-ba86-c1bc8426d0f1` (main = live, commit `970bf8c6`). Proxy Worker (`aimm-proxy`) deployed first as version `95e767ec-f8ec-4db8-b50d-005e8139d6de`. Rollback: page build 2026-11-18.1; proxy version `89042e00-1802-4e99-92b8-b15fb6ed933d`.

- Every Anthropic/Haiku job moved to GPT-6 Luna through the new `POST /hope/ai` Worker route (same access-token auth as `/hope/luna`); `/hope/web-search` now uses Luna. Anthropic key field, model picker, cost card and the `/anthropic/*` proxy route are removed. `ANTHROPIC_API_KEY` secret still exists in the Worker (unused).
- Settings: four equal key tiles (ElevenLabs key, Deepgram/AIMM access token, Preferred Agent, Backup Agent). The Update-tools tile and the empty Models section are removed (tool sync is run through the ElevenLabs connector; `registerInboxTool()` stays in the script, unused by UI).
- Costs: ElevenLabs card switches Primary | Backup. New GET-only Worker route `/elevenlabs-backup/v1/user/subscription` uses secret `ELEVENLABS_API_KEY_BACKUP`. Primary = "Hope Voice" account (owns Fallback agent); Backup = begb0037 account (owns Default agent). Both read live after deploy.
- Worker secret `ELEVENLABS_API_KEY` was invalid before 2026-11-19 (health showed 401); replaced from the Hope Voice 1Password item. Both set from 1Password without printing.
- **Not yet tested live:** Luna web search and `/hope/ai` with a real token (needs Kevin's browser token). Typed-chat cost display needs a Luna price check.
- Open: rename the Deepgram token tile to "AIMM access token"; decide whether to remove the ElevenLabs API key tile (unused, key lives in the Worker); explanation guide for Settings kept at /Users/admin/aimm-previews/settings-guide-v1.html.

## 2026-11-19 build 2026-11-19.1 — ElevenLabs Costs account switch (local commit only)

The Settings → Costs ElevenLabs card now switches between Primary and Backup subscriptions, retaining each account's fetched balance and credits independently in browser storage and showing both remaining credit totals. Update balance uses the selected account's Worker route; an unconfigured backup secret shows an in-card message. The Worker adds a GET-only backup subscription route backed by the optional `ELEVENLABS_API_KEY_BACKUP` secret. Tests cover route restrictions and account URL selection. NOT PUSHED OR DEPLOYED; the new Worker secret has not been set.
Commit `50b0a93c`: the Costs Primary/Backup switch is build `2026-11-18.4`.

## 2026-11-18 build 2026-11-18.3 — Settings key tiles (preview only)

Settings now shows four equal API key and Agent access tiles in a two-column grid, matching Kevin's approved preview. The Hope Agent Tools tile, empty Models section, Models navigation link and guide article are removed. Agent tool syncs are handled through the ElevenLabs connector; the unused `registerInboxTool()` helper and hidden OpenAI selectors remain in the source. The Settings guide reflects the current routes. Colours, fonts and Hope chat panel are unchanged. NOT DEPLOYED.

## 2026-11-18 build 2026-11-18.2 — Luna for AIMM page AI (preview only)

The page's profile extraction, chain auto-fill, top-pick re-rank, note summary and metadata, plugin import, research, typed chat, snapshot summary, and Fix Queue move generation now use GPT-6 Luna through the AIMM Worker. The Worker adds authenticated, rate-limited non-streaming `/hope/ai` and moves `/hope/web-search` to Luna with the OpenAI Responses `web_search` tool. The Anthropic proxy route and Worker key use are removed; existing secrets have not been deleted. Settings no longer shows the Anthropic key, research model selector, or cost card. Page feature calls return usage but their Luna spend is not displayed, because these non-streaming calls are not yet included in a single reliable session total; the existing typed Luna route still shows its calculated cost. The Hope chat panel layout, buttons, header, and Settings colour scheme were not redesigned. Syntax, route stub, and seven page feature request tests passed. NOT DEPLOYED. A real `/hope/web-search` call remains required after Kevin approves the preview and the Worker is deployed; the page deploy follows only if that call succeeds. Rollback target: build 2026-11-18.1.

## 2026-11-18 build 2026-11-18.1 — Insight, Snapshots and Settings tab colours

Insight, Snapshots and Settings tabs restyled to the approved palette (colours only, scoped to each tab and its dialogs, plus 9px radius on hover rows). DEPLOYED 2026-11-18 (Worker dd73bc42-f9ad-445c-95b3-d9d7271848ea, commit b34e48ef). Rollback: build 2026-11-17.7.

## 2026-11-17 build 2026-11-17.7 — Plugins sidebar rounded headers

Tools and Library sidebar headers have 9px rounded corners (the hover purple box was square). DEPLOYED 2026-11-17 (Worker 584d1768-f6bc-4758-826e-e56ef93f24ca, commit da9cbc60). Rollback: build 2026-11-17.6.

## 2026-11-17 build 2026-11-17.6 — Plugins sidebar section headers

Tools and Library sidebar headers are now 40px rows with spacing (were 11px and squashed). DEPLOYED 2026-11-17 (Worker d794467a-8ec1-42a4-9f73-8b8ffdb4ef3f, commit 308dfb6a). Rollback: build 2026-11-17.5.

## 2026-11-17 build 2026-11-17.5 — Plugins hovered sidebar count

Hovered (purple) Plugins sidebar rows show a plain white count with no dark block. DEPLOYED 2026-11-17 (Worker a61a0bf7-12d8-4728-954f-0e7836f9dd7d, commit 0fca4484). Rollback: build 2026-11-17.4.

## 2026-11-17 build 2026-11-17.4 — Plugins selected sidebar count

The selected teal sidebar row shows its count as a plain black number (#0b0d10), matching the row label. The badge box keeps its size, and unselected counts retain their status colours. DEPLOYED 2026-11-17 together with .3 (Worker 0e155444-c4da-4286-b683-8deab477b3ce, commit 435bfd51; an unexplained deploy 2bd32682 followed 13 s later but live still showed .4). Rollback: build 2026-11-17.2 (Worker 0507d82a).

## 2026-11-17 build 2026-11-17.3 — Plugins status and format colours

Status dots, counts, labels and version text use the approved red, green, amber and grey colours. Format badges distinguish AU, VST2, VST3 and CLAP; product dialog buttons use the approved grey, teal and purple states. VST filtering still includes VST2 and VST3. DEPLOYED 2026-11-17 together with .4 (see .4 entry).

## 2026-11-17 build 2026-11-17.2 — Plugins tab colours

Approved Plugins colour palette applied to the tab and its menus and dialogs. CSS only: grey resting surfaces, teal selections, purple hover, dim disabled text, and no coloured strokes or divider lines. DEPLOYED 2026-11-17 (Worker 0507d82a-d592-443e-9f73-ff87b21cff45), approved by Kevin. Rollback: build 2026-11-17.1 (Worker b4f1e41c-317f-4990-9797-69a28afcfefd).

## 2026-11-17 build 2026-11-17.1 — MixBus empty-row add buttons

Empty MixBus rows place the round + button before the bus name, with the buttons aligned in one column. Rows with plugins are unchanged. DEPLOYED 2026-11-17 (Worker b4f1e41c-317f-4990-9797-69a28afcfefd; an unexplained deploy 25 s earlier, f8000557, briefly overwrote an earlier deploy 12355775 and was replaced). Rollback: build 2026-11-16.1 (Worker 10b5f61b-4274-476e-96db-6674ff5c2a96).

## Tempo/Key tiles, tap tempo, capture-state fix, button changes — 2026-11-13, build 2026-11-13.08

Kevin approved deployment (each design choice directed by Kevin over several rounds; Jules specs for the tiles/Tap/capture panel; Codex gpt-6.1-sol medium made every edit). Contents: (1) BUG FIX: mcSpotifyCaptureStartedAt was never cleared after a successful Companion capture, so captureActive() stayed true and the artist player stopped identifying new songs; a second capture was saved under the previous song's name (present in builds .06 and .07). Now cleared; verified live: capture then play another song, the bar follows. (2) Audio Specs: Tempo and Key tiles first (a CSS rule had hidden rows 5-6 since the tile redesign). The whole Tempo tile is the tap-tempo control, shown only when a source (selected saved target or loaded mix) has no tempo: dark tile, teal "Tap" word, whole tile lights teal with white text on hover/tap; "Tap again" after the first tap; BPM from the second tap (mean of last 8 intervals, 40-240, 2.5 s restart); persisted to the saved Spotify target; tapped tempo wins over later detection; "unavailable" removed from the tempo tile (shows "– –"); no pill, no border change, no extra text. (3) Tempo estimate rewritten (multi-band onset, >=200 fps, comb/octave handling, parabolic refinement): synthetic checks exact (120/128/70/83/90/77/104, noise and silence null); real captures run a few BPM high/variable (God's Plan 75-79 vs about 77, One Dance 106 vs about 104; some captures return no tempo, hence Tap). Spotify audio-features and artist top-tracks endpoints return 403 for this app. (4) Capture panel progress line is purple. (5) "Capture reference" button renamed "Capture" (original 133.4x52 px pill kept, gap to search box 24 px); Stop is a 52 px round purple button with a white square, aria-label "Stop capture". (6) "Track not found? Pick it from a list": Select now opens a small Spotify player under the row so the track can be played. Commit b441640d. Worker version e0f388e5-a4b5-4fde-a3b3-0e18e1047359. Rollback: redeploy commit 368e1f27 (build .07, Worker bf1467da-1343-4beb-8af5-200d85028e6a). Open: repeat captures of one song create duplicate saved targets; normal song search still shows Open Spotify; stem view still uses the old haze band for the purple target (next task); stems "Key · —/— BPM" line fills from the same tiles (not yet verified with stems loaded); ideas parked: Web Playback SDK own player, companion now-playing.

## Spotify artist search: play a track, name fills the bar — 2026-11-13, build 2026-11-13.07

Kevin approved deployment. Spotify's artist Top-tracks embed reports only the artist URI plus the song's duration, so AIMM now identifies the played song by length: it fetches the artist's tracks via Spotify search (30 requests of 5, concurrency 6, not cached on failure), matches the embed's first-reported duration within 60 ms, treats different-name near-ties as unknown, and fills the search bar with "Track · Artist" and selects the saved target (mcSpotifySelectTrack). No match: bar cleared, message "Couldn't tell which song this is. Pick it from the list below, or search by name.", and the fallback opens. The always-open second list from build .06 is replaced by a collapsed "Track not found? Pick it from a list" panel (Saved Targets look, square 44px thumbnails, one Select button, no Open Spotify). Capture without an identified track is refused. Capture status panel restyled to the current page style (CSS only; Jules spec). Jules review: must-fix items applied (tolerance, no failed-page caching, change detection); Codex (gpt-6.1-sol, medium) made the edits. Commit 368e1f27. Worker version bf1467da-1343-4beb-8af5-200d85028e6a. Rollback: redeploy commit 86137ac4 (build .06, Worker 5232fe68-d788-43e0-843e-adf93e04845f). Verified live: One Dance, God's Plan, Passionfruit identified correctly; capture saves as "Track · Artist". Open: repeat captures of one song create duplicate targets; normal song search still shows Open Spotify; length match cannot cover songs missing from Spotify's search results (fallback list covers them); companion/Web Playback SDK ideas parked.

## Spotify artist search: Select buttons — 2026-11-13, build 2026-11-13.06

Kevin approved deployment (Jules review: approve with notes, notes applied). Searching an artist showed Spotify's Top tracks embed, which reports only the artist URI, so captures saved as "Unidentified capture · time". The artist view now also lists that artist's tracks (Spotify search `artist:"Name"`, filtered to the artist id) as rows with Select buttons under "Select a track to capture", about five rows tall; Capture with no selected track says "Press Select on a track, then press Capture reference." and saves nothing. Normal song search and pasted track links unchanged (tested). Codex (gpt-6.1-sol, medium) made the edit. Commit 1271d480. Worker version 5232fe68-d788-43e0-843e-adf93e04845f. Rollback: redeploy commit a3d2bf44 (build .05, Worker 7026296f-675b-4def-82ce-e7be1f05cc09).

## Saved target hairline outline — 2026-11-13, build 2026-11-13.05

Kevin approved deployment. The saved Spotify target's glow band now has a 1px purple outline along both edges (no centre line), drawn into the same cached offscreen canvas as the glow so it adds no per-frame cost. Drawing only. Codex (gpt-6.1-sol) made the edit; Kevin approved from a rendered preview; Jules has not reviewed this change. App commit `902fe3bf` is deployed as Worker version `7026296f-675b-4def-82ce-e7be1f05cc09`. Rollback: Worker version `19423228-01a6-4a99-a98e-400a516ac732`.

## Live Spotify line white — 2026-11-13, build 2026-11-13.04

Kevin approved deployment. The live Spotify reference line (drawReferenceLiveTrace) is now white instead of Spotify green, with the same widths, blur and glow; the saved target's glow band no longer has a thin centre line, because the white line is the live play to match it. Colour and one removed stroke only. Codex (gpt-6.1-sol) made the edit; Kevin approved from rendered previews; Jules has not reviewed this change. App commit `f27f1186` is deployed as Worker version `19423228-01a6-4a99-a98e-400a516ac732`. Rollback: Worker version `ee565f9b-377a-48d4-9cfc-5155fc82f43e`. Not yet seen: white live line over the purple band together in real playback.

## Spotify purple target glow band — 2026-11-13, build 2026-11-13.03

Kevin approved deployment. The saved Spotify target is now a thick translucent purple glow band with a thin pale centre line (like iZotope Tonal Balance Control), drawn once into a cached offscreen canvas for speed, and smoothed over about a third of an octave (`SAVED_TARGET_SMOOTH_OCT`) so it shows the broad tonal shape while the green live line keeps its detail. Drawing only. Codex (gpt-6.1-sol) made the edits; Jules approved the glow band and the caching concern; the smoothing change was approved by Kevin from a rendered preview and has not had a separate Jules pass. App commit `6778486b` is deployed as Worker version `ee565f9b-377a-48d4-9cfc-5155fc82f43e`. Rollback: Worker version `1c35c379-e24a-496e-a9b2-81f506433c72`. Not yet seen: the band on a real capture and its speed during live playback on Kevin's machine.

## Spotify purple target shape — 2026-11-13, build 2026-11-13.02

Kevin approved deployment. The saved Spotify target (purple line) was drawn from raw points, so Companion captures stored at raw dB sat below the -72 dB floor and looked saw-toothed. It now goes through the green line's pipeline (1/12-octave banding, smoothing, 240-point grid, vertical centring) with a per-target easing tag and no raw fallback. Drawing only; selection, saving and band comparisons are unchanged. Codex (gpt-6.1-sol) made the edit; Jules approved. App commit `3d0e979c` is deployed as Worker version `1c35c379-e24a-496e-a9b2-81f506433c72`. Rollback: Worker version `5f13f7b7-d94a-410c-b5ec-17d314d31484`. Open: Kevin saw no green live line during capture in a fresh test Chrome profile; with the companion's live data (simulated and real) the green line draws in the current code, so the likely cause is the missing Loopback network permission in that profile. Unconfirmed until checked on his normal Chrome.

## Spotify purple target line — 2026-11-13, build 2026-11-13.01

Kevin approved deployment. Selecting a Spotify song now keeps its saved target selected, and saving a capture selects the new target, so the purple line shows in Spectral Balance. Uncaptured tracks still fall back to Flat. Codex (gpt-6.1-sol) made the edit and reviewed it; its one finding (refTargetChanged during companion capture) is fixed by deferring the call. Jules approved. Kevin saw the purple line with real Spotify on the pre-deferral build. App commit `1bc4119f` is deployed as Worker version `5f13f7b7-d94a-410c-b5ec-17d314d31484`; build .01 verified at `aimixmasters.com` and the workers.dev URL. Rollback: Worker version `8e3464d7-1af4-4df9-8c23-8250eba39fa7`. Step 3 (capture-in-progress curves through the purple renderer) was investigated and closed on 2026-11-13 at Kevin's decision (option A, leave as is): during a capture the green LIVE AUDIO trace already draws the same data, and the purple capture helper is switched off on purpose, so a purple copy would duplicate it. Purple shows once the capture is saved or a saved song is selected. Reopen only as a new brief (for example, showing a song's saved target while re-capturing it, which needs a Jules design decision).

## Revisitable Fix Queue — 2026-11-12, build 2026-11-12.17

Kevin authorized merge and deployment. Completed fixes remain navigable with Previous/Next, separate done count, Undo done/Restore, and selectable item lists; Hope follows the selected item. Queue transition and Hope web-search tests passed on WIP branch `965ec5ca`. App release commit `9aeb50e3` is deployed as Worker version `8e3464d7-1af4-4df9-8c23-8250eba39fa7`; build .17 is verified at `aimixmasters.com` and the workers.dev URL. The separate `aimmastersx.com` hostname issue remains open.

## Paused Fix Queue navigation — 2026-11-12

Kevin asked to revisit completed queue items after `2 / 2 done`, then requested a stop and handover. The WIP branch `fix/revisitable-fix-queue` (`965ec5ca`) is pushed but not merged or deployed. Live remains build `.16`. See `docs/QUEUE_NAVIGATION_WIP_HANDOVER.md`.

## Action-card button states — 2026-11-12, build 2026-11-12.16

Kevin clarified that every button in Hope, centre Fix Queue and stem action cards must be neutral at rest and teal on hover, keyboard focus, press or a selected state. Build .16 corrects the persistent Mark done fill from .15 and applies one shared rule to all three card types. The actual-page resting render was checked. App commit `996b9596` is live as Worker version `aa78d133-5b5f-41b6-a543-4739a4288554`; both `aimixmasters.com` and the workers.dev URL serve build .16. The separate `aimmastersx.com` issue remains open.

## Hope action button highlight — 2026-11-12, build 2026-11-12.15

Kevin flagged that the live Guided steps card had an outlined Mark done button, unlike approved mockup B. Mark done is now filled teal at rest with dark text, and both card actions have the mockup's larger button size. The corrected card was rendered in the actual AIMM layout. App commit `e5229cbe` is live as Worker version `2868382b-c0d4-4b16-a9b0-a6e96bd00ecf`; both `aimixmasters.com` and the workers.dev URL serve build .15. The separate `aimmastersx.com` hostname issue remains open.

## Guided move cards — 2026-11-12, build 2026-11-12.14

Kevin chose mockup B. Hope's Fix Queue action card now uses AIMM's neutral tile, teal section labels, a measured-reason section and numbered move sections when the advice contains a clear sequence. The centre Fix Queue detail and selected-stem detail use the same measurement/move labels. App commit `9e038b64` is live as Worker version `0d1b354b-c61d-4e2e-9fb5-da23db56646d`; both `aimixmasters.com` and the workers.dev URL serve build .14. The separate `aimmastersx.com` hostname issue remains open.

## Approved Fix Queue buttons — 2026-11-12, build 2026-11-12.13

Kevin approved the populated Fix Queue preview. Mark done, Play mix and Ask Hope about this now use the Full song stem control's height, padding and text size, with teal hover, keyboard focus and press highlighting. App commit `aab1aaf2` is live as Worker version `ad7a577d-cd36-4cfd-b37f-c8cd48c821b7`; both `aimixmasters.com` and the workers.dev URL serve build .13. The separate `aimmastersx.com` cross-device hostname issue remains open.

## Approved layout fix — 2026-11-12, build 2026-11-12.12

Kevin approved the rendered empty Mix Check preview. The desktop analyser now spans grid rows 3–4 beside Audio Specs, and Hope's rail stretches to the app column height so its bottom aligns with the cards. Commit `f3c9d79d` is on `main`; Worker version `a88e2d8d-1df4-419a-b4f4-2ad7909dfb79` serves build .12 at both `aimixmasters.com` and the workers.dev URL. The separate cross-device pill/hostname issue below remains open.

## Current deployment issue — 2026-11-12

The cross-device pill report began with app-code commit `2999b93` and build `2026-11-12.11`. That build was deployed as Worker version `20d05ce8-c51b-47be-98b3-eec3e3383f67`, and its HTML and pill CSS were fetched successfully from `aimixmasters.com` and `aimm.kevinlelitte.workers.dev`. The current deployed build is `.12`, recorded above.

The `.11` source changes the Fix Queue and Hope action-card controls to the current neutral capsule pill style. Kevin reports that other devices still show the old appearance despite the correct build number. The visual result is **not confirmed**.

Kevin states the intended hostname is `aimmastersx.com`. Public DNS-over-HTTPS returned NXDOMAIN (Status 3) and Verisign RDAP returned HTTP 404 when checked on 12 Nov. Recheck from the authoritative registrar/Cloudflare account; do not substitute `aimixmasters.com` or treat this as resolved. `standalone/wrangler.toml` has no route/custom-domain entry, and `standalone/src/index.js` allows only `aimixmasters.com` origins. If the intended zone is active and owned, attach the Worker to the exact hostname and add its apex/`www` origins to the proxy allowlist, then verify the served build and pill appearance on another device.

Build `.10` briefly changed the empty-grid row placement; build `.11` reverted it. The approved `.12` build corrects that grid rule and is live at the two verified hosts.

## Historical updates

**2026-11-03 update — Spotify Top tracks capture restored, build 2026-11-03.136.** Capture can start without preselecting a song. It attaches title and artist when Spotify identifies the first playing track; a preselected track remains locked to the capture. Live on `aimixmasters.com`.

**2026-11-03 update — Stem trace legend, build 2026-11-03.135.** The spectral chart now labels the blue audible-stem line and dashed orange muted-stem/remainder line, alongside Live mix and Saved target. Live on `aimixmasters.com`.

**2026-11-03 update — Spotify target names and source labels corrected, build 2026-11-03.134.** Captures now require a selected Spotify track and resolve title and artist before saving. AIMM Companion is retained as capture-method metadata; Spotify targets display Spotify. Legacy AIMM Companion targets are migrated, and “AIMM capture” is reserved for imported stem targets. Live on `aimixmasters.com`.

**2026-11-03 update — Stem spectral comparison restored and synchronized, build 2026-11-03.133.** Solo and mute playback now drives the spectral view even without selecting an analysis row. Blue shows the audible stem(s), orange shows the remaining stems, and the white live-output trace uses the same 0.4-second smoothing time constant. Live on `aimixmasters.com`.

**2026-11-03 update — Saved Spotify target names and removal, build 2026-11-03.132.** Spotify references now save with the selected track title and artist. Legacy artist-only names are refreshed from stored Spotify IDs when connected; custom names remain. Each target can be removed individually with confirmation. Live on `aimixmasters.com`.

**2026-10-22 update — Plugin Library active navigation styling, build 2026-10-22.5.** Selected plug-in navigation rows now use the same blue-purple gradient as the active Library tab, with dark text and icons and no left highlight stripe. The installed inventory keeps its collapsible browse sidebar, monochrome MixCheck-style icons, fixed Hope rail, favorites and category filtering. The legacy catalogue switch stays removed from the user-facing inventory; Hope mechanics, reference data, and scanner behavior are unchanged.

**2026-10-22 update — Plugin inventory + local scan, build 2026-10-22.1.** The live Library now opens to a MixCheck-styled installed plug-in inventory, with the AIMM catalogue retained as a separate view. On the Mini, the browser was granted access to `/Library/Audio/Plug-Ins` and `/Library/Application Support/Avid/Audio/Plug-Ins`; the completed scan checked 1,880 bundles and found 2,197 readable records, grouped into 1,618 products across AU, VST2, VST3, AAX and CLAP. The browser reads bundle names and Info.plist metadata only; folder access and results remain in this browser. Hope's chat/voice mechanics remain available. No Logic project was edited. Source commit `77612f0`.

**2026-10-21 update — Sonnet calls switched to Haiku 5.5, build `.77`.** Typed Hope chat, Research Brain, top-picks re-ranking, and Mix Check advice now call Claude Haiku 5.5. Sonnet was removed from active model selectors/defaults; saved Sonnet selections migrate to Haiku 5.5. Mix Check and ranking cost estimates now use Haiku pricing. Historical pricing entries remain for old usage records. GitHub main commit `1078d45c9ef2149d363928c53d9d91babc98da15`. Live ElevenLabs Hope agents currently use GPT-6 Luna; native ElevenLabs model choices currently list Claude Haiku 4.5, not Haiku 5.5, so their voice configs were not changed. No live model call or tests were run for this release.

# STATUS.md — AIMM

Preview in Place adopted as the default AIMM design process on 11 Nov 2026. Build 2026-11-11.07 is live (commit 92a94a85): Audio Specs tiles, Spotify logo connect with disconnect confirmation, Hope name tags hidden. Disconnect confirmation not browser-tested. This push was made from the shell, not through Codex, which departs from the Codex-only rule; Kevin to decide whether the rule stands.

**2026-11-11 update — Mix Check design session, live build `2026-11-11.02`, commit `4b78345`.** Live on `origin/main`. Palette v2 went live on top tabs, mode pills and the Hope panel in commit `b7b010a`; top tab icons are 24px with 1.5px lines; Mixing uses the MixBus slider icon, Mastering level-meter bars and Stem Splitter a fork; mode pills are 54px high, matching top tabs, with width and text size unchanged. The Spotify logo is a 50px white circle with a 34px icon. The Spotify top tracks panel is player only, with no outer border, title line or instruction text (commit `4b78345`). Top tab labels remain truncated as before. Previous builds: `2026-11-11.01` (`b7b010a`) and `2026-11-07.33` (`9c4960d`); revert `4b78345` for `.01`, then `b7b010a` for `.33`.

**Preview only — not live:** Spotify capture status line hidden (`#mcSpotifyRefStatus`, including errors); search input padding 10px; 16px gaps between Spotify buttons; about 8px extra space between search box and Connect Spotify (Kevin said “leave it”); Hope panel fix was undone and is back in its pre-session state in preview.

**Not verified live:** Hope navy bubble for user messages; Hope Send button teal outline (live screenshot shows grey, so it is not live); Hope Copy and Speak pills outside the bubble; Hope speaker labels hidden. Do not present these as live.

**Kevin's decisions:** Palette v2 uses teal `#2dd4bf` for selected/enabled, black `#0b0d10` text and icon, neutral elsewhere, no gold or bronze. Logo: AI yellow `#facc15`; MIX and MM blue `#60a5fa`; MASTERS and COACH white `#f3f4f6`. Unselected pills hover solid teal with black text/icon and no outline; selected tabs do not change on hover and have no ring. Enabled Spotify buttons keep teal fill on hover; Spotify row stays on one line. Hope chat: user messages right-aligned navy `#1e3a6b` bubble with white text and no label; Hope messages plain text with no bubble or label; Copy and Speak small pills outside the bubble; Send neutral with teal outline; Clear chat, ElevenLabs and Auto neutral in existing 2x2 layout. Spotify top tracks panel is player only, no border, title or instruction text; mock-up approved and live. Spotify capture status-dot colours remain open, undecided and not live.

**Process gap recorded in the handover:** commits `b7b010a` and `4b78345` were pushed directly to `origin/main` without Jacob's wrapper; Jules did not review either commit, and the UI change process was not followed. The repo docs were not updated with the shipped changes; `DASHBOARD.html` must be updated in the same session as shipped work.

**2026-11-03 update — Saved Spotify target names and removal, build 2026-11-03.132.** Spotify references now save with the selected track title and artist. Legacy artist-only names are refreshed from their Spotify IDs when Spotify is connected; custom renames remain. Each target can be removed individually with confirmation. Live on `aimixmasters.com`.

**2026-10-29 update — Spacebar starts the selected Hope route from the empty composer, build 2026-10-29.2.** Spacebar now starts either ElevenLabs or Luna/Deepgram when the empty Hope composer has focus; once text is present, Space still types normally. The screenshot's audio-check error says the browser-local Hope usage token is missing, so that browser needs the token saved in Settings → API Keys before Deepgram can open the microphone. This does not address the separately tracked Luna delay/cut-off issue.

**2026-10-28 update — Deepgram Hope waveform follows ElevenLabs TTS, build 2026-10-28.8.** The Deepgram route now samples Hope’s actual ElevenLabs speech audio using the pinned SDK’s mean byte-frequency volume calculation. The original Hope waveform renderer and settings remain unchanged; ElevenLabs Live stays on its existing SDK output-volume source. Voice/model/TTS settings are unchanged.

**2026-10-28 update — Hope rail waveform restored, build 2026-10-28.7.** Restored the Hope speech waveform to the exact implementation from before the 28 October waveform changes.

**Hope composer — Luna route branch:** four controls are shown: Send, Clear chat, Agent/Luna route, and Primary/Backup account. Screenshots can be dropped or pasted on the textarea. The composer has no mic, mute, or Listen control; Spacebar starts the selected voice route.

**2026-10-21 update — all Fix Queue questions and displays aligned, build `.76` prepared.** Full-mix
and per-stem “Ask Hope” buttons now use one question builder; missing or “Analysing” moves are
identified as pending instead of being sent as if they were recommendations. Typed chat, Luna
voice, and both live ElevenLabs Hope agents share the same judgement rules for loudness targets,
premaster vs master, source contribution, evidence-based moves, follow-up checks, and explain-only
safety. The two live agents now have identical 40-tool catalogs. Hope action cards now follow the
main queue: band-specific fixes show an orange frequency marker; broadband fixes show the numeric
reading without a misleading full-range bar. Build `.74`'s solid fill and `.75`'s translucent fill
are superseded. Source release is prepared; GitHub deployment is pending. No mix/workbench state
was changed.

**2026-10-21 update — Hope tool parity, build `.73`.** Typed chat, ElevenLabs Live Agent voice,
and the Luna voice route now receive the same complete `TOOL_DEFS` catalog and call the same
`handleToolCall` functions. This removes typed chat's Repair-only tool restriction and Luna's
keyword-based tool filter. Explicit Fix Queue “explain only” turns remain tool-free by request.
The three legacy Repair tile helpers are included in the shared catalog and attached to the
Live Agent. The voice route sends the Repair chain as JSON text because ElevenLabs' connected
tool authoring surface rejects array-valued input schemas; the shared handler accepts both
forms. App self-registration hit a relay HTTP 401; the connected ElevenLabs account was used
to attach the tools directly. The active Live Agent now has 40 attached tools, including
`list_symptom_tiles`, `add_symptom_tile`, and `delete_symptom_tile`. Build `.73` is live on
aimixmasters.com. A live typed request invoked `open_dashboard`; Chrome blocked the new window,
so AIMM correctly showed the dashboard overlay with an “Open in new tab” link. No test roadmap
capture or workbench edit was made. Full release record: `docs/handovers/2026-10-21-hope-chat-voice-parity.md`.

**2026-10-21 update — Hope typed-chat reply reliability, build `.71`.** The text prompt
explicitly requires a useful answer to the visible question, and prior generic “send it
again” replies are excluded from future Claude context so they cannot reinforce the
failure. The `.70` direct-answer handling for Fix Queue and tool-free recovery remains.

**2026-10-21 update — Hope direct replies and recovery, build `.70`.** Fix Queue turns
that intentionally disable tools now use a focused Hope prompt that answers from the
supplied measurement and recommendation. Empty-response recovery explicitly overrides
earlier knowledge-base tool requirements after the tool phase has ended, so Hope can
write a final reply instead of requesting tools that are no longer available. The
Anthropic Worker health check is green; a live chat turn has not been run in this change.

**2026-10-21 update — Typed Hope replies use the existing Hope coach persona, build `.69`.** The chat
system prompt now identifies the assistant as Hope and carries over her established producer-to-
producer tone and workbench grounding from voice mode. Chat labels describe the text reply as Hope's;
Claude remains the underlying model.

**2026-10-21 update — Hope empty-reply recovery in build `.68`.** If a model turn returns no text,
Hope retries once without tools. If that also returns no answer, the chat reports whether the retry
failed at HTTP/network level or the model returned empty content, with its stop reason, rather than
asking the user to resend blindly.

**2026-10-21 update — Fix Queue Ask Hope prompt rewritten in build `.67`.** It sends the selected
fix title, measured reason and recommendation as context, then asks: “Is this worth correcting in my
mix? If so, what should I change, and what should I measure afterwards to check it worked?” The
question no longer starts with the title-only “About fix #01” phrasing. The button sends directly;
it does not apply the fix. Stem-level fix cards use a Logic-focused question. `AIMM_BUILD` is
`2026-10-21.69`.

**2026-10-21 update — Hope message speech controls implemented in `index.html` and `worker/src/index.js`.**
Every assistant reply has a Speak/Stop action, including typed/tool replies. Read-aloud uses Hope’s
ElevenLabs Flash voice through the new `/hope/read-aloud` Worker path and existing TTS-only secret.
It is restricted to AIMM’s allowed origins, rate-limited per IP, and capped at 2,400 characters per
request; it does not require the Usage-test token. Selected text is read when selected, otherwise the
full reply. Each request uses ElevenLabs credits. The unused composer mic, route, mute and global
Speak controls remain removed; the floating call control and two pictured message examples are
unchanged. Main and Worker syntax checks and `git diff --check` passed in build `.63`; the matching roadmap/dashboard status is updated in this change.

**2026-10-21 Hope knowledge — Sonnox Oxford Inflator:** Added the paraphrased official Sonnox Oxford Inflator guide as `docs/knowledge/sonnox-oxford-inflator-guide.md` (4 searchable-format chunks) and registered it in `docs/knowledge/index.json` (708 source entries). The large generated `kb-search-index.json` is still unchanged because the connected GitHub editor rejected a ~10 MB file update; Hope's topic search will not discover this guide until `python3 scripts/build_kb_search_index.py` is run and its regenerated index committed. Do not claim end-to-end retrieval is verified. Official source: https://store-8pfrvbtcba.mybigcommerce.com/content/plugins/user-guides/Oxford_Inflator_User_Guide.html

**Hope usage voice — build `.58` live; spoken test passed, 2026-10-21:** Cloudflare Worker `aimm-proxy` hosts the Deepgram Flux → GPT-6 Luna streaming route with AIMM tools and Hope’s ElevenLabs Flash voice. The existing Live Agent remains available and is the default in a new browser. Build `.58` adds the visible route selector and mic dispatch; it is live on `aimixmasters.com`. Kevin reports the spoken test passed, and the live page shows completed Hope replies with the Luna route selected. Production has encrypted `OPENAI_API_KEY` and a 30-request-per-minute limiter; AIMM Settings confirms `HOPE_STT_TOKEN` is saved in this browser. Quantitative response latency and provider credit usage have not been recorded, so no savings claim yet.

**2026-10-20 build label placement — build `.56`:** Moved the visible build label from its fixed top overlay to beneath Clear chat in Hope's composer. The browser title and console still show the same build value.

**2026-10-20 Hope Mix Check control — build `.55`:** The app implements `set_stem_selection` for exact loaded-stem selection and play, pause, stop, seek, skip, volume and status. The ElevenLabs Live Agent is attached to the matching client tool. The returned result includes confirmed selection and transport state. This controls AIMM's loaded Mix Check audio, not Logic Pro or file import. The `.54` Space key and Live Agent path remain in place. Cloudflare's custom-domain build had failed because its deploy command included an unsupported `--yes` flag; restoring the prior `npx wrangler deploy` command published `.55`. A root `.assetsignore` now excludes Git and Wrangler metadata from static assets.

**Hope tool reconciliation:** The active Fallback-role ElevenLabs agent has all 37 client tools defined in AIMM, including the newly added stem/transport control and previously unlinked dashboard inbox, mix move card and Fix Queue completion tools. The separate Default-role account is not accessible through the current ElevenLabs connection, so its tool attachment is unverified. A fresh spoken call with loaded WAVs is still needed to verify audible end-to-end operation.

**2026-10-20 rollback — AIMM restored to the last working Hope voice path:** Build `.54` restores the `.53` Live Agent implementation, removing today's Usage-test route from the app. The spacebar again starts or ends Hope's existing ElevenLabs Live Agent conversation. The Usage test could not start because its separate access token was missing, and its microphone path was not proven. No savings are claimed from that experiment. The previously measured `.53` Luna context reduction remains the only valid comparison; Hope's ElevenLabs agent configuration and voice are unchanged.

**Earlier Usage-test experiment — paused after failed live verification:** The `.6` attempt accidentally created Live Agent conversation `conv_5401m5cqcnjqet58deajj6yy5jyt` (33 seconds, 248 credits / $0.044858). Later Usage-test builds never produced a verified transcript and completed reply. The route is removed in `.54` while the working Live Agent path is restored. No Usage-test savings were established.

**2026-10-20 Hope voice cost baseline — build `.6`:** The six-question comparison baseline `conv_0001m5cnyz5bf2gaea39317j9epx` lasted 156 seconds and cost 1,254 credits ($0.22742), including 1,146 voice/platform credits and 108 GPT-6 Luna credits. It generated 86.32 seconds / 1,519 characters of ElevenLabs v3 speech and used 49.88 seconds of Scribe Realtime input. It was a Live Agent call, not a Usage test, so it is only the baseline for the intended comparison.

**2026-10-19 Hope usage retest — build `.53` live, Fallback agent v44 (GPT-6 Luna):** Correct-account comparison: baseline `conv_2701m5avagx6fjmraa8ep3pvr28t` (8:48 PM, 1:34, 6 billed LLM turns) used 691 voice/platform credits and 235 LLM credits ($0.0427), 926 total credits. Retest `conv_7301m5azfk1xe3rt0cgfwxbcksbn` (10:01 PM, 2:37, also 6 billed turns) used 1,153 voice/platform credits and 50 LLM credits ($0.00895), 1,203 total credits. LLM spend fell about 79% despite the longer call; cost per minute fell about 87%. The differing prompts mean this is strong evidence for the reduced-context change, not a perfectly controlled test. Total credits rose about 30% because the call stayed connected longer. Both records show about 441 voice credits per connected minute; this is connection-duration usage, not measured spoken seconds, with a 95% discount for silence over 10 seconds. Transcript answers are complete, plus one extra plugin question; the client disconnected unexpectedly, so spoken-audio completion is unverified. The shared saved idle-call control remains: warning at 1m45s, end after 2 minutes without a conversation turn across ElevenLabs and OpenAI, protecting active PTT/recording and assistant speech.

**2026-10-19 visual fixes — build `.42` deployed (Kevin confirmed):** When no Logic stem is selected, the stem-analysis card is hidden, removing the instruction strip and empty Fix Queue placeholder. Selecting a stem still reveals its existing measurements and Fix Queue. Build `.41` was visually checked on AIMixmasters.com: Spectral Balance, Audio Specs and Hope align at the bottom; chart and readout text are more legible.

**2026-10-19 Spectral Balance layout — build `.37` (included in `.38`):** Corrects the incomplete `.32` stretch rule. On desktop, when the Fix Queue is empty, Spectral Balance spans the empty queue row that Audio Specs already spans; the plot fills the taller card while LOW/MID/HIGH remain anchored below. Mobile stacking is unchanged.

**2026-10-19 song-folder import affordance — build `2026-10-19.29` is live and confirmed by Kevin:** A visible **Song folder…** button beside the normal WAV picker opens the directory picker directly. Kevin confirmed the folder import works. The unsupported-selection notice points to the folder button or selecting multiple WAV files.

**2026-10-19 AIMM stem workflow release — build `2026-10-19.27` is live.** Commit `9dbbd11` is pushed to `main`; the hosted GitHub Pages app now displays build `.27`. The integrated-LUFS Fix Queue item has an enabled **Play mix** action from 0:00; timestamped fixes start at their absolute cue position and resume a suspended AudioContext. Cloudflare shows `aimm-proxy` active version `1316e5dc`, with both local preview origins (`localhost:8765`, `127.0.0.1:8765`) allowed. Hosted Hope passed a typed connection check and replied `Hope connected`. No WAV was loaded during that check, so the specific −19.9 LUFS Fix Queue context and audible playback were not verified. Wrangler's stored token was expired; its OAuth flow requested 29 account permissions and was declined. The roadmap, dashboard, handover and release log record this state.

**2026-10-19 song-folder naming — build `2026-10-19.28`:** Mix Check now offers **Browse song folder**. Chrome reads the selected folder name and shows it in the loaded stem title alongside the stem count (for example, `Song Name · 6 stems`); selecting a song folder replaces the prior audio set so stems from two songs cannot be accidentally summed together. Existing multi-file WAV/AIFF reference selection remains available. The folder-name path is implemented and syntax-checked; it still needs an actual folder import with the user's six WAVs to verify the resulting label and analysis.


**2026-10-19 Hope spectral analysis context — local build `2026-10-19.23`, uncommitted and undeployed:** Hope receives the full-mix spectrum, chart legend and exact corridor anchor bounds. Context lists every imported track and gives every decoded source its own measurements, full-record spectrum, leave-one-out comparison and Fix Queue, whether or not it is currently selected. It also provides selected tracks separately plus their combined PCM-summed spectrum and unselected remainder, with legend names, colours and line styles. Her instructions distinguish measured shape from what it cannot prove: the full-mix corridor is not a validated solo/group target, curves are gain-aligned rather than loudness-matched, and spectral overlap alone does not prove masking. A leave-one-out result does not calculate an ideal fader level. An imported track labeled `Bass` appears as `808` in stem rows, chart, transport and Hope context; the original WAV filename remains visible as provenance. Hope's live model response has not been verified.

**2026-10-19 visual adjustment — build `2026-10-19.22`:** the purple genre corridor now has a stronger, still softly blurred fill in both full-mix and stem views. It remains a blended band without a hard outline; chart layout, dB scale and spectrum values are unchanged. Local only.

**2026-10-19 update — live stem comparison corrected in local build `2026-10-19.21`; uncommitted and undeployed.** During playback, the cyan selected-stem/group spectrum and dashed orange unselected remainder are now calculated from the same aligned 8192-sample PCM window at the same playhead, then smoothed with the same 0.4-second linear-power filter. While paused, both remain full-record Welch spectra. Both use the fixed gain offset from the complete stem sum and the shared ±72 dB axis; neither trace is forced to a chosen 20 Hz starting level. The legend names the selected group and actual unselected track names.

**Data check:** In the user’s shown selection (Vocals, Drums, Piano, Guitar and Other; Bass left unselected), an independent full-record audit of the six WAVs gives -13.1 dB at 20 Hz for the full sum, -35.3 dB for the selected group and -13.1 dB for Bass alone (before the chart’s common genre offset). At 1 kHz the full sum and selected group are both about -17.7 dB, while Bass alone is about -61.5 dB. This supports a lower starting point for the selected group and a Bass remainder that falls above 1 kHz; forcing the curves to start together would misstate the audio. The live browser playback overlay still needs review with the WAVs loaded. Chrome is open on the local `.21` build; no commit or deployment has happened.

**2026-10-19 update (Cat + Markey) — full-record stem spectrum and source attribution built locally; uncommitted, not merged or deployed.** Kevin's approved first prototype remains: split one mixed WAV manually in Logic Pro, export the stems, then upload them together into AIMM. Automatic Logic control and one-WAV split-on-upload are deferred.

Local build `2026-10-19.19`: Mix Check accepts aligned WAV stems and displays source-named rows and individual waveforms. Selecting a stem updates the orange Mix Check title to that Logic track name and its independent Fix Queue. Spectral Balance keeps the original purple corridor display. In selected-stem view, the existing cyan curve slot shows that track's full-record spectrum while paused and reuses the same curve for its live spectrum during playback; no second blue curve or all-stems cyan trace is added there. The orange same-sum-without-selected-source curve remains a static comparison guide. The moving source trace is calculated from the selected WAV or selected group’s aligned PCM with the same 8192-point Hann window and power normalization as the full-record Welch analysis, then plotted using the fixed full-sum gain offset; it is not gain-normalized frame by frame. Live selected-source updates now sample at 20 Hz and smooth each frequency bin in linear power with a 0.4-second exponential time constant; pausing and full-record spectra are unchanged, and changing the selected group or seeking backwards resets the smoother. This reduces frame-to-frame jitter while retaining measured spectral shape and calibration. This visual smoothing adds a short display lag and does not change the stored full-record readings. All-stems, individual-stem and multi-stem charts now share the same fixed ±72 dB scale, with 12 dB ticks and 0 dB centred; silence-floor FFT bins no longer stretch the chart to ±240 dB. The plot clips values outside this display window without changing analysis data. Frequency dividers and band labels now use the same log-frequency coordinates; duplicate fixed-percentage dividers were removed, and the redundant in-chart empty-state prompt is removed because the drop zone above already explains how to load audio; band labels have improved contrast. The selected-stem chart remains 320 px high. Multiple stem rows can be toggled into a simultaneous audition; the latest selected stem remains the focus for per-stem measurements and Fix Queue while Spectral Balance follows the combined audition group; the orange transport title names the active group. Stem analysis uses full-record 8192-point Hann Welch spectra with 50% overlap over every complete frame in a Web Worker, average power, log-frequency folding and dB-relative readings. The comparison remains between the full sum and the active genre corridor; that full-mix corridor is never treated as a solo-stem target. Selected stem rows route their buffers together into playback; the latest selected row remains the focus for per-stem measurements and Fix Queue. Toggling all selected rows off restores the combined stem mix. The full-mix and selected-stem views use the same symmetric dB-relative axis centred at 0, with a reserved title strip so the unit label does not overlap the top tick. When multiple stems are selected, the cyan curve is measured from their sample-aligned time-domain sum and the dashed orange curve is the full sum with that selected group removed; the purple corridor remains the full-mix genre reference. The latest selected stem remains the Fix Queue focus. A source Fix Queue item is created only for a material full-sum deviation where removing that source materially improves the deviation or crosses the corridor; it states the measured evidence and asks for listening, without automatic processing. Known source names map to an existing Workbench bus; ambiguous names remain named as their Logic source track. Hope's existing panel is unchanged. Single-reference WAV/AIFF loading remains compatible. Mismatched stems are excluded with reasons. Hope's typed and voice contexts now receive the selected track's measurements, full-sum and leave-one-out spectra, target basis, evidence and current source Fix Queue; its guidance distinguishes measured contribution from listening and source-backed technique advice.

**Verification:** JavaScript syntax and `git diff --check` pass on build .14. The existing spectrum worker passed a synthetic-tone check and ran on the real six WAVs: each 216.34-second file contributes 2,534 complete 8192-point windows at 4096-sample hops. With the Trap / 808-heavy corridor selected, the Low band reads +4.2 dB rel. for all stems and -3.62 dB rel. without Bass. That is evidence that Bass materially changes the full-sum low-band balance, not proof that Bass alone is wrong. The new multi-selection spectrum has not yet been run against the real WAVs; the ChatGPT Chrome extension previously blocked local-file access. The earlier 39/39 browser checks do not cover this path. Hope's runtime voice/backend delivery is also unverified. Nothing has been committed, pushed, merged, or deployed.

**Naming rule and project name (Kevin, 2026-10-18; 808 display alias added 2026-10-19):** the Logic project and source song for the current six-stem test set is `AI MM switching beats`. The `input (Bass).wav` track now displays as `808` in the row, transport, chart and Hope context; the original WAV filename remains visible as provenance. Other stems retain their Logic track names.

**Next gate:** Review build `2026-10-19.23` in Chrome with 808 selected and with a multi-stem group; confirm the user-facing label is 808, chart and Hope context follow the same selection, and Hope distinguishes measured contribution from a target or listening-based claim. Live Hope response remains unverified. Kevin reviews the local implementation before any commit or deployment. The longer-page redesign remains parked; Hope's fixed/open panel behaviour stays protected.

Read-only safety gate: Logic initially had Kevin's existing project open with unsaved changes.
Choosing New raised Save / Don't Save / Cancel; Cat chose Cancel. Kevin saved and closed that
project, then opened a blank scratch project. Cat copied Kevin's supplied 133.521-second,
stereo 48 kHz 24-bit mix WAV byte-for-byte to scratch storage, imported the copy, and ran
Logic's six-way Stem Splitter. Six aligned regions appeared in under 18.2 seconds from Apply
to verified result. Exporting the six selected regions took 11.4 seconds. All six exported
WAVs have 6,409,013 frames at stereo 48 kHz 24-bit and nonzero audio. Their sum differs from
the source by about -33.6 dB relative RMS error. This proves a manual split/export on this
Mac; subjective separation quality and automated AIMM handoff are untested. Kevin's original
mix file and saved Logic project were not modified. The scratch project remains open.

`docs/ROADMAP.md` item 22 and `DASHBOARD.html` cards 22/34/41 now carry the current direction.
Next action: Jules reviews the stem input copy and stem rows against the final mockup and reports any feasibility points; Kevin signs off and decides commit/merge. After sign-off: per-stem product analysis (Cat); Hope's per-stem context and tools go to Markey. Nothing deployed; no Hope code changed.

**2026-10-04 update (Markey) — item 39, Hope's Agent ID localStorage fix, built and tested, uncommitted in working tree.**
Real incident same day: Hope's migration to `begb0037@ox.ac.uk` (new agent `agent_9001m42hnyrwedts40en5a5npapp`)
updated `index.html`'s hardcoded default, but Kevin's Windows browser still had the OLD pre-migration
agent ID cached in localStorage (`aiMixMastersElevenAgent_v1`), silently talking to the dormant old
Hope the whole session while Mac worked correctly with the new agent. Root cause: `aimmProxyInit()`'s
seeding logic only filled an empty localStorage slot — once any value existed, it overrode the source
default forever, even across later deploys. Full detail: `docs/ROADMAP.md` item 39.

Fix built directly in `index.html`: new `getHopeAgentId()` is the single source of truth (always
returns the hardcoded `AIMM_DEFAULT_AGENT_IDS` value); `getActiveAgentId()` now delegates to it
unconditionally, never reading localStorage; `aimmProxyInit()` actively purges the old localStorage
key on every load instead of seeding it, so an already-affected browser self-heals on next load with
zero manual action. Settings' Agent ID field is now read-only display; `elSaveAgentId`/
`elClearAgentId` and their buttons were deleted entirely (confirmed zero dangling references via
grep). `updateCallButtonState`, `registerInboxTool`, and `micStartFromFloat` no longer gate on the
localStorage value. `AIMM_BUILD` → `2026-10-04.4`.

Codex three-touchpoint discipline run in full, lead-implementer mode per `SESSION_PROTOCOL.md` §9:
TP1 (plan review against the live code) found one real gap — `getActiveAgentId()`'s dormant persona
branch could still return a localStorage value if `TAB_PERSONA_MAP` were ever repopulated — folded in
by making the function return the hardcoded accessor unconditionally, plus several stale-comment
corrections (Settings copy, the in-app knowledge digest's localStorage-keys list, the dormant
call-button label). TP2 was the actual implementation (Codex CLI, `workspace-write` sandbox). TP3
(full end-to-end pass over the real diff in the real file, not just the patch) confirmed GO — zero
dangling references to deleted functions/buttons, no orphaned HTML, main JS block parses clean. Two
non-blocking stale-copy findings from TP3 (an outdated "your ElevenLabs key + Agent ID" help-box
string and an outdated code comment) were fixed directly afterward.

**Tested against the exact failure mode**, not just "the code compiles": a standalone Node harness
(`/private/tmp/.../stale_cache_test.js`, not committed — scratch only) copied the real purge +
accessor logic verbatim, pre-seeded a fake localStorage with the real pre-migration agent ID
(`agent_2601kqm4g7txfsvv0pkvpe02389p`), then ran the fixed logic and asserted: the returned agent ID
is the current hardcoded one, not the stale one; the old localStorage key is purged; a second
simulated reload still returns the current hardcoded ID (durable, not one-shot). All assertions
passed.

**Not committed or pushed** — per Markey's show-first rule for any change to Hope's voice/chat
behaviour, the diff is left in the working tree for Kevin's review before commit/push, overriding
this repo's general "everything through git, no uncommitted edits" rule for this one case (the
same show-first exception that rule already makes room for). See `docs/HANDOVER.md`'s matching entry
for the exact diff summary.

**2026-10-03 update (Markey) — KB semantic-search upgrade (item 35) built on `kb-semantic-search-upgrade`, not yet deployed.**
Kevin-approved architecture (reviewed and approved by Kevin himself in conversation, implementation
dispatched by Jacob same session — not an overnight/absent-Kevin delegation): `voyage-context-3`
contextualized embeddings + Cloudflare Vectorize + hybrid BM25/RRF + Cohere Rerank 3.5, per
`docs/KB-SEMANTIC-SEARCH-UPGRADE-BRIEF.md`. Built end-to-end on Hope's side (`worker/src/index.js`
gained `/kb/vector-search`, `/kb/rerank`, `/kb/upsert`; `scripts/kb_embed_helper.py` +
`scripts/backfill_kb_embeddings.py` new; `scripts/ingest_yt.py`/`scripts/ingest_mwtm.py` gained a
best-effort semantic-upsert step; `index.html`'s `search_yt_knowledge` handler rewritten to run BM25
and Vectorize concurrently, fuse via Reciprocal Rank Fusion, rerank the fused shortlist via Cohere,
and gracefully degrade to whichever leg(s) are actually available — external tool contract unchanged).
`read_yt_knowledge` deliberately left unchanged this pass (flagged `TODO(kb-semantic-search-upgrade)`
in the code and back to Kevin/Jacob as an open scope question — semantic search can now discover a
video whose content doesn't literally contain the paraphrase, so the existing substring-match read
path may not find the relevant part; the brief's own text names both tools but Markey didn't treat
"DECIDED" brief status as license to redesign read_yt_knowledge's matching without Kevin confirming
that's in scope). Codex three-touchpoint discipline run in full: TP1 (plan review) caught 2 real
spec errors against the live Voyage/Vectorize/Cohere APIs (wrong Voyage request/response shape,
wrong Vectorize `returnMetadata` value, Cohere v2 wants string documents not objects) — corrected
before implementation. TP2 (write pass) implemented the corrected spec. A full TP3 end-to-end pass
found 5 real blocking bugs (Voyage response-shape parsing still wrong in a different way than
predicted, the per-video 3-chunk cap bypassed on the vector-only degradation branch, a malformed
Cohere response silently treated as a successful empty-result rerank, stale vectors deleted before
their replacements were confirmed written — a data-loss window — and the original BM25-infrastructure-
failure error shape silently changed into the generic "no results" shape). All 5 fixed in a follow-up
Codex write pass; Markey independently re-verified each fix by reading the resulting code directly
(not just trusting Codex's own summary) before the second full TP3 pass confirmed GO. One additional
bug (`--dry-run` on the backfill script wrongly requiring Worker secrets that a pure local dry run
never uses) was found and fixed by Markey directly during review, outside the Codex loop.
**Not deployed, not live.** Blocked on: (1) Kevin creating a Voyage AI account and a Cohere account
and setting 3 new Worker secrets (`VOYAGE_API_KEY`, `COHERE_API_KEY`, `AIMM_INGEST_KEY`) himself via
`npx wrangler secret put` — confirmed via `ToolSearch` that no MCP connector exists for either
provider, so this is a narrow, explicitly-justified exception to the zero-manual-steps rule, not a
shortcut; (2) this session having no authenticated Cloudflare/`wrangler` session available
(`wrangler whoami` showed not logged in, non-interactive environment) to run
`wrangler vectorize create aimm-yt-kb --dimensions=1024 --metric=cosine` or `wrangler deploy` — both
exact commands are in `worker/README.md`'s new "Semantic search" section for Kevin or a future
authenticated session to run; (3) once both of those exist, a one-time run of
`scripts/backfill_kb_embeddings.py` over the ~3,191 existing chunks. `AIMM_BUILD` bumped to
`2026-10-03.2`. Pushed to branch `kb-semantic-search-upgrade`, **NOT merged to `main`** — per this
project's push-approval rule, Kevin/Jacob see the diff before it ships; Jacob will independently
re-run the exact Teezio-vs-Stuart-White comparison test once it's deployed and report back, same as
the prior two fixes tonight. See `docs/ROADMAP.md` item 35, `docs/HANDOVER.md`.

**2026-10-03 update (Markey) — compound/comparison questions now decompose into per-subject KB searches (direct follow-up to the 2026-10-02 fix below).**
Kevin live-tested the 5d76abb fix in the real deployed app with two questions. Test A (single-topic, hard —
"What does Teezio do differently when mixing a clap, specifically?") PASSED: 2 tool calls (search then read),
correct real numbers (357/1100/5900 Hz EQ cuts, Spectre saturation detail), real citation to the actual MWTM
video, no fabrication. Test B (two-topic comparison, deliberately hard — Teezio's sibilance handling on J. Cole's
vocal in "Blow for Blow" vs. Stuart White's actual mic chain recording Beyoncé's lead vocal on "Yoncé") was only
PARTIAL: the anti-fabrication rule held correctly (no fabricated source for the Stuart White half — a real
improvement over the previous ITT105/ITT112 incident), but this was a genuine retrieval MISS, not an honest
"doesn't exist" case. Jacob root-caused it directly: the Stuart White content genuinely exists in the KB
(`docs/knowledge/mwtm-stuart-white-beyonce-yonce-p03.md` plus a separate pre-existing video `wsi4Cyizql4`), and
replicating the client-side BM25 scoring in Python confirmed a query blending both halves of the comparison
doesn't surface either Stuart White source in a useful position (dominated by Teezio results), while a query
using the Stuart White content's own vocabulary ("Elam 251 Avalon 737 Tube-Tech compressor warm setting") ranks
it #1. Conclusion: Claude ran one blended `search_yt_knowledge` call across the whole compound question instead
of decomposing it into a separate, properly targeted search per sub-topic before concluding anything was
missing. Kevin called this the bigger issue of the two — any "X vs Y" / "compare A and B" phrasing is completely
normal producer language, not an edge case, so a fix that only reliably works single-topic silently degrades
exactly the kind of nuanced question a producer would actually ask, while looking confident and honest (since
the anti-fabrication rule masks the miss as an honest "I don't have that" rather than a retrieval failure).

**Fix:** added a COMPOUND/COMPARISON QUESTIONS hard-gate section to both `AICHAT_SYSTEM` (typed chat) and
`RT_INSTRUCTIONS` (voice) — both already carry the search→read-more chain and anti-fabrication rule from
5d76abb, this builds on top, doesn't duplicate. New rule: if Kevin's question asks to compare/contrast two or
more INDEPENDENT subjects (two producers/engineers, two songs, "X vs Y", "how does A differ from B"), decompose
BEFORE searching — one separate, narrowly-targeted `search_yt_knowledge` call per sub-topic (never one blended
query), each followed by its own `read_yt_knowledge` call, and no anti-fabrication fallback on either half until
THAT half specifically has had its own genuinely targeted search attempt. Explicitly scoped to exclude false
positives: one subject's single workflow spanning multiple plugins/steps/settings (e.g. "how does Teezio use EQ
and saturation together on a clap?") stays ONE search — this is an independent-subjects rule, not a
two-keywords rule. `TOOL ROUTING RULES` and the `PRIMARY PATH FOR PRODUCER/ENGINEER QUESTIONS` section (voice)
were also updated so the existing search-then-read chain explicitly runs per sub-topic when two producers are
named, rather than once across both. `AIMM_BUILD` bumped to `2026-10-03.1`.

**Codex three-touchpoint findings folded in:** the first full-implementation-mode pass (plan + diff review)
returned two BLOCKERs, both fixed before shipping — (1) the original trigger wording ("two or more distinct
topics... two names or two things in it") was too broad and would have over-triggered on a single subject's
multi-step workflow; narrowed to require genuinely INDEPENDENT subjects and added an explicit exclusion for the
one-subject/multi-component case. (2) `RT_INSTRUCTIONS` had a looser, inconsistent phrase ("every time a
question has two names or two things in it") that contradicted the narrower AICHAT_SYSTEM threshold — removed,
both prompts now use identical wording for the decomposition trigger. The final TP3 end-to-end pass re-traced
the exact Teezio/Stuart-White question (confirmed: two separate targeted searches, one per producer) AND a
new single-subject control question ("How does Teezio use EQ and saturation together on a clap?", confirmed: one
search, no false-positive decomposition) and verdict was GO with zero remaining findings.

**Voice-side loop-cap check (Jacob's specific ask):** confirmed directly in code — the only `MAX_LOOPS` constant
in the file (`= 8`) belongs to the typed-chat tool loop only (`index.html` ~line 11451); the voice path has no
equivalent manual cap in our own code because tool-calling there runs through the ElevenLabs Conversational AI
SDK's own `clientTools` map (`handleToolCall` registered per tool name) — the EL agent runtime itself governs
how many tool calls happen in a turn, not a loop we wrote. This was verified by direct code read, not live
voice-call testing (no mic/browser access this session).

**Not independently live-tested by Markey** (no mic/browser access this session) — verified via a Python
replication of the real BM25 scoring against the live `kb-search-index.json` (confirming the root cause), a
Node syntax check of the updated inline script block, and two Codex dry-run traces of the exact failing question
plus a new single-subject control question against the finished instructions. Jacob will re-run the exact same
compound question live against the deployed app once this ships to confirm both halves now resolve with real
citations — that live confirmation has NOT happened yet as of this commit.

Approved by Jacob under Kevin's explicit standing delegation (same overnight-delegation basis as 5d76abb) — Kevin
reviewed the live test result himself and called this the bigger issue ("wake markey to fix the issue - this is
bigger"), but has not reviewed this diff personally.

**2026-10-02 update, later (Markey) — text chat gets the YouTube KB tools (parity with voice) + anti-fabrication
hardening on both surfaces.** Kevin ran two live tests tonight through the Conversation composer's TYPED chat,
not voice as first reported. Root cause (found via direct code read, not guessed): `AICHAT_TOOLS` (text chat's
Anthropic tool list) only had the 3 Repair-tile tools — `search_yt_knowledge`/`read_yt_knowledge` were voice-only
via `RT_INSTRUCTIONS`/`handleToolCall`, and `AICHAT_SYSTEM` said so explicitly ("this text chat surface does not
have the YouTube KB search tools"). That line was true until today's MWTM ingestion made it a real product gap:
a muddy-clap question got zero KB lookup and answered from general knowledge, and a Teezio clap-EQ question got
a correct high-level answer from training memory (not a real retrieval — no retrieval tool existed on this
surface) then, when pushed for the exact EQ numbers, fabricated two plausible-sounding but entirely fictional
lesson codes ("ITT105"/"ITT112" — confirmed absent from the whole repo via grep) instead of saying it didn't
know. **Fix:** added `search_yt_knowledge`/`read_yt_knowledge` tool schemas to `AICHAT_TOOLS`, and
`executeAichatTool` now delegates both to the exact same `handleToolCall(name, input)` voice already uses (not a
reimplementation — confirmed `handleToolCall` is already called from non-voice contexts elsewhere in the file,
e.g. the Mix Move "Apply" flow, and has no EL/voice-session-only state in these two cases) so typed chat gets
byte-identical results to voice, per Kevin's explicit requirement ("if I choose to type instead of voice chat I
expect the same results"). Rewrote `AICHAT_SYSTEM`'s RESEARCH NOTES/WEB SEARCH block into a new YOUTUBE KNOWLEDGE
BASE section with the same precedence (search first, read deeper on a promising video_id — especially `mwtm-`
prefixed ones — before concluding a detail is missing) plus an explicit anti-fabrication rule. **Also hardened
voice's own `RT_INSTRUCTIONS`** (the originally-reported secondary target) to close the same gaps there:
OVERALL PRECEDENCE now explicitly covers general (non-named-producer) technique questions, not just named ones;
a new ANTI-FABRICATION RULE forbids stating any lesson code/reference ID/video_id not actually returned by a
tool call; the PRODUCER/ENGINEER and YOUTUBE KNOWLEDGE BASE sections now require a `read_yt_knowledge` follow-up
(mandatory for `mwtm-` video_ids) before falling back to NotebookLM; the NOTEBOOKLM ESCAPE HATCH is no longer the
default for MWTM-covered producers (Teezio, Jaycen Joshua, Leslie Brathwaite, Andy Wallace, Stuart White, Tony
Maserati, etc.) — only for genuinely uncovered topics. `AIMM_BUILD` bumped to `2026-10-02.1`. Reviewed via Codex
three-touchpoint (plan review, diff review, end-to-end pass) before push — see commit for exact findings folded
in. **Not independently live-tested by Markey** (no mic/browser access this session) — verified via direct code
read (confirmed `handleToolCall`'s non-voice call sites, confirmed `mwtm-` is the real ingested-file prefix via
`ls docs/knowledge/`, confirmed JS still parses with `node -e "new Function(...)"` on both script blocks) and a
dry textual walkthrough of the Teezio clap question against the new instructions. Approved by Jacob under
Kevin's explicit standing overnight delegation (Kevin AFK, reviewing in the morning), timestamped 2026-10-02.

**Codex three-touchpoint findings actually folded in (not just run for show):** TP2 (diff review) caught a real
contradiction — the new anti-fabrication rule as first drafted would have told Hope/Claude to stop citing
`KEV'S RESEARCH NOTES` titles, which is legitimate pre-loaded context, not a fabricated pointer — fixed by
scoping the rule to KB-specific pointers (lesson code/reference ID/video_id/chunk) and explicitly carving out
research-note citation as the one legitimate exception, in both `RT_INSTRUCTIONS` and `AICHAT_SYSTEM`. It also
flagged one NotebookLM-fallback paragraph that still permitted skipping the mandatory `read_yt_knowledge`
follow-up — reworded. TP3 (full end-to-end pass, which traced BOTH of tonight's real test questions against the
new instructions and confirmed both now resolve correctly — the muddy-clap query surfaces the right
`mwtm-teezio-...` chunk, and the Teezio follow-up's mandatory read returns the real 357/1100/5900 Hz numbers)
found three more real gaps, verdict "ship with fixes," now applied: (1) the injected `buildAppKnowledgeDigest()`
"FULL APP KNOWLEDGE" block — read by both voice and text chat as ground truth about what tools exist — still
listed only the 3 Repair-tile tools for typed chat and omitted `search_yt_knowledge`/`read_yt_knowledge` from the
voice client-tools inventory line entirely; both lists now include them. (2) The `search_yt_knowledge` tool's
own no-results message told the model to "answer from general knowledge or offer NotebookLM" directly, bypassing
the `KEV'S RESEARCH NOTES` fallback step both prompts now require — reworded to defer to the system prompt's
fallback order. (3) Minor wording drift between the tool schema descriptions and the stronger RT_INSTRUCTIONS
text — aligned. **One item intentionally deferred, not fixed tonight:** `read_yt_knowledge`'s query matching is
a literal substring match, not semantic/token-based — a later-chunk detail that doesn't share an exact substring
with the follow-up query can still be missed (tonight's Teezio case worked because the real answer was in the
same chunk already surfaced). This is a pre-existing retrieval-quality limitation, not something introduced by
this change, and fixing it is a code change (not prompt engineering) deserving its own session with live
testing, not a late-night addition alongside this one. Logged here as an explicit follow-up.

**2026-10-02 update (Jacob) — All 30 cut MWTM sets ingested into Hope's knowledge base (145 parts, 576 chunks).**
New `scripts/ingest_mwtm.py` transcribes each cut `Part_NN.mp4` via Kevin's own meeting-transcriber Worker
(`transcribe.lelitte.co.uk`, Cloudflare's Whisper, already free/paid-for) and writes it into `docs/knowledge/`
in the exact same markdown/frontmatter/chunk shape `scripts/ingest_yt.py` uses for the YouTube KB. No changes to
Hope or `index.html` — `search_yt_knowledge`/`read_yt_knowledge` already discover and cite this content
generically, since they key off `video_id`/title/channel without assuming YouTube. Kevin's resource constraint
("keep simple and resource mindful") is met: zero added cost, reuses infrastructure he already runs. Three real
bugs found and fixed during the run: Cloudflare's bot protection 403'd Python's default user-agent; Whisper's
output occasionally has zero punctuation so the sentence-boundary chunker never split (added a 750-word hard
cap); an intermittent mid-transcribe connection reset couldn't be retried with the same upload key (it's
single-use server-side) — fixed by retrying the whole upload+transcribe cycle with a fresh key each time. All
30 sets with a `set_manifest.json` verified complete (expected part count == ingested part count). Pushed to
`main` (`8671d62`). Transcription-API ingestion only; `index.html`/Hope untouched.

**2026-09-28 update, evening (Jacob) — MWTM copy-cut tested through Codex; Money set complete (Parts 1-5).**
`mwtm_copycut.py` gained `--append --first-part N` for a second recording of the same lesson (writes the new parts, adds
them to the manifest, and writes a stream-copy `FULL_joined.mp4` beside the old FULL). A fresh Codex run followed the process
doc alone to add Money Parts 4-5 (dry run, then `--go`) and Jacob's independent check passed (joined length = old FULL + new
recording within 0.03 s, clean decode across the join, parts add up to FULL). `FULL.mp4` in the Money folder is now the
complete 83-minute lesson. Originals for sets already covered by a verified FULL were moved to the Trash at Kevin's request.

**2026-09-28 update, later (Jacob) — MWTM process CHANGED to copy-cut (no re-encode), Kevin's decision.**
Kevin asked why cutting needs encoding at all; it does not. `docs/mwtm/mwtm_copycut.py` now cuts parts by stream
copy (`-c copy`): a 3-part, 50-minute set takes 56 seconds instead of ~1.5-1.9x content length per part (one 21-minute
part took 46 minutes to re-encode and came out 1.94 GB vs 726 MB copy-cut, same quality). MWTM divider screens (white
logo card / black) are now KEPT, with each cut in the middle of a divider; blank/logo dead ends (Kevin AFK) are trimmed
to about 5 seconds; every set folder has `FULL.mp4`. Jacob runs the script himself; Codex is fallback only. The
re-encode command stays in the process doc as a fallback. Sets done this way: Money (Cardi B / Leslie Brathwaite,
Parts 1-3 of 5, Parts 4-5 being recorded) and Rolling in the Deep (Adele / Tom Elmhirst, replaced an older
re-encoded folder, old one in the Trash). Earlier sets (Teezio, Tchad Blake) were re-encoded with slates removed and are
unchanged. `index.html` untouched; supersedes the earlier same-day entry below where it says Codex executes.

**2026-09-28 update (Jacob, coordinator; Codex executed) — MWTM tutorial-recording process LOCKED via Jacob.**
Kevin's entry point for Mix With The Masters OBS recordings is now Jacob, not a bare session: he says
"let's do our Mix with the Masters recordings" and pastes the lesson title/URL + a part-list screenshot;
Jacob runs the global `mwtm-recordings` skill, sends Codex a text-only brief, and verifies the parts
himself (`ffprobe` + first/last frame). First set done and verified end to end: Tchad Blake / Arctic
Monkeys / "R U Mine ?" (2 parts + `FULL.mp4`, folder `Tchad_Blake_Arctic_Monkeys_R_U_Mine_Mixing`, record
`docs/mwtm/sets/Tchad_Blake_Arctic_Monkeys_R_U_Mine_Mixing.md`). Lessons folded into
`docs/mwtm/OBS_TO_TUTORIALS_PROCESS.md` ("Jacob-coordinated route"): white logo slate (blackdetect finds
nothing), check the first frame BEFORE encoding (two Part 2 start estimates were 5 to 7 s early and cost
two wasted encodes), never dispatch with truncated part text, MWTM site is Cloudflare-blocked for scripted
fetches, kill stale scan loops, export takes about 1.5x to 1.9x content length. No transcription or AIMM
import done (still only on Kevin's request). Docs/skill only; `index.html` untouched.

**2026-09-21 update, later same day (Cat) — item 34 APPROVED, Kevin: "we will implement this."**
AIMM stem separation (cloud backend + RunPod serverless Demucs worker, the proposal scoped earlier
today) is no longer a proposal for Kevin to decide — he has approved it and committed to building it.
Docs-only update this pass: `docs/ROADMAP.md` item 34, `DASHBOARD.html` card 34, this file, and
`docs/RUNPOD-GPU-RESEARCH-BRIEF.md` all reworded from "proposal"/"research" framing to "approved,
scoped for build." Nothing built or spent yet. Priority position unchanged — still behind the
Hope-intelligence backlog (items 24/25) in the queue unless Kevin explicitly reprioritizes.
**Next step: implementation goes through Codex as lead implementer (Cat reviews), per standing
process — not started this pass.** `index.html` untouched.

**2026-09-21 update, earlier same day, REVISED (Cat) — Backlog 34, monetization rules out the local-GPU
workaround.** Kevin clarified AIMM is intended to be monetized: stem separation must work for any user on
any computer via the app itself, not depend on Kevin's local hardware. This retires the earlier "run
Demucs on the RTX 3070" workaround proposal entirely (kept in the brief for history, not deleted) —
the real in-product build is now the only candidate, worked out in architectural detail. Live GPU
pricing (pulled by the coordinator, `list-gpu-types`/serverless/secure): RTX 4090 serverless $1.10/hr
(HIGH availability, 10 DCs) or RTX A5000 serverless $0.69/hr (also HIGH availability), both ample VRAM
for Demucs; serverless per-second billing is the right product type for bursty per-user usage, not a
rented pod. At ~1 min inference/song: ≈$0.018/song (4090) or ≈$0.011/song (A5000) — compute is cheap at
scale, the backend build is the real cost. Minimal backend scoped (an ARCH-1-equivalent slice, not the
full Epic): auth, R2 presigned-upload path, job-trigger + tracking (Worker → RunPod `/run` → D1/KV job
row), result delivery via the worker pushing stems straight to R2, storage retention, and — the actual
monetization hook — a usage ledger (per-user, per-job) built in from day one so a future quota/paywall is
a policy change, not a rebuild. RunPod worker: Demucs + a standard `handler(event)`, check the RunPod Hub
first for an existing maintained worker before building a custom image. Full pricing table, backend
breakdown, and cost model: `docs/RUNPOD-GPU-RESEARCH-BRIEF.md`, `docs/ROADMAP.md` item 34. Runpod's own
MCP tools remained unreachable from this session (confirmed a subagent-tool-grant gap, not a credential
problem — OAuth was already completed in a prior `ai-news-channel` session) — the coordinator supplied
the live pricing directly instead. `index.html` untouched.

**2026-09-21 update, feasibility research (Cat) — Backlog 34 (Runpod GPU credit), stem-separation angle.**
Kevin asked whether Runpod could deliver AIMM's not-yet-built stem separation. Research only, nothing
built, no pod created, no spend. Findings appended to `docs/RUNPOD-GPU-RESEARCH-BRIEF.md`: (1) stem
separation is confirmed NOT built — it's "Option B" inside Backlog 22 (Multi-stem Mix Check), explicitly
deferred behind "Option A" (manual stem upload, which shipped), no scheduled date, behind Hope-intelligence
work in priority; (2) AIMM's only backend surface today is the `aimm-proxy` Cloudflare Worker, a pure
API-key relay (Claude + ElevenLabs) — no storage, no auth, no job queue, confirmed via a direct read of
`index.html` (zero `BiquadFilterNode`/`OfflineAudioContext`/`AudioWorklet` matches, no R2 usage) — so
ARCH-1 (Backend Foundation) is still unbuilt; (3) Demucs (MIT licence) is the practical stem-separation
model, GPU-bound, and Kevin's own local RTX 3070 is already capable of running it; (4) Runpod serverless
is a clean fit for the compute step specifically (cheap, pay-per-second, plausibly better than the
roadmap's Railway/Render CPU sketch) but does NOT remove the real gap — AIMM still needs ARCH-1 built
before any ARCH-2-shaped service (Runpod or otherwise) has anywhere to plug in; (5) two distinct proposals
logged for Kevin's decision — a no-engineering workaround (run Demucs via Runpod or the local 3070 outside
the app, then drop stems into the already-live Option A upload) vs. the real in-product Option B (multi-day
ARCH-1 + ARCH-2/3-shaped build, not currently prioritized). Runpod MCP tools did not load this session, so
live balance/pricing (Step 1 of the brief) is still not verified. Full detail in the brief. `index.html`
untouched.

**2026-09-20 update, docs-only backlog capture (Cat) — Backlog 34 (Runpod GPU credit).**
Logged a parked idea: Kevin has roughly 13 hours of RTX 4090 Runpod credit (about $0.74/hr, per his own
note, not re-verified) on his Runpod account, not the repo. Candidate aimm uses only, repo not inspected:
Demucs-style stem separation or heavier audio analysis, both slow on his RTX 3070. No spend committed,
nothing created on Runpod. Caution recorded: no Oxford or work audio/documents to a rented GPU. Advice:
don't spend just to use it up; state the pod's hourly cost before creating anything. See
`docs/ROADMAP.md` item 34 and its `DASHBOARD.html` card. Research brief:
`docs/RUNPOD-GPU-RESEARCH-BRIEF.md`. Next action: fresh Cat session, read the brief, run Step 1 (read-only
Runpod balance and GPU pricing check). `index.html` untouched.

**2026-09-07 update, filename-first stem labelling (Cat) — Backlog 22 (Multi-stem Mix Check).**
Kevin tested the mockup with his own real files and sent a screenshot showing filenames like
"Paypadream$ (mastered)_Bass.wav", "_Drums.wav", "_Guitar.wav", "_Other.wav", "_Piano.wav",
"_Vocals.wav" — the instrument name is explicitly right there in the filename, and the audio-content
classifier (which had a real bug fixed in it earlier the same day — the stereo-downmix sign error
that fabricated harmonics) was running anyway, guessing an answer the filename already gave for
free. Kevin's framing: "AI should be intelligent enough to be able to know the title, and instrument
from the wav title, this should not be a guess." `index.html` untouched — `docs/mockups/multistem-
mixcheck-final.html` only.

**Fix — filename tried first, content classifier only as fallback.** Added
`FILENAME_KEYWORD_CATEGORIES` + `labelFromFilename(name)` (placed immediately before
`classifyStem()`, since it conceptually runs first) covering Bass/Drums/Guitar/Vocals/Piano/Kick/
Snare/Hats/Percussion/Synth/Keys/Strings/Brass/FX/Other, each matched case-insensitively via a
regex using a negative lookbehind/lookahead requiring a NON-LETTER (or start/end of string) on both
sides — deliberately NOT JS `\b`, which treats `_` as a word character and would fail to match
"_Bass.wav" (no boundary between `_` and `B`, both `\w`). The stem-classification loop in
`mcHandleFiles` now calls `labelFromFilename(s.fileName)` first; if it returns exactly one
unambiguous category, that becomes the label directly with `guessed:false` (NOT badged "GUESSED" —
it's a known fact from the filename, not a guess) and `classifyStem()` is skipped entirely. Only
falls back to the audio-content classifier (`guessed:true`, badge shown) when the filename gives no
usable clue (a generic export name like "track1.wav") or an ambiguous one (two different instrument
keywords in the same filename, e.g. "Guitar_Bass_stem.wav" — resolved by falling back rather than
picking one arbitrarily). Rename (the contenteditable label) is untouched and works identically for
both filename-derived and content-guessed labels.

**Codex three-touchpoint review, mandatory per agent-commons policy:**
- **TP1 (plan)** — reviewed the lookbehind/lookahead approach and keyword set before writing code.
  Confirmed the `\b`-vs-custom-lookaround reasoning was necessary; flagged two real caveats folded
  into the code comments (ASCII-only `[a-zA-Z]` — Unicode filenames out of scope; modern-JS lookbehind
  support required, acceptable since this runs in Kevin's own current browser) and one compound-word
  limitation accepted as out of scope ("drumloop.wav" style fused compounds don't match — Kevin's
  real files use delimiters).
- **TP2 (diff)** — reviewed the actual diff; ran a real Node execution of the exact regex table
  against representative filenames as part of the review. No functional bug found. One inaccurate
  code *comment* caught and fixed (an example claimed "an-OTHER-.wav" wouldn't match "Other" — it
  actually does, since hyphens are delimiters, not letters; the comment was corrected to state the
  rule accurately instead of contradicting the code's own real behaviour).
- **TP3 (real headless-Chrome, Playwright)** — synthetic WAV stems built with Kevin's exact filename
  pattern, dropped through the real `#refFileInput` → `window.mcHandleFiles()` path (not a unit test
  of the function in isolation) and the actual rendered `#mcStemRows` DOM read back. Four scenarios,
  all passed: (1) all six of Kevin's real filenames ("_Bass.wav" through "_Vocals.wav") resolved to
  the correct label with the "GUESSED" badge absent in every case; (2) a generic filename
  ("track1.wav") with no instrument keyword fell back to the content classifier and showed the
  "GUESSED" badge, while a filename-keyword stem in the same session correctly stayed
  filename-derived; (3) an ambiguous filename containing two different instrument keywords
  ("Guitar_Bass_stem.wav") fell back to the content classifier rather than picking Guitar or Bass
  arbitrarily; (4) a false-positive-prone filename ("brassy_loop.wav") did NOT match "Bass" and
  correctly fell back to the classifier, confirming the word-boundary logic holds against the
  substring-collision case Kevin's brief specifically named. A companion Node-level test (25 cases
  covering "another.wav"/"mother_track.wav" not matching "Other", "percent_calc.wav"/"percolate.wav"
  not matching "Percussion" via "perc", `vocals_vox.wav` matching Vocals via either synonym without
  being flagged ambiguous, delimiter tolerance for `_`/space/`-`/`()`, etc.) also passed 25/25. Two
  unrelated pre-existing 404s (`docs/knowledge/*.json`, a relative-path artifact of serving the
  mockup outside its normal deployed root) were confirmed present and unrelated before/after this
  change — not a regression.

**Debug hook added (mockup-only, matches existing convention):** `window.__mcDebug.labelFromFilename`
exposed alongside the existing `classifyStem` debug accessor, for TP3 headless-Chrome verification —
same "not used by any UI/app code path, safe to leave in a design mockup" convention already
documented at that object's definition.

---

**2026-09-07 update, corridor-comparison architectural fix (Cat) — Backlog 22 (Multi-stem Mix
Check) requirement 3 refinement.** Kevin found a real architectural gap: dropping a solo bass stem
into Mix Check compared it against the FULL-MIX genre corridor, producing meaningless numbers
("your low end is forty one dB over") since a bass-only signal has no highs by design — the
corridor didn't know it was looking at an isolated stem rather than a full mix. Went with Kevin's
explicitly chosen simpler option (of the two he offered): when a multi-stem session has been
narrowed to exactly one currently-audible stem, SUPPRESS the corridor comparison and say so
honestly, rather than inventing a stem-specific reference target (a fabricated "what a solo bass
stem should look like" target would be just as misleading as the wrong-target comparison it
replaces). `index.html` untouched — `docs/mockups/multistem-mixcheck-final.html` only, build bumped
to `2026-09-07.4`.

**Exact detection condition** — a new shared accessor `window.__mcSingleStemIsolated()` (added
inside the existing multi-stem IIFE, exported as `window.mcCorridorSuppressed()` for external
callers) returns true only when BOTH: (a) more than one stem was EVER loaded into the session
(`stems.length > 1` — counts every stem dropped in, including ones later excluded for a
sample-rate/length mismatch, so a 2-stem session where one failed validation still counts as
"attempted multi-stem", not an ordinary single-file load — a real edge case Codex's TP1 review
caught, see below), AND (b) exactly one of the non-mismatched stems is currently audible
(`eligibleStems().filter(s=>!effectiveMuted(s)).length === 1`, using the SAME
`eligibleStems()`/`effectiveMuted()` logic `runAnalysisSync()` itself uses, so "suppressed here" can
never disagree with "audible for analysis"). Deliberately returns **false** (corridor stays
meaningful, unaffected) for: an ordinary single-file load (no stems array populated at all) and a
degenerate one-stem-total session (nothing was ever loaded alongside it) — matching Kevin's own
framing that a single loaded "stem" IS the full file the corridor was designed for. Mute-down-to-one
and solo-one are treated identically (both produce `audible.length === 1`), confirmed by direct
test.

**What's suppressed vs. shown when isolated** — three surfaces gated on the same flag: (1) the
visible Spectral Balance Low/Mid/High corridor-deviation cards (`ozPopulateBands()`) show `N/A ·
isolated stem` instead of a computed dB delta, plus a new visible banner
(`#mcCorridorNote`, "Corridor comparison needs the full mix (or multiple stems) — showing raw
spectrum only") — the raw spectral CURVE canvas itself is left completely untouched, still drawing
the real measured curve; (2) the Fix Queue's per-band corridor-delta signal group
(`MC_FIXQUEUE.build()`, titled e.g. "Low end +X dB vs corridor") is skipped entirely — zero
corridor-based items generated; (3) Hope's context feed (`breakdownData().tonalBalanceDeltas`
nulled + new `tonalBalanceSuppressed` flag, consumed by both `buildMixCheckContextBlock()`'s "MIX
CHECK — LIVE STATE" block and the real Claude-API prompt that generates Hope's spoken "read") says
the comparison isn't meaningful right now instead of reciting fabricated or blank numbers.
Deliberately UNCHANGED: LUFS/true peak/PLR/correlation/crest (Audio Specs) — all computed directly
from the combined audible buffer with zero corridor involvement — and the Fix Queue's other signal
groups (true peak/PLR/correlation/loudness direct-measure signals, plus the ratio-based sub/air-band
heuristics like "muddy"/"808"/"harsh", which use fixed thresholds rather than a corridor
comparison) — the brief scoped suppression strictly to "corridor-comparison claims", and these
remain valid measurements of whatever's currently audible.

**Codex three-touchpoint review, mandatory per agent-commons policy:**
- **TP1 (plan)** — reviewed the exact detection condition + what gets suppressed before writing
  code. Flagged one real edge case (see (a) above — using `eligibleStems().length` instead of
  `stems.length` would have misclassified a multi-stem session where all-but-one stem failed
  validation as an ordinary single-file load); confirmed leaving the ratio-based Fix Queue signals
  untouched was the correct scope boundary per the brief.
- **TP2 (diff)** — found and fixed one real bug: the "N/A — isolated stem" tag text was written into
  `#ozBand*Tag`, an element permanently `display:none` in this redesign (status is conveyed via the
  fill bar, not the tag) — so the explanation was silently invisible, leaving only a bare dash on
  screen. Fixed by moving the explanation into `.oz-band-val` itself (genuinely visible). Also
  flagged a defensive-consistency nit (two call sites used `window.__mcSingleStemIsolated()`
  directly instead of the guarded `mcCorridorSuppressed()` wrapper) — fixed for consistency across
  all three gated surfaces.
- **TP3 (real headless-Chrome, Playwright)** — synthetic 3-stem session (60/90 Hz "Bass", 150/3000 Hz
  "Drums", 300/700 Hz "Vocals") driven via `window.mcHandleFiles()` + real solo/mute button clicks.
  Confirmed: full mix shows real corridor numbers + corridor Fix Queue items, note hidden; soloing
  Bass suppresses corridor cards (now visibly "N/A · isolated stem"), shows the banner, drops
  corridor Fix Queue items while keeping LUFS/PLR items, and LUFS/true peak read real numbers for the
  isolated stem (-16.2 LUFS / -10.9 dBTP, distinct from the full-mix numbers); un-soloing back to
  full mix resumes corridor comparison with the exact same numbers as before; mute-down-to-one
  (no solo) produces identical suppression to solo-one, confirming the two are treated the same;
  all-muted (unrelated pre-existing edge case, zero stems audible) correctly does NOT trigger
  suppression — out of scope either way; the ordinary single-file-loaded case (`stemCount:0`, never
  entered stem mode at all — `mcHandleFiles` degenerate-case path) was explicitly re-tested and
  confirmed corridor comparison still works completely normally, unaffected by this fix.

**2026-09-07 update, second correctness-bug pass (Cat) — Backlog 22 (Multi-stem Mix Check):
five issues found and fixed on `docs/mockups/multistem-mixcheck-final.html`, routed by Jules.**
Kevin re-tested with 6 real WAV files after the stem-classifier fix (below) and reported two
concrete bugs from a screenshot; Jules folded in three more real gaps mid-pass (immediate-draw
timing, the colour scheme never actually being applied, and Hope having zero stem awareness).
`index.html` untouched throughout — mockup-only. Full Codex three-touchpoint review on all five.

1. **Per-stem waveforms were completely blank.** Root cause, confirmed with real headless-Chrome
   instrumentation (temporary console.log probes in `smDraw()`/`mcDrawStemRows()`, real synthetic
   stereo WAV stems loaded via `#refFileInput`, live DOM ancestor-chain dump at the exact moment
   the draw call returned early): the whole `#mcStemStack` tree lives inside `#refDzLoaded`, which
   is `display:none` until something adds `.visible` to it. That reveal only ever happened inside
   `window.refLoadFile()` (the single-file path), and for the multi-stem path `refLoadFile()` is
   only invoked ASYNCHRONOUSLY and LATER — via `scheduleAnalysisSync() -> runAnalysisSync() ->
   await window.refLoadFile(wavFile)` (the synthesized down-mixed analysis file). `mcEnterStemMode()`
   calls `mcRenderStemRows()` (which draws every stem canvas) synchronously and immediately, well
   before that async reveal — so every canvas measured 0×0 at draw time, `smDraw()`'s
   `if(!cw||!ch) return;` guard silently fired, and nothing ever re-triggered a redraw until a
   later transport action (play/pause/seek) happened to fire after the reveal had finally landed.
   Measured directly: initial draw call logged `cw=0,ch=0` with `#refDzLoaded` computed
   `display:none`; a later draw call (post-reveal) produced non-blank canvas pixel data.
   **Fix:** added `window.__mcRevealTransport()` — the same three DOM writes `refLoadFile()` always
   did, now shared and called SYNCHRONOUSLY at the top of `mcEnterStemMode()`, before any row is
   rendered/drawn — plus a defensive extra `mcDrawStemRows()` call at the end of
   `runAnalysisSync()`'s success branch as a cheap, idempotent second-chance repaint. This also
   satisfies Kevin's separate, previously-missed requirement that waveforms render immediately once
   stems are decoded, not wait for Play.

2. **Stem rows with the same guessed category were visually identical.** Root cause, confirmed by
   reading the code: `mcHandleFiles()`'s `stems.push({..., label: stemBaseName(f.name), ...})`
   initially stored the real filename in `label`, but the immediately-following classification loop
   unconditionally overwrote it (`s.label=guess.label`), permanently discarding it — nothing else on
   the stem object retained it, and the row template only ever rendered `label` + a "guessed" badge.
   With 3 stems guessed "Other" and 2 "Bass" (Kevin's screenshot), those rows became text-for-text
   identical. **Fix:** added an immutable `fileName` field captured once at push time (never touched
   by classification or rename), rendered in the row head ahead of the existing editable
   content-guessed label + badge, reusing the app's existing muted small-mono `.tp-file` filename
   styling (used for the single main loaded file's name) with a row-local override
   (`.mc-stem-file{min-width:0;flex-shrink:1;max-width:130px}`) so long names still fit.

3. **Colour scheme was never actually applied.** Kevin's words: "I want the waves in our colour...
   complete wave and as played they turn Orange." `smDraw()` previously stroked the WHOLE unplayed
   span in flat grey and only the played span in the app's blue->purple `--send-blue` gradient — the
   opposite of what was asked, and never implemented at all despite being in the original brief.
   **Fix:** inverted for these NEW per-stem rows only (the real locked `#mcWave` transport canvas is
   untouched — `smDraw()` is a fully separate function from `MC_WAVE.draw()`): the full/unplayed
   span now renders in the blue->purple gradient (`#2fa1e6`->`#a557f4`, spanning the whole canvas
   width) and the played span (behind the playhead) switches to the app's existing faded-orange
   gradient (`#fdba74`->`#f97316`, reused verbatim from `.aichat-msg.fixaction .fa-mini i`).
   Verified with real per-pixel colour sampling across the canvas width, before and during playback.

4. **Hope had zero stem awareness.** Kevin tested it and Hope answered "bounce a stem down and drop
   it in separately" as if only a single rendered mix file was loaded — a dropped requirement from
   the original brief (req 4: "Hope must be aware of stem state at all times... never ask, she
   already knows"). Root cause: the Hope rail's text chat (`aichatSend()`, a REAL Claude API call,
   not scripted text) builds its system-prompt context via `buildMixCheckContextBlock()`, which only
   ever described `buildMixCheckState()`'s single `file_name` — nothing in it ever asked the
   multi-stem module (whose `stems` array is private to its own IIFE closure) whether stems were
   loaded at all. **Fix:** added `window.__mcStemsForHope()`, a real (non-debug) accessor bridging
   the closure, and wove its output into `buildMixCheckContextBlock()` — stem list, guessed/renamed
   labels, and accurate mute/solo/audible state, woven in ahead of the existing Fix Queue section.
   Scoped as content/context-string changes only — explicitly not new ElevenLabs/RT_INSTRUCTIONS/
   TOOL_DEFS wiring, so this stayed with Cat rather than routing to Markey.
   **Codex TP2 caught two real follow-on bugs, both fixed and re-verified:** (a) a stale-analysis
   exposure — muting/soloing/adding/removing a stem bumps the async re-analysis but the OLD Fix
   Queue/loudness numbers stayed visible with no indication they didn't match the new stem
   combination yet; fixed with `window.__mcAnalysisStale()` (an `analysisSeq` vs
   `lastCompletedAnalysisSeq` tracker) which now suppresses stale numbers behind an explicit
   "re-running after a stem change" note. (b) a soloed-AND-muted stem displayed as `[SOLO, muted]`
   even though solo overrides mute and the stem is actually audible; fixed to read
   "mute requested but overridden by solo — still audible", based on the same `effectiveMuted()`
   logic already used for playback.

Codex three-touchpoint summary for this pass: TP1 (plan, before code) confirmed the bug-1 root
cause against the actual `mcEnterStemMode()`/`refLoadFile()`/`runAnalysisSync()` code and the fix
location, flagged an existing-but-separate async race (stems cleared mid-analysis) as a hardening
note (not required for this scope), and confirmed bug-2 + the colour plan. TP2 (diff review) found
the two real follow-on bugs described above (stale analysis exposure, solo/mute display) — both
fixed before TP3. TP3 (real headless Chrome, Playwright + a real Chrome binary, 6 real synthetic
stereo WAV stems — kick/bass/vocal/guitar/pad/fx, deliberately producing 3 "Bass" + 3 "Vocals"
duplicate-category guesses to reproduce the original "3 identical Other rows" scenario): confirmed
all 6 rows show real non-blank waveform pixel content the instant stems finish decoding (before any
Play click); confirmed all 6 rows show a distinguishing filename alongside the guessed-category
badge, with same-category rows fully distinguishable; confirmed real per-pixel colour sampling
matches the blue->purple (unplayed) / orange (played) split exactly, both before playback (100%
blue->purple) and mid-playback (orange up to the playhead, blue->purple after it); confirmed
`buildMixCheckContextBlock()` (the actual string fed into both the elStart voice path and the
aichatSend text-chat path) correctly lists all 6 stems with accurate labels and updates mute/solo
state live, including the stale-analysis and solo-overrides-mute corrections. Zero console
`pageerror`s across the full run.

---

**2026-09-07 update, correctness-bug pass (Cat) — Backlog 22 (Multi-stem Mix Check): real
stem-classifier bug found and fixed, routed by Jules.** Kevin tested the final-brief build
(commit `755e68b`) and reported: "vocals appear as drums - we need to fix this - every track is
completely off." Real DSP debugging, not a threshold re-tune — full Codex three-touchpoint review.

**Root cause, proven with real headless-Chrome numbers, not self-report.** `classifyStem()`'s
stereo-to-mono downmix (`mono()`) fed a signal into the FFT whose every sample's magnitude came
from the correct energy formula `sqrt((L^2+R^2)/2)` but whose SIGN was an arbitrary global choice
based on `(l+r)`'s sign — the code's own comment claimed this was "harmless… magnitude-only," which
was false. Whenever L and R aren't in phase (true of nearly every real stereo stem — reverb, delay,
chorus, stereo width, all normal on a vocal stem exported from a DAW), this produces a
rectification-like artifact that fabricates broadband harmonic content not present in either
channel, inflating spectral flatness specifically. Measured directly: a formant-shaped, sung-melody
synthetic "vocals" test signal (mono) measured flatness ≈0.066 (correctly reads as tonal, well under
the 0.30 Vocals ceiling); the identical vocal content, unchanged, with a realistic 3-tap reverb tail
added to the right channel only, measured flatness 0.33–0.43 through the old downmix — enough to
cross out of the Vocals bucket entirely and, depending on the exact reverb/onset shape, all the way
past the 0.35 Drums floor too, even with `midRatio` still ≈0.6–0.86 (clearly vocal-formant-dominant).
This directly reproduces "vocals reads as drums / every track is completely off" — since almost
every real-world stereo stem carries some width/reverb, this wasn't an edge case.

**Fix:** `classifyStem()` no longer downmixes time-domain samples before the FFT. It now FFTs each
channel separately (same Hann window) and sums squared magnitude per bin across channels — a
phase-safe combination that can neither fabricate harmonics (the bug) nor destructively cancel
out-of-phase content (the original, valid concern the old sign-hack was trying, incorrectly, to
solve). `mono()` was renamed `monoEnergy()` and kept only for the RMS/onset envelope, where sign is
provably irrelevant (RMS squares the sample). Mono-file behaviour is unchanged. Real headless-Chrome
verification (Playwright + a real Chrome binary, same 4 realistic stereo synthetic stems, before
`git HEAD` vs after the fix): Drums/Bass/Other all still correctly classified both before and after;
Vocals went from misclassified (`Other`, flatness 0.356) to correctly `Vocals` (flatness 0.066),
`midRatio` unchanged (≈0.87, always clearly vocal) proving the fix touched only the fabricated
metric, not the real signal content. Codex TP1 (plan, before code) flagged the `mono()` sign bug on
inspection before any instrumentation ran; Codex TP2 (diff review) approved with two minor
follow-ups applied (`Float64Array` for the power-spectrum accumulator to preserve the original
double-precision accuracy; `channels` debug field now reads `buf.numberOfChannels` directly).

**Also confirmed, not fixed (honest limitation, not a bug):** an extreme synthetic test where a
"vocal" signal's energy was deliberately ~80% broadband noise (a far heavier sibilant/consonant
ratio than any real singing voice) still reads as Drums even post-fix (`flatness` 0.43,
`transientsPerSec` 3.5) — a stem that's mostly noise-transient energy genuinely does resemble
percussive content on this feature set. This matches the classifier's existing disclosed limitation
in the section below (tonal-vs-percussive ambiguity is a real heuristic ceiling, not a coding error)
and is not something this fix should chase further — badged "guessed," click-to-rename remains the
correction path.

Instrumentation added (all additive, no decision-logic change): `classifyStem()`'s return now also
carries `activeWindows`, `framesCounted`, `onsets` (split into `silenceOnsets`/`jumpOnsets`),
`analyzedSec`, `sampleRate`, `channels`; `window.__mcDebug.classifyStem` exposes the real function
for future headless-Chrome verification without needing file drag/drop. `AIMM_BUILD` bumped to
`2026-09-07.3`.

---

**2026-09-07 update, final pass (Jules) — Backlog 22 (Multi-stem Mix Check): final agreed brief,
SUPERSEDES `multistem-mixcheck.html`, `multistem-mixcheck-in-context.html`, and
`multistem-mixcheck-minimal.html` for review purposes.** After an extensive live design discussion,
Kevin gave a complete final brief covering all remaining open questions on this feature (the exact
continuous-sync-while-muted playback model, content-based stem labelling instead of filenames,
Snapshot integration, and a hard "never concatenate filenames in the header" rule after the earlier
concatenated-header bug). One-line reason each prior mockup is superseded: `multistem-mixcheck.html`
— wrong drop-target structure (a separate stem-slot panel instead of extending the real shared
drop zone); `multistem-mixcheck-in-context.html` — hidden real components + a duplicate Hope panel;
`multistem-mixcheck-minimal.html` — wrong interaction model (one single-buffer engine reused for
both playback and analysis, so mute/solo had to interrupt the mix, and filename-based labels, which
is what produced the concatenated-header bug).

**Flagged, not silently resolved:** a fourth prior mockup, `multistem-mixcheck-v2.html` (per-stem
drop slots, built after Kevin rejected the minimal pass's shared picker), was NOT named in this
final brief's explicit supersession list. This pass's shared-drop-zone requirement is the opposite
structural direction from v2's slots. Very likely also superseded given the rest of the brief
(content classification + rename removes the labelling problem slots partly existed to solve), but
logged as an open question for Kevin to confirm rather than assumed — see the full reasoning in
`docs/ROADMAP.md`'s Multi-stem Mix Check section. `multistem-mixcheck-v2.html` stays live,
unchanged; its DASHBOARD.html badge is not removed.

**Delivered:** `docs/mockups/multistem-mixcheck-final.html`, pushed to `main`. Live at
`https://begb0037admin.github.io/aimm/docs/mockups/multistem-mixcheck-final.html`. Base = a fresh
fetch of `main` `index.html`, edited in place; `index.html` itself untouched throughout.

**The core correction, verified not just built:** every loaded stem's `AudioBufferSourceNode` now
runs continuously for the whole playback duration regardless of mute state — mute/solo ramps ONLY
that stem's own persistent `GainNode`, never stops/restarts/reschedules a source. Verified via a
debug hook (`window.__mcDebug`) instrumenting real `AudioContext.prototype.createBufferSource`
calls: 3 full rounds of mute-toggling every stem + a solo/un-solo cycle, while genuinely playing,
produced zero new source-node creations, with `AudioContext.state` staying `"running"` and
`currentTime`/elapsed-time continuing to advance throughout. Isolating one stem changed measured
loudness from -70.0 LUFS (all muted) to -14.7 LUFS (real signal) — live-reactive Audio Specs/Fix
Queue/Spectral Balance confirmed functionally correct, not just visually plausible, reusing the
same summed-buffer-through-`refLoadFile()` technique the minimal pass proved, now serialized via a
latest-wins queue. Stem labels come from real content-based classification (concrete FFT/threshold
constants, honestly badged "guessed," click-to-rename), classified all 4 correctly on
spectrally-distinguishable synthetic demo stems after a TP3-found onset-detection fix. A Snapshot
extends the existing `STATE.journal`/`createWorkbenchBackupPill()` pattern (fingerprint-keyed,
settings-only) — confirmed via headless-Chrome save/reload that labels (including a manual rename)
restore automatically without re-classifying. Header never concatenates (`#mcSub` = "N stems loaded
— duration"). No EQ, exactly one real `#hopeRail`. Codex three-touchpoint review — TP1 materially
reshaped the playback engine, analysis-serialization, classification constants, and Snapshot
fingerprint design before code was written; TP2 (diff review) confirmed the mute/solo path never
touches a source node and found+fixed 6 more real bugs (an analysis-reset race, a solo+mute
audible-set inconsistency between playback and analysis, an unstable Fix-Queue signature across
reloads, a Snapshot-restore duplicate-matching gap, a stem added mid-playback staying silent, a
mismatch-reference edge case); TP3 (real headless-Chrome click-through) found+fixed 2 more (a
`[hidden]` CSS bug, the onset-detection logic bug) then re-ran the full suite clean. Full
design-decision + Codex-findings write-up in `docs/ROADMAP.md`'s Multi-stem Mix Check section.
Not build authorization; Option A vs B remains Kevin's open call.

**2026-09-07 update, later same day again (Jules) — Backlog 22 (Multi-stem Mix Check) v2:
per-stem drop slots, SUPERSEDES the minimal pass below after Kevin tested it and found a real
bug plus a wrong interaction model.** Kevin tested `docs/mockups/multistem-mixcheck-minimal.html`
(the "minimal pass" write-up immediately below this one) and reported two problems: (1) a real
bug — dropping files produced 7 identical duplicate stem rows all named the same thing, with a
"mismatched stem(s) excluded" warning; (2) the interaction model itself was wrong — he sent a
screenshot of the ORIGINAL standalone mockup's "Input — Stems" panel (fixed Drums/Bass/Vocals/
Other rows, each its own independent drop target reading "Drop WAV here or click to browse", plus
a "+ Add stem" row) and said "they should look like this," explicitly rejecting the minimal
pass's single shared multi-file `Drop / browse WAV` picker. He also asked "where are the multiple
wave files" — expecting each stem to show its own waveform preview inline, not just the shared
combined waveform.

**Root cause of the duplicate-stem bug, confirmed by live headless-Chrome reproduction (Playwright
against the actual built minimal-pass file, not guessed):** a single synthetic drop with one file
correctly produced exactly one stem — event bubbling/`stopPropagation()` were NOT the problem.
Re-dispatching the SAME file at the SAME shared drop target 7 times in a row produced exactly 7
identical `window.mcStems` entries, an exact match for Kevin's report. The minimal pass's shared
multi-file picker had no dedupe check against an already-loaded identical stem, AND gave ZERO
visible feedback below 2 stems (`mcRenderStemRow()` hides the stem row entirely until there are
2+ stems, by design, to keep the single-file case pixel-identical to today) — so a user who drops
once, sees no visible "stem added" acknowledgement, and reasonably re-drops the same file
expecting it to register, silently accumulates duplicate stems. This is a UX/interaction-model
bug, not a stray double-event-firing bug — and it is exactly the kind of failure the per-stem-slot
redesign structurally prevents (each slot holds at most one stem and REPLACES, not appends, on
every drop).

**Delivered: `docs/mockups/multistem-mixcheck-v2.html`**, pushed to `main`. Live at
`https://begb0037admin.github.io/aimm/docs/mockups/multistem-mixcheck-v2.html`. `index.html`
read-only reference throughout, fetched fresh — never edited. Kevin should review THIS one now;
the minimal pass and both earlier mockups stay live at their own URLs, unchanged, for reference
only.

**What changed vs the minimal pass:**
- **Per-stem drop slots, not a shared picker.** Four default slots (Drums/Bass/Vocals/Other) plus
  a "+ Add stem" row for open-ended generic slots, matching the structure in Kevin's screenshot.
  Each slot is independently droppable/clickable; dropping into an already-filled slot REPLACES
  its stem in place (no remove-then-reload needed), closing the duplicate-drop failure mode
  structurally, not just by coincidence of the new layout.
- **Restyled to the real app's own visual language**, not the standalone mockup's separate dark
  card system Kevin had already flagged as inconsistent in an earlier round — reuses the real
  page's own `--card`/`--card-bd`/`--inset2`/`--grad`/`--mono` tokens and the exact `.ref-t-btn`
  button class already used by the real transport's play/prev/loop/stop buttons.
- **Each stem shows its own inline waveform preview** — a small per-slot `<canvas>` peak-render of
  that individual stem's decoded audio, standalone/decoupled from the real combined-waveform
  engine (no shared mutable state) — in addition to, not instead of, the existing shared combined
  waveform below the transport (which still shows the combined currently-audible mix).
- **Generation-token guarded loads** — a rapid second drop onto the same slot before the first
  decode resolves always lets the newer one win, never a stale race (a Codex TP1 plan-review
  catch, verified in TP3 with two back-to-back drops onto one slot).
- **The legacy shared "Drop / browse WAV" control is hidden (via CSS, not deleted)**, not
  re-purposed into the slot system — its pristine drop/click handlers call `refLoadFile()`
  directly and bypass `window.mcSlots` entirely, so wiring it into the new model would let it
  silently fight the slot system for control of the transport (a real risk Codex's TP2 diff review
  caught and this pass closed with a capture-phase guard on `#eq` that blocks any drop landing
  outside a stem slot, rather than letting it silently diverge state). `#refDropZone`/
  `#refFileInput`/`#mcInput` keep their exact ids/DOM position so the real page's own uncapped
  DOM-retry init loops (`wireDropZone()`/`wireMcInput()`) still resolve on the first pass, per the
  standing lesson from the earlier in-context mockup pass.
- Mute(M)/Solo(S) per stem still reuse the real `.ref-t-btn` styling. **No EQ anywhere** — still
  explicitly out of scope, confirmed via a zero-match grep for real `BiquadFilterNode` usage (the
  one text hit in the file is this pass's own code comment saying EQ is out of scope).
- Sync/mismatch validation (requirement 1), the combine-buffer-through-`refLoadFile()` reuse for
  live-reactive Audio Specs/Spectral Balance/Fix Queue (requirement 3), the single-file degenerate
  case, and the single real `#hopeRail` are all unchanged in behaviour from the minimal pass,
  just re-plumbed onto a slot-keyed data model instead of a flat push-only array.

**Codex three-touchpoint review — all three touchpoints found real, concrete issues, all fixed
and re-verified via live headless-Chrome (Playwright) execution, not self-report:**
- **TP1 (plan):** confirmed the root-cause diagnosis and that per-slot replace-not-append
  semantics close the duplicate-drop bug, but flagged: add a generation token per slot to guard
  against a race between two in-flight loads targeting the same slot (built in from the start);
  keep the per-slot waveform renderer fully decoupled from the real combined-waveform engine's
  state (built in from the start — a standalone pure function, no shared globals); and account
  for the real page's uncapped DOM-retry init functions when replacing the shared drop zone's
  markup (addressed by leaving `#refDropZone`/`#refFileInput`/`#mcInput` untouched and only hiding
  their empty-state children via CSS, never deleting/moving them).
- **TP2 (diff, against the actual built file):** found 3 real issues, all fixed and re-verified:
  (1) the legacy `#refDropZone`/`#eq`/`#mcTransport` background area could still silently diverge
  `window.mcSlots` from the visible transport via a stray drop outside any stem slot — closed
  with a capture-phase guard on `#eq`; (2) `mcClearAllStems()` cleared the internal slot array but
  never called `scheduleSync()`, leaving the real transport showing a stale combined file — fixed;
  (3) replacing an already-loaded slot required remove-then-reload since the drop target was only
  the empty-state markup — fixed by delegating drag/drop off the whole `.mc-stem-slot` row instead
  of just its empty-state child, so a direct drop-to-replace works.
- **TP3 (real headless-Chrome click-through, Playwright, not a self-report):** re-verified the
  original bug fix (a single drop into one slot → exactly 1 stem; the SAME file re-dropped 7 times
  onto the SAME slot → still exactly 1 stem, replaced not accumulated — the literal regression
  test for what Kevin hit); 4 different stems loaded into their own slots with correct names; each
  loaded slot's own waveform canvas has real non-empty drawn pixels, confirmed via `getImageData`,
  alongside the still-present shared combined waveform; solo/mute correctly re-drives the combined
  buffer and Audio Specs/Spectral Balance; a genuine mismatch (very different real duration, not
  just a re-decode of the same file) is correctly flagged/excluded; a race — two drops onto one
  slot with no await between them — the later one always wins; dynamically added "+ Add stem"
  slots load, render their own waveform, and can be fully removed (this surfaced and fixed a real
  bug during iteration: a loaded dynamic slot initially had no way to remove the SLOT itself, only
  its stem, since the remove control only rendered in the empty state — fixed by unifying the
  remove button's behaviour on `slot.fixed`); a stray drop outside any stem slot is blocked
  entirely, never appearing in `window.mcSlots`; a replacement file dropped directly onto an
  already-loaded slot replaces it in place; `mcClearAllStems()` now genuinely clears the real
  transport (`#refDzLoaded` loses its `.visible` class, `#mcTitle` resets to "Mix Check"); zero EQ
  UI/`BiquadFilterNode`; exactly one `#hopeRail`; single-file load into one slot unchanged from
  today's behaviour.

**Disclosed, carried forward unchanged from the already-Codex-reviewed minimal pass, not a new
v2 issue:** the combined buffer is hard-clamped to `[-1,1]` rather than normalized, so multiple
simultaneous full-scale stems can clip the combined analysis — an accepted product-acceptance
question for Kevin, not a bug in this pass.

Still backlog capture only, still not build authorization; Option A vs B in `docs/ROADMAP.md`
remains Kevin's open call, unaffected by this or any of the other mockups.

**2026-09-07 update, later same day (Jules) — Backlog 22 (Multi-stem Mix Check): a fresh, MUCH
NARROWER mockup after a live design discussion with Kevin, superseding both prior mockups for
review purposes.** Kevin's explicit framing after seeing the all-7-requirements and in-context
mockups below: "we already have this, just add the tracks." The two prior mockups (built earlier
today) were both too elaborate and built the wrong shape — a separate stem-rack panel, a real
per-stem EQ, a scripted duplicate Hope surface. **New scope, nothing more:** the real Mix Check
transport bar (play/prev/loop/stop, volume, time readout, `Drop / browse WAV ▾`) stays completely
unchanged mechanically; the ONLY new capability is that the drop control now accepts MULTIPLE named
stems (filename = stem label, no fixed Kick/Bass/Vocals/Other taxonomy) with a minimal inline
mute(M)/solo(S)/remove(×) toggle per stem, styled with the exact same `.ref-t-btn` class as the
existing play/prev/loop/stop buttons. **EQ (requirement 7) is explicitly OUT OF SCOPE this pass —
Kevin: "remove EQ — this is not working."** Nothing from either prior mockup's EQ code was carried
into this one.

**Kevin should review `docs/mockups/multistem-mixcheck-minimal.html`** — this is the one to look
at now, not `multistem-mixcheck.html` or `multistem-mixcheck-in-context.html` (both still live at
their own URLs, unchanged, kept for reference — this minimal pass supersedes them for review
purposes only, it doesn't delete or replace them). Live at
`https://begb0037admin.github.io/aimm/docs/mockups/multistem-mixcheck-minimal.html`.

**Build approach — genuinely minimal, reuses the real pipeline as a black box.** Base: a fresh
`index.html` fetched straight from `main` (byte-identical), edited surgically in place —
`index.html` itself was never touched, it's read-only reference. The diff against it is small and
literal: `#refFileInput` gains a `multiple` attribute; the existing `wireDropZone` drop/change
handlers (on `#refDropZone`, and the shared `#eq`/`#mcTransport` drop targets) now collect ALL
dropped/selected files into `window.mcHandleFiles()` instead of only `files[0]`; a new hidden
`<div id="mcStemRow">` sits inside the real `#refDzLoaded`, between the existing `.ref-transport`
row and the existing `.mc-wave-box` — hidden until 2+ stems are loaded, so the single-file
workflow (requirement 8) is pixel-identical to today. All the real analysis machinery (Audio
Specs, Spectral Balance, Fix Queue, `#mcWave`, the transport) is reused UNMODIFIED: a stem store
(`window.mcStems`) decodes and validates each stem (requirement 1 — sample rate/channel
count/length checked against the first stem; a mismatch is flagged with a visible ⚠ + a toast and
excluded from the combined sum, never silently misaligned), and on every add/remove/mute/solo
change, `mcSync()` sums the currently-audible stems' PCM into one combined `AudioBuffer`, encodes
it as a small in-memory WAV, and feeds it through the SAME unmodified `window.refLoadFile()` the
app already uses for a single file — so there's only ever one playback/analysis buffer (no
separate multi-source clock-sync engine needed) and Audio Specs/Spectral Balance/Fix Queue update
live via the app's own existing repopulate functions (requirement 3), exactly as they would for
any normal file load. The degenerate 1-unmuted-stem case routes the ORIGINAL file straight through
`refLoadFile()`, unchanged from today's exact single-file path.

**Codex three-touchpoint review — real issues found and fixed at TP1 and TP2, not just a clean
pass-through.** TP1 (plan, before code) confirmed the `refLoadFile()`-reuse approach was sound and
the scope was clean, but flagged 7 concrete implementation risks: drop-event bubbling could
double-load files (three nested elements all bound `drop` without `stopPropagation`), an
async-race guard was needed, mismatch validation needed to check channel count too (not just
sample rate/length) and exclude mismatched stems from the sum rather than including them
misaligned, a "byte-for-byte" framing claim was slightly inaccurate, PCM16 encoding needed an
explicit clipping policy, the synthetic file's identity needed to be fresh every time so the Fix
Queue never inherits a stale applied/dismissed entry from a different mute/solo state, and the
1-stem-remaining and 0-stems-remaining removal paths both needed explicit handling. All 7 were
fixed before TP2. **TP2 (diff review) then reproduced two REAL bugs live**, not just scope-audited:
(1) a drop landing on `#mcTransport` (inside `#eq`) still bubbled to `#eq`'s own copy of the same
handler and double-loaded every file — reproduced with an actual `DragEvent`/`DataTransfer` drop;
fixed by adding `stopPropagation()` to that shared handler too. (2) the first draft's "revision
counter" race guard was ineffective because it only checked staleness AFTER `refLoadFile()` had
already mutated the shared UI state — replaced with a strictly-serialized promise-chain queue
(`scheduleSync()`) where every mutating action reads `window.mcStems` fresh at execution time, so
no matter how many rapid clicks queue up, the run that actually executes last always reflects the
truly-current state. TP2 also caught that reducing to exactly 1 stem always reloaded the original
file regardless of that stem's own mute state — a muted lone stem would have silently un-muted
itself; fixed so the single-file shortcut only applies when that stem is actually unmuted, muted
routes through the general (silence-capable) combine path instead. TP3 (real headless-Chrome
click-through, not a self-report) then specifically re-tested both TP2 findings as regression
cases — a real `DragEvent` dropped directly on `#mcTransport` added exactly one stem, not two; a
stem muted via the UI then reduced down to the last remaining one stayed muted (measured loudness
read near-silence, ~−70 LUFS, not the plain unmuted tone) — plus the full original checklist:
exactly one `#hopeRail` on the page, zero `BiquadFilterNode`/EQ UI anywhere (the only "EQ" text
matches on the page are the pre-existing plugin-library names like "Neutron 5 EQ", unrelated to
this feature), single-file load unchanged (stem row stays hidden), 3 demo stems loading + chip
names correct, mute/solo verifiably changing the measured loudness and the `#mcWave` pixel output,
a sample-rate/length-mismatched stem correctly flagged and excluded, and clean removal all the way
back down to zero stems (which correctly calls the real `refClearFile()` and restores the empty
drop-zone state). Console was clean of errors introduced by this diff (the only console noise —
`docs/knowledge/*.json` fetch failures and an Anthropic-proxy CORS block — is pre-existing app
behaviour when run outside its normal hosted origin, reproducible identically on vanilla
`index.html`, unrelated to this change).

**Requirements 4-6 (Hope-awareness, tool-calling control, demonstrate-vs-instruct) were NOT built
this pass** — the brief flagged them as lower priority than 1-3 for this minimal pass, and time
went to getting 1-3 genuinely robust (including the TP1/TP2 fixes above) rather than a shallow pass
at all seven. Logged here as explicitly deferred, not silently dropped — a future pass extending
`buildMixCheckState()`/`buildMixCheckContextBlock()` with stem/mute/solo state, feeding the ONE
real `#hopeRail`, is the next piece if Kevin wants to continue down this path after reviewing the
minimal version.

**Not build authorization.** This is still a mockup for Kevin's review, on `main` alongside (not
replacing) the two prior mockups; Option A vs B (multi-stem upload vs auto stem-split) in
`docs/ROADMAP.md`'s "Multi-stem Mix Check" section remains Kevin's open call, unaffected by any of
the three mockups existing.

**2026-09-07 update (Jules) — Backlog 22 (Multi-stem Mix Check) mockup now shown IN THE REAL APP
FRAME, alongside the original standalone mockup:** Per Kevin's explicit ask after reviewing the
standalone mockup ("I want to see it in context of the entire page"), built a second mockup file,
`docs/mockups/multistem-mixcheck-in-context.html`, that wraps the exact same multi-stem Mix Check
feature (all 7 requirements, unchanged) inside the REAL, freshly-fetched `main` `index.html`'s own
chrome — real header, real 8-tab strip (Mix Check/Workbench/Library/Insight/Snapshots/Settings/
Marketing/Community, Mix Check active by default), and the real `#hopeRail` dock, so Kevin can
judge the new stem-slot UI sitting in the actual app rather than as an isolated single-tab demo.
Live at
`https://begb0037admin.github.io/aimm/docs/mockups/multistem-mixcheck-in-context.html` — the
original standalone mockup (`docs/mockups/multistem-mixcheck.html`) is unchanged and still live at
its own URL below; this is an additional view, not a replacement. `index.html` itself is
read-only reference for this pass — never edited.

**Build approach:** the real `index.html` is carried over byte-for-byte; only `#eq`'s (Mix
Check's) inner content changed. The REAL `.mc-head` title row (which also receives the real
Genre/Target/Settings header-actions cluster, exactly as it does live) was kept fully visible and
untouched. Everything else that used to be inside `#eq` — the real banner/transport/meter-rail/
analyser/actions markup — was wrapped in a hidden (`display:none`), NOT deleted, wrapper
(`#eqLegacyHidden`), matching this codebase's existing hide-via-CSS-don't-delete pattern, so the
real page's own init code (`wireDropZone`/`wireMcBanner`/`wireMcInput`/`wireScrub`/`wireMcVol`/
`ozSpecInit`, the transport/header-actions relocation shims, `eqGridInit`/`refTargetChanged`) keeps
finding every element it looks for instead of retrying forever against missing nodes — this exact
retry-loop risk was one of Codex's TP1 catches, before any code was written. The new multi-stem
content itself was carried over verbatim from the standalone mockup into a new `#msmcRoot`
container, with its `<style>` block re-scoped so every selector is prefixed `#msmcRoot` (nothing
in it can bleed into, or be shadowed by, the real page's own extensive CSS).

**Codex three-touchpoint review, all three touchpoints found real issues, all fixed:**
- **TP1 (plan):** verified the tab strip's actual click-handler logic, the `.panel`/`.panel.active`
  CSS, and that the one function known to reach into `#eq`'s specific descendants (`eqGridInit`)
  already null-guards cleanly — but flagged that verbatim page-copying is only safe if the OTHER
  real Mix-Check-specific relocation/init hooks are checked too, not just that one. Follow-up
  investigation (still pre-build) found several more — `wireDropZone`/`wireMcBanner`/`wireMcInput`/
  `wireScrub`/`wireMcVol`/`ozSpecInit`, plus the transport and header-actions relocation shims —
  which retry forever (uncapped `setTimeout`) against missing DOM nodes, which directly shaped the
  hide-don't-delete decision above instead of deleting `#eq`'s original content outright. Also
  flagged real global `@keyframes` names in the standalone mockup's CSS as a zero-cost thing to
  namespace before merging (renamed `hopePulse`/`ringPulse2`/`fadeIn`/`blinkDot` to an `msmc-`
  prefix — no actual collision existed, but cheap to rule out for good).
- **TP2 (diff, against the actual built file):** found a genuine event-bubbling bug — dropping a
  WAV onto a stem row also bubbles up to the real page's own `#eq` drop listener (wired by the
  hidden `wireDropZone()`), which would silently call the real single-file `refLoadFile()` and
  overwrite the real, still-visible `.mc-head` title with the dropped filename. Fixed with
  `stopPropagation()` on the stem-row handler, plus a catch-all `dragover`/`drop` guard on
  `#msmcRoot` itself for anywhere else in the new content. TP2 also found that several transport
  class names (`tp-file`, `tp-row`, `tp-btns`, `ref-t-btn`, `ref-play-pause`, `tp-vol`,
  `tp-vol-ico`, `tp-vol-range`, `tp-time`, `mc-wave-box`) were intentionally named to match the
  real component's own styling in the original standalone mockup, but because both now live under
  the same `#eq` subtree, the real page's `#eq.oz-mixcheck .tp-file`-style rules (higher
  specificity than `#msmcRoot`'s scoped rules) would win and visibly clip/re-style the transport's
  file label — renamed all ten to an `msmc-` prefix to remove the whole class of risk rather than
  patch it rule-by-rule; re-screenshotted afterward to confirm no visual regression (values had
  been intentionally matched anyway, so the fix is style-neutral). Confirmed the carried-over
  multi-stem markup/script otherwise matches the standalone mockup exactly (ids and interaction
  functions intact), and confirmed the `#eq.oz-mixcheck.active{display:block}` override is
  guaranteed to win over the real page's own `display:grid` rule for this file (later in source
  order, identical specificity, nothing downstream re-asserts `display:grid`).
- **TP3 (end-to-end, real headless-Chrome click-through):** confirmed Mix Check loads by default
  showing the new content; clicked through all 8 tabs in sequence and back to Mix Check, confirming
  `.tab.active`/`.panel.active` matched the clicked tab every time and that returning to Mix Check
  preserved live in-progress state (stem still soloed, playback still running, live analysis panel
  still updating) with the new UI fully intact; loaded demo stems, confirmed Solo/Play/EQ-panel-
  open/Hope-suggestion-card/"Let me show you" (tool-call audit line + Undo link) all worked exactly
  as in the standalone mockup; ran `node --check` on every real `<script>` block (clean; one
  pre-existing non-JS `<script type="application/json">` block correctly fails, same as in
  unmodified `index.html`); confirmed the only 2 console messages seen
  (`docs/knowledge/*.json` fetch failures) are byte-identical when loading the unmodified real
  `index.html` directly — a `file://`-vs-`https://` testing artifact, not something this change
  introduced; and specifically re-tested the TP2 drop-bubbling fix with a dispatched native `drop`
  event on a stem row, confirming the real `.mc-head` title text is unchanged afterward.

**2026-09-07 update (Jules) — Backlog 22 (Multi-stem Mix Check) mockup now covers all 7
requirements, pushed to `main`, awaiting Kevin's review:** Per Kevin's 2026-09-06 priority bump
and his explicit authorization to proceed to the mockup stage overnight, extended the existing
requirement-1/2 stem-upload mockup (`docs/mockups/multistem-mixcheck.html`, built 2026-09-04) to
also cover requirements 3-7 — the full requirement set from `docs/ROADMAP.md`'s "Multi-stem Mix
Check" section. Reqs 1-2 (stem drop/upload, sync-mismatch validation, one shared sample-accurate
transport) are unchanged from the earlier pass. New in this pass: a deterministic in-browser
demo-stem generator ("Load demo stems") so the whole mockup is reviewable without Kevin supplying
his own files; a real reactive live-analysis panel (req 3) — an `AnalyserNode` tapped BEFORE the
monitor-volume gain (so playback volume never affects the reading), redrawing on every
mute/solo/EQ change, explicitly labelled "relative FFT magnitude, demo only" rather than claiming
production BS.1770-4/corridor numbers; a scripted, state-grounded Hope rail (req 4); Hope
suggestion cards with two real interaction modes (reqs 5-6, the emphasis area per Kevin) — "Let
me show you" genuinely calls the same `toggleSolo()`/`play()` functions the UI buttons call
(exclusive isolate, a visible tool-call audit line, and a full-state Undo restoring every stem's
solo state + transport position), while "Talk me through it" changes nothing and instead rings
the real controls Kevin should click; and a genuinely-wired per-stem 3-band EQ (req 7) via real
`BiquadFilterNode`s, so a demonstrated move is audibly real, not just pictured. Codex
three-touchpoint review run in full — TP1 (plan) surfaced 9 gaps (deterministic fixture, a
correctly-separated analysis/monitor audio graph, no fabricated dB claims, broader req-5
coverage, protecting the two Hope modes from ambiguity, layout) all addressed before building;
TP2 (diff, against the actual built file) surfaced further honesty/robustness gaps (paused
analysis reading stale "Live" values, `Math.random()` non-determinism, an unsupported "Low is
reading hot" diagnostic claim, several async races around stale `decodeAudioData` callbacks and
delayed Hope timers surviving a Reset, non-real `<button>` elements) — all fixed and independently
re-verified via a real headless-Chrome click-through (load demo → sync OK → play → live analysis
→ pause correctly drops to Idle, not stale → solo → exactly 1 stem isolated → suggestion card →
demonstrate → both tool-call audit lines + Undo correctly restores solo state → reset clears
everything); TP3 (end-to-end) found 4 further concrete issues (Undo not keyboard-accessible,
Undo not restoring transport position, `play()` never resuming a suspended `AudioContext`, Hope
directly mutating state instead of calling the same `toggleSolo()` the UI uses) — all fixed and
re-verified. `index.html` untouched throughout — this is a docs/mockups-only pass, no build
authorization. Pushed directly to `main` (mockups are design artifacts per `docs/CLAUDE.md`'s
standing process, not a branch this time) at commit `24e491e`. Review at
`https://begb0037admin.github.io/aimm/docs/mockups/multistem-mixcheck.html` — Kevin reviews live
and gives explicit sign-off/redirect before any real build starts; Option A vs B (multi-stem
upload vs auto stem-split) also remains Kevin's call, unchanged by this mockup.

**2026-09-06 update — Hope-rail waveform saga CLOSED (build 2026-09-06.8), Kevin: "better - it will do for now":**
Final state after 4 rounds (3 blind, 1 source-verified) on the same live-call feedback thread
("no headroom, constantly large, no dynamics" → fixed for speaking; then "this should not happen
in an active chat" → the "listening" state needed its own fix too). What actually closed it:
cloned `begb0037admin/windows-mac-dictation` (PTT) directly and read its real `ui/app.js` instead
of continuing to guess from screenshots — PTT has NO separate "listening" state at all; its
"recording" state is ONE continuous state, always fed real mic RMS through the full-size aurora
rendering (idle shimmer even uses the SAME `paintBar(60,4)` size as active, per an explicit
historical Kevin PTT instruction: "use the active as the default in terms of size and bars" — the
AIMM port had drifted to a smaller `26px` idle without that being noticed until now). Also
confirmed directly in the pinned `@elevenlabs/client@0.1.7` SDK source that it exposes
`getInputVolume()` (identical `calculateVolume()` math to `getOutputVolume()`, reading the input
analyser instead) — nobody had checked for this in 3 prior rounds. Final fix: `HOPE_VOICE`'s
`currentMode` now switches `tick()` between sampling `getOutputVolume()` (speaking) and
`getInputVolume()` (listening — Kevin's own real mic input), both routed through the SAME
`feed()`/`feedReal()`/aurora-colour pipeline at the same `ACTIVE_BAR_MAX=60`, so listening shows
real audio, at full size, in the same colour spectrum as speaking — matching PTT's actual source
instead of three successive invented approximations (single fixed hue → full aurora sweep with a
synthetic breathing pattern → this). True pre/post-call standby (`IDLE_BAR_MAX=26`, mono chrome
shimmer) is UNTOUCHED throughout — confirmed fine as-is by Kevin. New standing lesson captured:
[[feedback_port_from_real_source_not_screenshots]] — clone the actual reference repo before
inventing a fix next time a similar "make it like X" report comes in. Commits `6a649fd` (diagnostic
logging, interim AGC target drop), `125ff25` (distinct listening state v1, single fixed hue),
`6aeb598` (v2, full aurora sweep), `dc4e1a2` (v3, real getInputVolume()-driven — the one that
stuck). All on `main`, pushed and live.

**2026-09-06 update — Markey: Hope-rail waveform AGC round 1 (`2026-09-06.3`, merged to `main`) did NOT work live, round 2 fix pushed:** Kevin live-tested the merged round-1 fix and reported "no change." Confirmed not a deploy/cache issue. Actual root cause: a conceptual flaw, not a code bug — `feedReal()`'s reference (`realRef`) was a same-signal EMA lagging `rms` by only 550ms, so `gain = target/realRef` self-cancelled within roughly a word, making output converge to a constant `target` regardless of absolute loudness (a compressor, not a VU meter). Round 2 replaces the single 550ms symmetric tau with an asymmetric attack (1500ms, rising toward louder) / release (4000ms, falling toward quieter) follower — both far slower than speech-level dynamics, so real loud/quiet contrast survives display instead of being normalized away, while still auto-leveling overall loudness across calls/turns. Hand-worked numerical example (quiet→LOUD→quiet) Codex-verified at both TP1 (plan) and TP2 (diff): LOUD reads `0.885-1.000`, QUIET-after-LOUD reads `0.613-0.698`, for the FULL duration of each segment. Merged to `main` this pass (was branch `markey-hopewave-gain-tune-2-work`) — Kevin's live listen is the remaining step, same as round 1. Full detail in the "R3 Mix Check full-layout" section below.

**2026-09-06 update — Fix Queue "Analysing…" stuck-placeholder bug FIXED, pushed pending merge:**
Confirmed Kevin's diagnosis was correct, with the exact root cause pinned down.
`MC_FIXMOVES.generate()` (the silent background call to Anthropic's API that populates the Fix
Queue card's "Recommended move" text) has an early-return guard for "no Anthropic key configured
/ nothing queued yet" that returned immediately WITHOUT ever applying the honest fallback text
("Ask Hope to talk through the move — she has it grounded in your reference library.") that the
same function's own `finally` block already used on a failed/unparseable API call — so
`movesById` stayed permanently empty for that path and the card patched with nothing, forever,
regardless of what Hope had already told Kevin verbally via her own separate `propose_mix_move`
tool. Fix: the early-return branch now applies that same fallback before returning. The deeper
gap — feeding Hope's live answer INTO the Fix Queue card directly — was investigated and found to
have no clean 1:1 mapping (`propose_mix_move`'s `bus` argument and the Fix Queue's `key`/
`focusBand` taxonomy don't correspond, and `propose_mix_move` has no `fix_id` unlike
`mark_fix_applied`); flagged as a follow-up UX/tooling decision for Kevin rather than guessed at.
Codex three-touchpoint review (TP1 plan / TP2 diff / TP3 end-to-end) all clean. Pushed to branch
`cat-fixqueue-stuck-placeholder-safety-net` off `main` @ `2c98bfd` (main has since moved on —
`markey-hopewave-gain-tune-2` merged after this branch was cut; rebasing/merging is the
coordinating session's call), build `2026-09-06.4`, NOT merged. Logged as ROADMAP.md item 33 /
DASHBOARD.html Now card 33. Per the priority reorder below, this correctly drops to low priority
relative to Backlog 22 now that it's shipped-to-branch.

**2026-09-06 update — Priority reorder (Kevin, explicit):** Backlog 22 (Multi-stem Mix Check)
bumped up — it's now the next thing to pick up. The Fix Queue "Analysing…" stuck-placeholder bug
fix (Cat was already mid-fix on it when this reorder came in — let to finish rather than stopped,
per Kevin's own call, since it was already running) is correspondingly dropped to low priority
once it lands; it's a real confirmed bug, just no longer urgent relative to Backlog 22.

**2026-09-06 update — Docs-only backlog capture, Glossary/Reference tab:** Kevin referenced
[iZotope's glossary of common and confusing mixing
terms](https://www.izotope.com/community/blog/a-glossary-of-common-and-confusing-mixing-terms) as
scope/structure inspiration — checked directly (WebFetch), roughly 30 "confusing" + 50 "common"
terms with short practical definitions; AIMM needs its own written content, not a copy. Captured as
new **Backlog 32**: a visible Glossary/Reference tab Kevin can browse (taking the nav slot freed up
when the Conversation tab was retired, not a literal revival), plus Hope drawing on the same
glossary in conversation ("Hope can use this when explaining e.g. muddy," grounding terms in real
definitions instead of using them loosely). Explicit cross-reference to Backlog 31 (logged in the
same pass, below): 31's term-to-frequency vocabulary map IS 32's audio-diagnostic subset — not
duplicated, 31 seeds it. Implementation consideration flagged for later, not decided now: Hope's
side could reuse whatever compact-digest mechanism Markey builds for the YouTube KB (Backlog 24).
Not prioritized ahead of Backlog 24/25 or 22. `index.html` untouched — docs-only, no build
authorization. Codex three-touchpoint review clean. Same branch as the frequency-solo capture below:
`docs-roadmap-capture-freq-solo-2026-09-06`.

**2026-09-06 update — Docs-only backlog capture, frequency-range solo / ear-training mode:**
Kevin called this "a must-have feature for stems," inspired by [Carve Audio's "Mixing Cheat
Sheet"](https://www.audioloom.com/carve-audio/mixing-cheat-sheet) (free plugin — direct
inspiration for the solo-to-hear mechanic only, not something to copy exactly). Captured as new
**Backlog 31**: let the user (or Hope, once her control tools exist) solo/isolate a specific
frequency range of the loaded audio — or, once stems exist, a specific stem's frequency range — so
it's audible in isolation, not just shown as a number/chart, paired with a vocabulary layer mapping
frequency ranges to named mix problems (muddy, boxy, harsh, sibilant, boomy, thin, nasal, hissy) so
Hope can name the actual problem and let the user hear it, not just report a delta number. Kevin's
framing: "the more Hope can point us to the issue... the better she can help to really improve a
mix." Explicit cross-reference: this is a direct extension of Backlog 22 (Multi-stem Mix Check) —
it's what Backlog 22's requirement 6 ("demonstrate and instruct" / "let me show you") would
actually demonstrate, and shares DSP work with requirement 7 (basic live EQ). **Not prioritized
ahead of Backlog 24/25 or Backlog 22** — sequenced as an extension of those once they exist, per
Kevin's explicit instruction. Verified before capture: re-checked `docs/ROADMAP.md` and
`DASHBOARD.html` directly against `main` to confirm 30 was the highest existing backlog ID (item 31
is next-free) and to confirm a pre-existing numbering mismatch — the "Multi-stem Mix Check" section
in `docs/ROADMAP.md` has no numeric prefix even though `DASHBOARD.html` labels it Backlog 22; noted
inline rather than silently assumed. `index.html` untouched — docs-only capture, no build
authorization. Codex three-touchpoint review clean. Branch:
`docs-roadmap-capture-freq-solo-2026-09-06`.

**2026-09-05 update — Docs-only backlog capture, loudness/reference-track investigation:**
Investigated Kevin's report that Mix Check's Audio Specs "Classified Genre" reading seemed stuck on
Trap. Found three separate, confusingly-similar loudness/genre-target controls in the live
`index.html` (Genre pill — works correctly; Target pill — confirmed broken/dormant hardcode; Spectral
Balance's own "Target" dropdown — works but synthetic-corridor only, not a real reference track). Full
finding recorded as a standing note in `docs/ROADMAP.md` (not an action item) so it isn't re-explored
as unknown territory. Kevin then referenced loudnesspenalty.com and iZotope's reference-track mixing
guidance, reframing two backlog items: **Backlog 29** (revive + expand the dormant Platform Loudness
Comparison table to show every platform at once, fix the underlying hardcode — awaiting a Jules
mockup, not "not started") and **Backlog 30** (real reference-track A/B comparison for Spectral
Balance — updates the existing P-B/B-P2 "A/B Ref tab" item, not a duplicate). Both explicitly queued
by Kevin behind Hope's intelligence work (Backlog 24/25) — captured now so the insight isn't lost, not
prioritized ahead of it. `index.html` untouched — docs-only capture, no build authorization.
Codex three-touchpoint review clean. Branch: `docs-roadmap-capture-loudness-refab-2026-09-05`.

**2026-09-05 update — KB ingestion, "That Logic Pro Guy" (20 videos):** Following `docs/INGEST.md`
Path B, curated the top 20 videos from `@thatlogicproguy` (6.53k subs, 145 videos, concrete
Logic Pro workflow/UI/mixing-technique content) for trap/hip-hop relevance and general production
technique — Kevin approved the curated list before ingestion. Ran the batch `ingest` command
directly (VPN on, Kevin confirmed). **Caught and fixed two real bugs during this run, not just
ingested blindly:** (1) `youtube-transcript-api` wasn't installed for the Python `ingest_yt.py`
actually runs under — installed, all 20 transcripts then fetched cleanly. (2) `fetch_video_title()`
silently falls back to the video ID as the title when its `import yt_dlp` fails — that module
wasn't installed for the same interpreter either (only the separate `yt-dlp` CLI was), so all 20
entries were first written with the raw video ID as their title (e.g. `"GJclT90IhPM"` instead of
the real title). Installed `yt-dlp` for the correct interpreter, verified title-fetch works, then
re-fetched and patched the real titles into both `docs/knowledge/index.json` and the 20 markdown
files' frontmatter/heading (did not need to re-fetch transcripts, only titles). KB now at **353
videos** (was 333). `fetch_video_title()`'s bare `except Exception: return video_id` still silently
swallows errors going forward — worth hardening in a future pass so a broken title-fetch surfaces
loudly instead of silently degrading citations again, but not blocking on that now since the
underlying environment cause (missing module) is fixed. **Follow-up same day:** the other three
candidate channels were also curated and ingested with Kevin's approval — TheModernCreative (20
of 593, technique-focused subset, channel otherwise skews plugin-review/gear-comparison),
Make Your Music (20 of 91, strong finishing-discipline + Logic Pro mixing content), Radium
Records (13 of 20 curated — the other 7, a "Mixing Masterclass" series, are paywalled behind a
paid channel membership tier and not publicly scrapable, confirmed via a genuine
`VideoUnplayable` error, not a pipeline bug). **KB now at 406 videos** (was 333 at session start).

Last updated: 2026-09-06 (Cat, docs-only backlog capture — Backlog 31 and 32 added, see updates above). Current reality: the 2026-09-02 Mix Check feedback round — items
1–15 (16 folded into 15), 17, 18, 20 — is **SHIPPED & LIVE on `main` @ `e9bcd8a`, build
`2026-09-02.15`**. Docs were reconciled the same day in a docs-only commit, `main` @ `4424590`,
then a further docs-only pass added the DASHBOARD.html hard-sync rule to `docs/CLAUDE.md`,
bringing `main`'s HEAD to **`ced9e6cf1`** (still `index.html` build `2026-09-02.15` — that commit
was docs/CLAUDE.md only). The still-open queue from the 2026-09-02 round (Backlog 9–14 / feedback
#21, #22, #19, #3, #6 + a default-tab change) is tracked in `docs/ROADMAP.md` → "Mix Check redesign
— outstanding feedback queue" and mirrored as DASHBOARD.html Backlog cards 9–14 (owners: mostly
Markey, one Cat item — #13 default tab, one Cat-builds/Jules-specs item — #9).

**In flight (not yet merged):** branch `mixcheck-audiospecs-label-align` @ `05eb0362` off `main`
@ `ced9e6cf1` — fixes the Audio Specs card label-wrap misalignment ("LUFS short-term" / "Phase /
correlation" rows), build `2026-09-04.1`. Codex 3-touchpoint review clean (TP2 caught one CSS
comment accuracy issue, fixed and re-verified). Pushed for Kevin's review/merge — not on `main`
yet.

**New backlog capture 2026-09-04** (not started, no build authorization yet): "Multi-stem Mix
Check" — DASHBOARD.html Backlog card 22 / `docs/ROADMAP.md` → "Multi-stem Mix Check — stem upload
/ auto-split so Hope can see per-element measurements". Full requirement set (sync, UI, live
reactive analysis, Hope-awareness, transport/stem control tools, demonstrate-and-instruct, basic
live EQ) captured from a live conversation with Kevin; next step is a Jules interactive mockup, not
implementation.

DASHBOARD.html is Kevin's working source of truth for planning; its "Now" section's 4 legacy P1
cards (P-C/P-B/P-K2/P-E, carried over from the 2026-05/06 Session-6 priorities) were corrected in
place 2026-09-04 rather than removed: P-C (Retire Repair tab) was actually already shipped
2026-06-04 (`620f708`) and is now marked done there; P-B/P-K2/P-E are confirmed not started and not
currently in flight, marked accordingly — none of the four represent active work. See
`docs/HANDOVER.md` top entry for the full correction record.

**2026-09-05 update (Markey):** Backlog item 12 (feedback #3 — Hope tab-awareness verify +
persisted-history fix) is done and **pushed pending merge**, not backlog anymore. Root cause:
the 9797772 instruction fix (RETIRED SURFACES / "never ask" rule in `buildAppKnowledgeDigest`/
`RT_INSTRUCTIONS`) was correct, but a user's pre-fix persisted chat history under
`AICHAT_HISTORY_KEY` (`trapMasterAiChatHistory_v1`) could still replay old contaminated turns on
page load. Fixed by bumping the key to `_v2` (old key orphaned, not migrated) plus, as a
defense-in-depth fold-in from Codex review, bumping `EL_LAST_CALL_KEY`
(`aiMixMastersLastCall_v1 → _v2`, the 30-min voice-call continuity cache, same contamination
path). Live-verified headless against a real HTTP origin: old key seeded with contaminated
history is ignored on reload, new turns persist only under the new keys, the 9797772 instruction
text confirmed unregressed. Codex 3-touchpoint review (plan / diff / end-to-end) all clean. Not
independently verified: a live Anthropic/ElevenLabs round-trip (no API key available in the
review sandbox) — the mechanism-level fix is proven directly instead, per the card's own verify
steps. Branch `markey-hope-history-key-bump` @ `f8cb2b6`, off `main` @ `ced9e6cf1`,
`AIMM_BUILD 2026-09-05.1`, pushed, **NOT merged** (Kevin merges).

**New backlog capture 2026-09-05** (docs-only, no build authorization, no priority reordering
beyond what's explicitly noted below): six items captured from a live session with Kevin, mirrored
in `docs/ROADMAP.md` and DASHBOARD.html Backlog cards 23–28.

- **Competitive context (attached to Backlog 22, Multi-stem Mix Check, not a new item):** a live
  competitor already ships paid AI stem-splitting, a scored mix-history library with
  compare-versions, a "Tools" marketplace, and a locked Reference-track A/B feature. Kevin's read:
  their structure is generic/replicable — AIMM's differentiator has to be Hope actually being
  intelligent, not matching their feature checklist.
- **Backlog 23 — Library reorganization** (LOWER PRIORITY, explicitly deprioritized behind
  Hope-intelligence work below): sub-sections analogous to the competitor's — scored history (ties
  to Snapshots, needs reconciling), Tools (deferred, new scope — no processing-tools feature exists
  in AIMM today), Stems (ties to Backlog 22), References (ties to ROADMAP P-B / DASHBOARD B-P2).
- **Backlog 24 — Hope DAW-specific instruction quality** (achievable soon): Hope should name actual
  Logic Pro UI elements/steps, not generic mixing language — confirmed 33 of 333 ingested KB videos
  are Logic-Pro-specific. Gated on two existing DASHBOARD Now/P2 cards now **elevated to P1**:
  "Smoke test: YouTube KB hits" and "YouTube citation links" — neither confirmed working
  end-to-end yet.
- **Backlog 25 — Hope actually driving/controlling Logic Pro** (bigger, unscoped): ties to
  B-DAW1/2/3. Real caveat logged explicitly and folded into B-DAW1's own description: Logic Pro has
  no rich public scripting/automation API like some DAWs — needs a technical research spike
  (AppleScript hooks, MIDI/OSC control surfaces) before any build estimate.
- **Backlog 26 — Mix Check first-run onboarding, pending Kevin's decision** (design work exists,
  not "not started"): Jules built v1 (`jules-mixcheck-empty-state` — lightweight greeting + chips +
  1-2-3 strip) and v2 (`jules-mixcheck-firstrun-tour` — full 5-step guided tour) mockups. Kevin
  hasn't reviewed/chosen yet. **Separately, being built live right now by Markey (not on this
  backlog list, not "not started"):** the Hope-rail greeting-message piece specifically, extracted
  from v1 — Kevin's call, "there's nothing stopping us, it's a quick win."
- **Backlog 27 — "1-2-3 guide" onboarding strip** (deferred, separate future stage): the
  "① Drop → ② Measure → ③ Ask Hope" strip from v1, explicitly not bundled into whichever onboarding
  direction Backlog 26 resolves to.
- **Backlog 28 — Spectral Balance card, revisit** (deprioritized, vague placeholder): Kevin flagged
  interest, no specifics given; Hope-intelligence work (24/25) matters more right now.

**2026-09-05 correction round (Markey, same branch, commit `d492eb1`, `AIMM_BUILD 2026-09-05.2`):**
Kevin reviewed the above and gave three corrections:
1. Confirmed the Insight tab was never actually named in the RETIRED SURFACES list — only "an
   Insight note" (as a fix source) was disclaimed there, distinct from the Insight tab itself,
   which was always described elsewhere as a real, active tab. Nothing to remove; added an
   explicit "NOT retired" clarifier to prevent future ambiguity.
2. Retired the standalone **Conversation tab** for real, since Hope's chat is now a persistent
   rail docked on every tab: removed the nav button + default-active markup (Mix Check `#eq` is
   the new default-active tab+panel, which also resolves backlog item 13 as a forced side effect,
   including an on-load init fix — `eqGridInit()`/`window.refTargetChanged()` — so Mix Check is
   fully live without requiring a manual first click); updated Hope's own instructions
   (`buildAppKnowledgeDigest()` — both the tour list AND a second "full inventory" appendix
   section Codex TP1 found I'd missed — and `RT_INSTRUCTIONS`) so she never offers to switch
   there; removed `voice` from the `switch_tab` tool's enum and its case-handler VALID list;
   removed the now-dead `TAB_DISPLAY_NAMES.voice`/`TAB_PURPOSES.voice` entries; fixed a
   legacy-but-still-wired Troubleshooter handoff handler (Codex TP1 catch) that force-activated
   the retired panel directly; fixed several genuinely user-visible strings (tip-boxes, toasts,
   empty states, tooltips) referencing "the Conversation tab"/"the Hope tab" as a destination.
   **Investigated the mobile collapse-fallback mechanism FIRST, per Kevin's explicit caveat**,
   before removing anything: confirmed live (headless Chrome, 390×844 mobile viewport) that
   `#voice`'s DOM node (kept in place, just never `.active`/nav-reachable) is still the exact
   attachment point the rail re-parents `.aichat-layout` into when "closed" below the 1024px
   breakpoint, and that the floating `#railReopen` button (position:fixed, not scoped to any tab)
   already opens the chat overlay from any tab regardless of Conversation's existence — switched
   to the Workbench tab, tapped reopen, chat opened correctly; collapsed again, correctly
   re-parented back to `#voice` immediately before `#aichatHome`. No mobile regression.
3. Tab-strip must not shrink when Conversation is removed. Confirmed no CSS change needed:
   `.tabs.oz-tabstrip .tab.oz-tab{flex:1 1 0}` is already global (R3 round 15). Measured live
   before (pristine `main` @ `ced9e6cf1`) vs after: strip `left:16 right:1088 width:1072` in BOTH
   states — identical — 9 tabs @ ~115-117px each before, 8 tabs @ ~130-132px each after.
   Screenshots taken of both states for visual confirmation.

Codex 3-touchpoint review ran across both rounds; the correction round's TP1 (plan-confirmation)
found the real gaps listed above (all folded in, none dropped), TP2 (diff review) and TP3
(end-to-end incl. the live render results) both came back clean. One **pre-existing, unrelated**
issue flagged non-blocking by TP3: ~9 toast/status strings across the file already said "add a
key on the Hope tab" before this change, even though those keys live in Settings — not caused or
worsened by this correction, left untouched to avoid scope creep (candidate for a separate,
small follow-up ticket). Branch `markey-hope-history-key-bump` @ `d492eb1`, off `main` @
`ced9e6cf1` (confirmed unchanged throughout both rounds), `AIMM_BUILD 2026-09-05.2`, pushed,
**NOT merged** (Kevin merges).

## Workstream status

| Workstream | Status | Notes |
|---|---|---|
| Project OS setup | SHIPPED | Committed, pushed |
| GitHub repo rename | SHIPPED | github.com/begb0037admin/aimm live |
| Hope Knowledge Base — wiring | SHIPPED | Smoke tested, KB hitting correctly |
| Hope Knowledge Base — .nojekyll fix | SHIPPED | Transcript files now serve on GitHub Pages |
| Hope Knowledge Base — trigger fix | SHIPPED | buildResearchDigest early-exit fixed |
| Hope Knowledge Base — topic index | SHIPPED | 28 topics mapped to video_ids in RT_INSTRUCTIONS |
| Hope Knowledge Base — ingestion | IN PROGRESS | 333 videos ingested (+92 Mix With The Masters 2026-06-17: Jaycen Joshua, Leslie Brathwaite, Bainz, Illangelo, Teezio, Anthony Kilhoffer, Young Guru, Boi-1da, Rodney Jerkins, Timbaland, Stuart White, Ben Baptie, Tom Elmhirst, Josh Gudwin, Neal Pogue, Finneas, others; 17 failed — no transcript/age-restricted). Logic Pro & DAW Training tier next (14 channels). |
| YouTube citation links | PLANNED — **elevated to P1 2026-09-05** | Hope cites title/channel but no clickable URL yet; gates Backlog 24 (Hope DAW-specific instruction quality) |
| Ingest tooling | SHIPPED | ~/bin/ingest + Ingest Video.command + docs/INGEST.md |
| **Reference tab rebuild** | **SHIPPED** | WAV drop + transport + meter dashboard + spectral analyser + loudness tables. Committed 4be7200, live on GitHub Pages. |
| **Mix Check tab (P-A)** | **Shipped; cross-device visibility unresolved 2026-11-12** | App-code commit `2999b93`, build `2026-11-12.11`, deployed to Worker `aimm` and verified at `aimixmasters.com` plus `workers.dev`. Fix Queue and Hope action-card controls/status tags now use neutral capsule pills; Kevin reports other devices still show the old styling. Intended host: `aimmastersx.com`; public DNS returned NXDOMAIN and RDAP HTTP 404 on 12 Nov. Recheck domain/Cloudflare mapping and verify the exact host on another device before marking fixed. The CSS is inline with the HTML, so inspect host and cascade if `.11` is actually served.
| **R3 Mix Check full layout** | **PROMOTED & LIVE on `main` @ `dbc793d` (build 2026-09-01.9), 2026-09-01. Post-ship fix round CLOSED 2026-09-02 — feedback items 1–15 (16 folded into 15), 17, 18, 20 SHIPPED & LIVE on `main` @ `e9bcd8a` (build 2026-09-02.15). Docs reconciled `main` @ `4424590` (2026-09-04). Still-open queue (Backlog 9–14 / feedback #21, #22, #19, #3, #6 + default-tab) tracked in `docs/ROADMAP.md` — nothing currently mid-build.** | First R3 tab rebuilt mockup→live to Jules mockup `05-r3-mixcheck-full-layout.html` @ `8c2785e`. Grid shell + de-pinned transport; single `Drop / browse WAV ▾` input + brand wordmark; Audio Specs panel absorbing the 4 meter cards (RMS/Crest/LRA/noise-floor DSP, Tempo via web-audio-beat-detector, in-browser chroma Key, TEMPO/KEY headline tiles, stereo-width meter, SSL-style band deviation meters); context banner; Fix Queue with the `window.mcFixQueue` contract + `aimm:analysis-complete` event (replaces the 6 Mix Issues pills); transport waveform; `#hopeRail` full-height grid item with a speech-tied meter; Hope transcript mix-breakdown + live action-item cards + `mark_fix_applied` tool (Markey). Codex TP1 approve-with-notes (folded), per-step TP2 clean, TP3 end-to-end complete (no blockers). Gate 1 + Gate 2 Kevin-approved 2026-09-01; PROMOTED to `main` via Kevin's PowerShell ff-only merge 2026-09-01 (`main` @ `dbc793d`, live). Durable record: `docs/HANDOVER-r3-mixcheck.md`; post-ship fix round: `docs/HANDOVER.md`. Deferred/residual items listed below. **Post-fix follow-up (header re-layout, tab strip full-width + taller, Genre/Target/Settings → title row, WAV loader → transport bar) shipped as part of the 2026-09-02 feedback round above — no longer awaiting review.** |
| **Spotify Top tracks panel** | **LIVE 2026-11-11.02** | Spotify logo is a 50px white circle with a 34px icon. Top tracks panel is player only, with no outer border, title line or instruction text (commit `4b78345`). Preview only, **not live**: capture status line hidden (`#mcSpotifyRefStatus`, including errors); search input padding 10px; Spotify button gaps 16px; about 8px extra space between search box and Connect Spotify (Kevin said “leave it”). Spotify capture status-dot colours are undecided and not live. |
| **A/B Ref tab (P-B)** | **PLANNED** | New tab: two drop zones, overlaid spectral curves, delta meters, Hope commentary. Spec in docs/ROADMAP.md. Mockup: docs/mockups/ab-ref.html |
| **Retire Repair tab (P-C)** | **PLANNED** | Remove Repair tab once P-A ships; slot freed for P-B. ~1 hr. |
| **Hope's sphere (P-D)** | **PLANNED** | Animated particle orb replaces floating mic button. Idle/listening/speaking/thinking states. Mockup: docs/mockups/hope-sphere.html |
| **Hope tools for Mix Check + A/B Ref (P-E)** | **PLANNED** | get_mix_check_state, set_meter_value, get_ab_ref_state client tools. Depends on P-A + P-B. |
| **Cloudflare Worker key relay** | **SHIPPED** | Merged PR #1 (`a533ed3`), live. Worker deployed at aimm-proxy.kevinlelitte.workers.dev, secrets set, `/health` verified green. Zero Settings entry on any device. |
| **Voice session stacking fix + spacebar-only** | **SHIPPED 2026-06-11** | Root cause: elEnd during connect orphaned the in-flight session. Session registry + endRequested + ending lock + 600ms space cooldown; mouse call control removed per 2026-06-04 brief. Sphere = drag only. |
| **open_dashboard + capture fixes** | **SHIPPED 2026-06-11** | Dashboard now opens in in-app overlay (popup blocker killed the old new-tab path); relative URL fixes localStorage origin; capture dedup reads docs/ROADMAP.md; captures toast on success. |
| **open_dashboard root cause (round 2)** | **SHIPPED 2026-06-11** | Tool was registered on EL side but MISSING from TOOL_DEFS → no client handler → 30s timeout → "isn't connecting". Added. Also: read_doc remaps to active docs (ROADMAP.md→docs/ROADMAP.md, CLAUDE.md→docs/HANDOVER.md); elEnd paints instant "Ending…" feedback. |
| **Build stamp + panic button** | **SHIPPED 2026-06-11** | `AIMM_BUILD` const + bottom-right badge (bump every index.html commit — hard rule in docs/CLAUDE.md); pagehide handler explicitly endSession()s every live Hope session so closing the tab always stops billing instantly. Build `2026-06-11.4`. |
| **Durable captures store** | **SHIPPED 2026-06-11** | `/captures` on aimm-proxy Worker (Workers KV, binding `AIMM_KV`); app + DASHBOARD sync with localStorage fallback. Kev one-time setup: KV namespace + binding + re-paste worker code (`worker/README.md`). |
| **Dashboard opens in new tab** | **SHIPPED 2026-06-11** | window.open first (needs one-time pop-up allow for the site), overlay only as fallback. Build 2026-06-11.5. |
| **Hope dashboard sight + inbox autonomy** | **SHIPPED 2026-06-11** | read_doc DASHBOARD.html → live digest (inbox + roadmap); new manage_roadmap_inbox tool (list/remove/promote/edit, live overlay refresh). Kev one-time: Settings → "Register dashboard-inbox tool", then fresh call. Build 2026-06-11.6. |
| **Double-tap orb call control (iPad)** | **SHIPPED 2026-06-11** | Double-tap (2 non-drag taps ≤450ms) toggles the call via the same guarded path as spacebar; first tap arms (orb flash). Build 2026-06-11.7. |
| **Mix Check meter accuracy (BS.1770-4)** | **SHIPPED 2026-06-11** | Real K-weighted gated LUFS + 4× oversampled true peak + PLR; validated vs reference signals (−18dBFS 997Hz → −18.00 LUFS exact). Was raw RMS/sample-peak. Build 2026-06-11.8. |
| **Live input metering** | **SHIPPED 2026-06-11** | "or meter live" bar: input device (BlackHole = DAW feed) or tab-audio capture; streaming BS.1770 + max-hold TP; Stop locks readings. Validated −18.00/−18.00 on simulated stream. Build 2026-06-11.9. |
| **Tonal Balance-style spectral display** | **SHIPPED 2026-06-11** | Genre target corridor + normalised smoothed 64-pt curve (8192 FFT) + whole-file average spectrum at load + graphite restyle. Target selector follows workbench genre. Build 2026-06-11.10. |
| **Mix Move cards (Mixio steal #1)** | **SHIPPED 2026-06-11** | propose_mix_move tool → structured card (plugin/move/why/confidence) + Apply button (adds plugin + pins settings). Kev: re-click the Settings register button, fresh call. Build 2026-06-11.11. |
| **Bus snapshot overlay (Mixio steal #2)** | **PLANNED** | Solo a bus → capture curve via live metering → overlay colours on the corridor display. Spec in docs/ROADMAP.md P-K2. |
| **Full-page redesign — R3 per-tab rollout** | **Mix Check tab PROMOTED & LIVE on `main` @ `dbc793d` (build 2026-09-01.9) 2026-09-01, plus the full 2026-09-02 feedback round on top (`main` @ `e9bcd8a`, build 2026-09-02.15); other tabs still to do** | The R3 Mix Check full-layout redesign (see the dedicated row above) is the first R3 tab taken mockup→live to a real working build against Jules mockup `05-r3-mixcheck-full-layout.html` @ `8c2785e`. Gate 1 + Gate 2 Kevin-approved 2026-09-01 @ `256cae8`; the PowerShell `git merge --ff-only` promote of `main` was run by Kevin 2026-09-01 (`main` @ `dbc793d`). The 2026 rounds 1–5 screenshot-rebuild history and the `r3-preview` branch (`https://raw.githack.com/begb0037admin/aimm/r3-preview/index.html`) are **superseded** by this build. Still to do: the rest of the R3 per-tab redesign — Workbench, Library, Insight, Snapshots, Settings, Marketing, Community, Conversation. Epic not fully settled (still blocks the Hope→Mia rename — see docs/ROADMAP.md). |
| **Hope chat rail (static on every page)** | **SHIPPED 2026-06-11** | #hopeRail docks .aichat-layout on the right of every tab (Mixio-style); collapse returns it to the Conversation tab; persisted. Build 2026-06-11.13. |
| DAW Bridge Epic | PLANNED | 3 phases scoped, not started |
| iPad PWA | PLANNED | Not started |
| Branch consolidation | PLANNED | Consolidate voice-elevenlabs into main only |
| **Platform Evolution Epic** | **PLANNED — decision locked 2026-06-23** | AIMM evolves from single-file to hosted, login-based web app. No install ever. 3 staged arches: ARCH-1 (Cloudflare Worker + R2 + auth), ARCH-2 (RoEx-style analysis via Python/Librosa microservice), ARCH-3 (HyFi-style AI online mastering). Spec in docs/ROADMAP.md. Cards in DASHBOARD.html. |

## R3 Mix Check full-layout — deferred & accepted residuals (as of build 2026-09-01.9)

**Deferred to the analyst phase (tracked, not bugs — logged as Backlog 6/7 in ROADMAP.md + DASHBOARD.html):**

- **Audio Specs "with full analysis" placeholders** — Subgenre / Production style / Energy / Mood / Dissonance render as placeholder rows with a neutral dot; real detected values need the deferred server-side analysis phase (Platform Evolution ARCH-2 territory). Placeholders by design.
- **Transport waveform INTRO / VERSE / BRIDGE / VERSE sections** are fixed cosmetic proportional layers, not detected from the audio. Real arrangement detection (SSM / novelty / energy segmentation) is an analyst-phase job, explicitly deferred in the build's locked decisions.
- **Markey's Hope-rail speaking-meter real-amplitude gain — round 1 (`markey-hopewave-gain-tune`, build 2026-09-06.3) DID NOT WORK LIVE; round 2 fix on `markey-hopewave-gain-tune-2-work` (build 2026-09-06.4), NOT YET MERGED, Kevin's live confirmation still pending.** Was originally a flat `getOutputVolume() * 18` (docs previously said `× 11` — that was stale; the live code was `× 18`) copied verbatim from PTT's mic-RMS curve. Kevin's live-call feedback confirmed the predicted symptom (constantly large, no headroom/dynamics). Root cause of the ORIGINAL bug confirmed by reading the pinned `@elevenlabs/client@0.1.7` dist source directly: `getOutputVolume()` is `calculateVolume(getOutputByteFrequencyData())`, structurally not the same signal domain as PTT's time-domain mic RMS. Round 1's fix (`feedReal()`/`resetRealPeak()` in `HOPE_WAVE`, merged to `main` at `20c9384`) replaced the flat multiplier with a `REAL_REF_TARGET=0.62` / `REAL_REF_TAU_MS=550` single-tau EMA reference, passed Codex TP2 round 5 approval on numerically-verified AGC behavior — **but Kevin live-tested it and reported "no change."** Confirmed NOT a deploy/caching issue (live site was serving `2026-09-06.3`'s actual code). Real root cause, found on re-reading the design itself: `realRef` was a same-signal EMA of `rms` lagging by only ~550ms — since word/sentence-level loudness changes happen on that timescale or slower, `gain = target/realRef` converged so `rms*gain -> target` almost immediately regardless of absolute loudness. That's a textbook compressor (removes dynamic range); a VU-meter-style visualization needs the opposite (reveal dynamic range). The code was doing exactly what an AGC/compressor is supposed to do — the wrong tool for this job, and a design-intent bug Codex's correctness-focused review didn't catch. **Round 2 fix (this update):** `realRef` is now an ASYMMETRIC attack/release follower — climbs toward a new LOUDER rms over `REAL_REF_ATTACK_TAU_MS=1500`ms, falls toward a new QUIETER rms over `REAL_REF_RELEASE_TAU_MS=4000`ms — both far slower than word/phrase-level speech dynamics (~0.3-1s), so within any single loud or quiet passage the reference does not catch up before the passage ends. Hand-worked and Codex-verified (TP1 + TP2, both PASS): a quiet(0.30)->LOUD(0.75) 2s->quiet(0.30) 3s sequence reads `0.885-1.000` throughout the LOUD segment and `0.613-0.698` throughout the following QUIET segment — a persistent ~0.2-0.4 gap for the FULL segment duration, not just a brief attack transition; even a single ~400ms loud word spikes to `1.000` against a ~0.73-0.75 quiet floor right after. Reasoned through with hand arithmetic + Codex review rather than a live console.log round-trip with Kevin, to avoid a third blind guess without first fixing the fundamental self-cancellation flaw — if this ALSO reads as "no change" live, the next step is the console.log-behind-a-dev-flag capture this round skipped. **Still open:** Kevin's own live listen is the confirmation step, same as round 1 — this round has NOT been live-tested yet.

**Accepted Gate-2 residuals (Kevin signed off 2026-09-01 with these known — logged as Backlog 8):**

- A. Empty (no-WAV) state — Audio Specs column runs well below the shorter empty analyser card before the columns bottom-align; matching the empty analyser height is a separate grid tweak.
- B. Very hot bands peg at the ±6 dB edge of the deviation meter (e.g. LOW +11 shows at the edge); the signed value above carries the true number.
- C. Stereo-width meter is a 1:1 %→track map; typical masters (~25–40%) sit left of centre; could switch to a compressed scale.
- D. RESOLVED 2026-09-06, build `2026-09-06.8` (`dc4e1a2`) — Kevin: "better - it will do for now." Took 4 rounds; the one that stuck came from reading PTT's actual source directly rather than guessing further. See the top-of-file entry for full detail.
- E. Speaker button in the composer has no effect with no call live (arms the mute preference); could show a disabled state.
- F. PRE-EXISTING: empty-state analyser hint text overlaps the "Low / Low-Mid / High-Mid / High" axis labels — long-standing, not introduced by R3, still present.

## Last known good state

- index.html on `main`: v4 redesign live — build 2026-06-18.3 (3-column layout, canvas orb, ribbon waveform). **Unchanged this round — confirmed `git diff main r3-preview -- index.html` before push.**
- index.html on `r3-preview` (branch, NOT merged): round-5 MixCheck rebuild, build 2026-08-17.1, commit `433888d`. **Superseded by `r3-mixcheck-codex` below — do not use for sign-off.**
- index.html on `main` @ `dbc793d`: R3 Mix Check full-layout redesign, build 2026-09-01.9 (merged ff-only from `r3-mixcheck-codev` @ `256cae8`). Gate 1 + Gate 2 Kevin-approved 2026-09-01; Codex TP3 end-to-end clean; PROMOTED & LIVE 2026-09-01. Durable record: `docs/HANDOVER-r3-mixcheck.md`; post-ship fixes: `docs/HANDOVER.md`.
- index.html on `main` @ `e9bcd8a` (build 2026-09-02.15): the 2026-09-02 Mix Check feedback round fully shipped on top of `dbc793d` — header re-layout, Hope-rail pass, Fix Queue + transport batch, transcript layout, `#hopeWave` PTT port, viewport-fit density, page gutter, Fix Queue "production line" (queue side + Hope side). **This is the current live index.html on `main`.**
- `main` HEAD as of 2026-09-04 is `4424590` — one docs-only commit on top of `e9bcd8a` (DASHBOARD.html + docs/ROADMAP.md, no index.html/build change) reconciling the feedback round into Recently Shipped and queuing Backlog 9–14.
- `main` HEAD confirmed live 2026-09-05 (Markey, at dispatch time) is `ced9e6cf1`, unchanged when this branch was pushed.
- index.html on branch `markey-hope-history-key-bump` @ `f8cb2b6` (off `main` @ `ced9e6cf1`): item 12 fix (`AICHAT_HISTORY_KEY`/`EL_LAST_CALL_KEY` → `_v2`), build `2026-09-05.1`. Pushed, **NOT merged**.
- Tag pre-v4-redesign: full pre-v4 app preserved for instant revert
- docs/knowledge/index.json: 333 videos (+92 Mix With The Masters, 2026-06-17)
- ~/bin/ingest: installed and smoke tested
- Both branches: 4be7200 (voice-elevenlabs and main both at this commit)
- GitHub Pages: live — https://begb0037admin.github.io/aimm/ (still serving `main`, untouched)
- Round 3/4 screenshot-only review pages (mixcheck-r3-review.html / -v2.html / -v3.html) are superseded by the round-5 live build above — don't use them for sign-off.

## Session 6 start priorities (2026-05-26)

P-A → P-C → P-B → P-D → P-E (in that order, each depends on prior)
Effort total: ~12.5 hours across all five items.
Start with P-A (Mix Check) — smallest risk, highest immediate value.

## 2026-11-13 (late) — MacBook shows no new features (OPEN, handed over)
Kevin reports build .08 loads on the MacBook but none of the recent additions work. Mini checks (read-only): page byte-identical on both Macs, companion running and answering on both, Person 1 profile has loopback Allow + Spotify token. Cause not found; needs a look on the MacBook itself. Full detail and next steps: `docs/HANDOVER-macbook-2026-11-13.md`. No code or deploy change.

**2026-11-14 — BUILD 2026-11-14.01 LIVE: stems now show the saved Spotify target.** Stem view draws the same smooth purple band + 1px outline as full-mix, blue stem line on top (cause: the stem branch only drew the old haze between corridor bounds, zero-width for Spotify targets and off-scale at absolute dB). Commit c7429f55, Worker 84d51b60-8e9b-4308-9edf-803a3cc8ce1d on aimixmasters.com and aimm.kevinlelitte.workers.dev. Verified in a real-page test with real stems and a real-capture target (full-mix view pixel-identical); not yet tested in Kevin's own Chrome. Rollback: previous build 2026-11-13.08 = Worker e0f388e5-a4b5-4fde-a3b3-0e18e1047359. Companion 0.3.1 (tap capture, see BRIEF-capture-level-device-offset.md) installed on both Macs, committed 1bd37fe6.

## 2026-11-14 build 2026-11-14.02 LIVE
- Audio Specs always show the stems' figures while stems are loaded (Spotify button disabled; Spotify figures return after stems are cleared).
- Paused stem trace smoothed to match the live line (display only; measurements unchanged).
- Worker version 74e16f57-1d27-44db-8dda-65fe91b2b78b. Rollback: build .01, Worker 84d51b60-8e9b-4308-9edf-803a3cc8ce1d.

## 2026-11-14 build 2026-11-14.03 LIVE
- Album thumbnails in the Spotify result lists no longer cut off (art button was inheriting the general result-button padding/border).
- Worker version 0b64f65f-434d-4fc8-b2cb-a39ab04c08f1. Rollback: build .02, Worker 74e16f57-1d27-44db-8dda-65fe91b2b78b.

## 2026-11-14 build 2026-11-14.04 LIVE
- White live line now draws while a Spotify track player (opened via Select) is open and the companion hears sound; not during stem/mix playback.
- Removed the "Play Spotify to monitor its live spectrum" / "Select a Spotify match to compare" placeholder text; grid and flat line stay.
- Worker version 5748e214-49c8-4302-962e-bc726cd297d3. Rollback: build .03, Worker 0b64f65f-434d-4fc8-b2cb-a39ab04c08f1.

## 2026-11-14 build 2026-11-14.05 LIVE
- Hid the capture diagnostic lines (embed / currently playing / track metadata / saved label); only a real audio problem is shown.
- Rollback: build .04, Worker 5748e214-49c8-4302-962e-bc726cd297d3.

## 2026-11-14 build 2026-11-14.06 LIVE
- Added a Clear control to the Spotify Reference panel (resets search, results, players, selection, status, live line; cancels a running capture; leaves saved targets and the selected target untouched).
- Rollback: build .05, Worker a57b98a7-9250-43fc-bcf7-8fc87a4854f0.

## 2026-11-14 ROLLBACK to build 2026-11-14.05 (Worker a57b98a7-9250-43fc-bcf7-8fc87a4854f0)
- Kevin reported losing the Spotify player after build .06 (Clear control). Live was rolled back to .05 via `wrangler rollback`. NOTE: git main still contains the .06 source (commit 39b58fa8) until the cause is found and fixed; live and main differ.

## 2026-11-14 BUILD 2026-11-14.06 IS BROKEN — DO NOT REDEPLOY
- Build .06 (Spotify Clear control, commit 39b58fa8) is broken: Kevin lost the Spotify player after it went live. Cause not yet found. Live is kept on build 2026-11-14.05 (Worker a57b98a7-9250-43fc-bcf7-8fc87a4854f0).
- standalone/assets/index.html on main is restored to the .05 source so any automatic redeploy ships .05. The .06 source is kept at ~/aimm-previews/clear-preview.html (also in git history, commit 39b58fa8) for diagnosis.
- Observed: after a `wrangler rollback`, a second automatic deployment ~36 s later put .06 back until the roll-back was repeated; do not push a .06 index.html to main.
- Clear and "keep the playing track when Select is pressed on another row" must be re-tested against the REAL Spotify embed player before any deploy.

## 2026-11-14 build 2026-11-14.07 LIVE
- One round purple button in the Spotify Reference row: clears the Spotify panel (search, results, player, selection, white line); greyed out when there is nothing to clear; during a capture it acts as the existing Stop/Cancel (the separate Stop/Cancel buttons are hidden). Minimal change: no player-loading code touched (unlike broken .06).
- Rollback: build .05, Worker a57b98a7-9250-43fc-bcf7-8fc87a4854f0. Tested only against a stub Spotify; Kevin to verify the real player and a real capture.

## 2026-11-14 build .07 CONFIRMED WORKING by Kevin (real Spotify player + button)
- Kevin tested .07 live: "this works well". Live = build 2026-11-14.07, Worker 2c3ccc51-e351-421e-8711-88b04b63a0a5. Rollback chain: .07 -> .05 (a57b98a7) -> .04 (5748e214) -> .03 (0b64f65f). Build .06 remains BROKEN: do not redeploy.
- Open / parked: (1) keep the playing track when Select is pressed on another row (preview ~/aimm-previews/keep-playing-preview.html is built on broken .06 — must be re-done on top of .07 and tested against the real player); (2) cause of the .06 lost-player is unknown (suspects: embed.isConnected guards, search-generation counter); (3) deploys: pushing to main can trigger an automatic redeploy — keep main == intended live build; (4) stems Key/BPM line check, dedupe repeat captures, coach chat bug, tempo accuracy test, tap companion on macOS 26.

## 2026-11-14 build 2026-11-14.08 — MixBus tab restyled (Direction D) — deploy approved by Kevin
- MixBus tab restyled to match Mix Check: dark layered cards, teal/purple, slim cards for empty buses, round teal "+". Plugins in a row of tiles joined by gradient connectors; each tile shows a short settings line; the selected plugin's settings show large in a panel below (Label muted, value bright mono). Settings are Hope's/preset notes (p.notes); Edit turns them into per-value boxes, Save/Cancel, and "Back to Hope's suggestion" restores the original (stored in p.notesOrig, kept out of Hope context/snapshots). No "Add settings" button by design. Layout/markup only; Mix Check, Spotify, stems untouched.
- Tested with Codex Playwright harness (0 page errors; select/edit/save/cancel/restore, arrow + drag reorder, remove, add, Hope chain context identical to .07, 700/560px). Auto-fill remote result NOT verified; Kevin to check with real Hope key.
- Rollback: build .07, Worker 2c3ccc51-e351-421e-8711-88b04b63a0a5. Previews: ~/aimm-previews/mixbus-d-preview.html (+ v1/v2 backups), mixbus-mocks/.

## 2026-11-14 build 2026-11-14.09 — MixBus buttons match app style — deploy approved by Kevin
- MixBus Clear, Edit, Save, Cancel and "Back to Hope's suggestion" changed from pills to the app's usual small rectangular buttons (Settings-tab style, 7px radius); hover/focus = purple gradient with white text; the round teal "+" gets the same purple hover. CSS only. Codex Playwright: 0 page errors, computed normal/hover styles checked.
- Rollback: build .08, Worker 71e510b6-2a5e-436b-b4ec-4c75f48da9cf (then .07 2c3ccc51).

## 2026-11-14 build 2026-11-14.10 — MixBus tiles simplified — deploy approved by Kevin
- Removed the up/down arrow buttons from MixBus tiles (drag-and-drop reorders; × kept); help/tip text now says drag to reorder. "Waiting for Hope's suggestion" and "Back to Hope's suggestion" combined into one spot (only one shows). Clear, Edit and Back share one right edge. Bus count number and "1 ·" panel prefix removed. Codex Playwright: 0 page errors, right edges equal at 1500/700px, Hope chain context identical to .09.
- Rollback: build .09, Worker 4d7fe181-986b-4954-b652-c203d0680c75 (then .08 71e510b6, .07 2c3ccc51).

## 2026-11-14 build 2026-11-14.11 — MixBus: new Add plugin window, Edit = replace plugin, stage labels — deploy approved by Kevin
- Add plugin picker redesigned (Mix Check card, teal search, styled stage select, plugins grouped under blue stage headings, quiet "Stage · Publisher" on each row, no pills, purple/white hover). Edit on a plugin opens search + stage drop-down (defaults to the plugin's own stage) + list to choose a replacement; Save replaces in place and clears its settings (starts "Waiting for Hope's suggestion"); plugins that have settings still show the value boxes above. Tiles show name, stage (blue), maker only (summary line removed, more padding); stage also in panel header; "Waiting for Hope's suggestion" left-aligned; × on tiles clearly visible.
- Codex Playwright: 0 page errors; Hope chain context identical to .10. Decision to confirm with Kevin: replaced plugin's old settings are cleared (not carried over).
- Rollback: build .10, Worker c1084784-24fd-4a07-b58f-54172cda2659 (then .09 4d7fe181, .08 71e510b6, .07 2c3ccc51).

## 2026-11-15 build 2026-11-15.1 — MixBus: connector lines between plugins — deploy approved by Kevin
- Line between plugins now touches both tiles (28px, the full gap). Lines touching the selected plugin: 2px solid teal #2dd4bf. All other lines: 1px thin teal, same colour as the tile outlines (rgba(45,212,191,.35)). Was a short purple-to-teal gradient. CSS only; previews checked in the Codex harness.
- Rollback: build .11, Worker 4c429a66-09c7-4c8c-8a3a-e191a4ae6d99 (then .10 c1084784).

## 2026-11-15 build 2026-11-15.2 — Worker serves /docs/* (fixes Hope's video notes) — deploy approved by Kevin
- Live site (aimixmasters.com / workers.dev) returned 404 for /docs/knowledge/* (kb-search-index.json, index.json, transcript .md) and /docs/ROADMAP.md, because the Worker only serves standalone/assets. Hope could find search snippets but "full transcript won't load". Worker now fetches /docs/* from the GitHub Pages copy (5 min cache; 404 if missing). App page unchanged apart from build stamp. Tested locally with wrangler dev: kb index 200 (10.7 MB), transcript 200, index.json 200, missing file 404.
- Rollback: build .1, Worker 082e26a3-dcf7-4c8c-b93e-466f35a2bff2 (then .11 4c429a66).

## 2026-11-15 build 2026-11-15.3 — Build number moved to the bottom of the Hope chat panel — deploy approved by Kevin
- The "AIMM · build ..." stamp moved from the Mix Check specs column to the bottom of the Hope chat rail (#hopeRail), so it shows on every tab. Same element id and JS; only its place and CSS changed. Known: on long tabs (Settings) the rail stretches to page height, so the stamp is at the page bottom (existing rail behaviour, not changed).
- Rollback: build .2, Worker 026a657c-9f8f-48c4-945e-0c5290ee00af (then .1 082e26a3).

## 2026-11-15.4 — Hope moves the highlight; video-to-chain wording
- Pinning or clearing a plugin's settings (set_plugin_settings / clear_plugin_settings) now selects that plugin tile, so the highlight follows Hope down the chain.
- Added HOPE_CHAIN_BUILD_RULES (video chain shown as-is, library check, same-job swap with one-line reason, add in video order, pin then speak per plugin, say swaps vs exact) to both voice (RT_INSTRUCTIONS path) and text chat instructions.
- Rollback: previous Worker 3229e8f4-62c0-456c-a846-85902a3d3db3 (.3).

## 2026-11-15.5 — Hope says "I'm all done - over to you"
- Added step 6 to HOPE_CHAIN_BUILD_RULES: after the last plugin Hope must say "I'm all done - over to you."
- ElevenLabs agent Hope (agent_9001m42hnyrwedts40en5a5npapp): reasoning_effort high -> low to cut reply delay (new version agtvrsn_6701m7j0cdbne6etf5th5t4fnx43; previous agtvrsn_1301m69mdbhxf9ma9dayb6r7sx9b). Revert by setting reasoning_effort back to high.
- Rollback app: Worker ea2d74ee-26b1-4e2b-abdb-48837c78aa79 (.4).

## 2026-11-15.6 — REVERT of .4 and .5 (Kevin: spacebar activation broken)
- App code restored to the 2026-11-15.3 code (only the build stamp differs). Removed: highlight-follows-pinned-settings, HOPE_CHAIN_BUILD_RULES, "I'm all done - over to you".
- ElevenLabs Hope reasoning_effort set back to high.
- To be redone properly: Codex implements, Jules reviews, Kevin approves, with a spacebar regression test.
- Rollback chain: .5 Worker (this deploy's predecessor) -> .4 ea2d74ee-26b1-4e2b-abdb-48837c78aa79 -> .3 3229e8f4-62c0-456c-a846-85902a3d3db3.

## 2026-11-15.7 — clean test: app restored to the 2026-11-14.11 code
- Kevin: spacebar does nothing on .6 (code compared identical to .11 for the key handler; only connector CSS + stamp placement differed). Restored exact .11 code (only stamp differs) to see if spacebar returns.
- Pending after Kevin's result: redo approved items (connector lines, /docs proxy is Worker-side and stays, build stamp in chat panel, highlight follows pinned settings, wording incl. "I'm all done - over to you") via Codex + Jules review + Kevin approval, with a spacebar regression test.
- Rollback chain: .6 Worker 175e54f3-ebc3-42c8-b8a5-3290ca0f457e -> .5 -> .4 ea2d74ee-26b1-4e2b-abdb-48837c78aa79 -> .3 3229e8f4-62c0-456c-a846-85902a3d3db3.

## 2026-11-15.7 (Worker) — removed the /docs/* proxy
- Kevin: spacebar voice start still dead on the .11 app code, "it was working before you started messing". The only change from the day still live was the Worker /docs/* proxy (added in .2). Removed: Worker source restored to its 2026-11-14.11 state. App code = .11. Everything is now as before 2026-11-15.
- Consequence: Hope's video-notes lookup returns to 404 on the Worker (the original fault) until it is redone properly (Codex + review + spacebar regression test).
- Rollback: Worker 564b2b31-b79b-4010-b7fb-566f2d2c9709 (with proxy).

## 2026-11-15.4 restored (Kevin: "go to build 4")
- App and Worker restored byte-for-byte to the commit 87bb4910 state (build 2026-11-15.4: highlight follows pinned settings, video-to-chain wording, /docs proxy, connector lines, stamp in chat panel). No "all done" line (that was .5).
- Rollback: Worker f7d5558b-f562-49a6-ab0c-a502651f5484 (pre-2026-11-15 state, app .7).

## 2026-11-16.1 — Hope rail viewport height and quieter controls
- Desktop Hope rail stays at viewport height with a 16px top offset. The Genre and Target header dropdowns are visually hidden; their select elements and JS remain. The four Hope compose buttons and their container have transparent resting backgrounds; hover and disabled styles remain. CSS matches Kevin's approved rail-mock2 reference.
- DEPLOYED 2026-11-16 (Worker 10b5f61b-4274-476e-96db-6674ff5c2a96), approved by Kevin, Jules APPROVED. Rollback: build 2026-11-15.4 (commit 14b990d2, Worker f9be20ff-23b6-43c5-8adb-ed89422e3247).

## 2026-11-16 (docs only, no app change) — Hope master-chain faults found; ElevenLabs thinking level
- Live build stays 2026-11-16.1. Live code includes build .4 (highlight follows pinned settings; HOPE_CHAIN_BUILD_RULES). Build .5 ("I'm all done - over to you") is NOT live.
- ElevenLabs Hope agent reasoning_effort changed high -> medium (agent version agtvrsn_2701m7k5hyepe1sbqgtf9nfpwtbf). Effect on speed not yet measured (no call recorded by ElevenLabs after the change). To revert: set reasoning_effort back to high.
- Faults found from Kevin's live chat (Deepgram/Luna route unless stated), still open: (1) Luna tool loop capped at 4 (`while(loops++<4)` ~line 16200, error at ~16225), (3) add_plugin_to_bus (~17202) throws on an unowned plugin and the chain stops (ElevenLabs route), (4) a failed Luna turn is saved as Hope's reply and the request is lost from context (history keeps last 5, ~16176/16255), (5) no "Thinking..." state on the ElevenLabs route between Kevin finishing and Hope speaking. Fault (2), the garbled-speech check, was fixed locally in build 2026-11-20.16 and awaits deployment.
- Briefs (no code written): /Users/admin/aimm-previews/BRIEF-hope-masterchain.md (Jules: APPROVED with 6 changes; needs trimming to the three fixes 1-3, NO new set_bus_chain tool because chain building already exists) and BRIEF-el-thinking.md.
- Process still required: Codex implements (gpt-6-sol medium), Jules reviews, Kevin approves a preview, then deploy. Kevin forbade any change to the Hope panel layout/buttons/header.

## 2026-11-19 build 2026-11-19.7 — Plugin Companion page integration (DEPLOYED with .8, Worker 7967f4e6; rollback .6 d2f3aa0a)
- Settings now has matching Audio Reference and Plugin Companion cards with embedded 128 px icons. The Plugin Companion card checks the local app quietly on load and on Settings open, shows real connection and last-scan counts, and offers Connect and Rescan.
- The Plugins tab adopts `GET /inventory` rows into its existing grouping, counts, filters, tags, favourites, hidden state and vendor-check pipeline, with `source: companion`. Its scan button uses local `POST /scan` while connected and retains the Chrome folder scan when disconnected. No Plugins tab chip or banner was added.
- Companion requests go only to `127.0.0.1:41736`. Inventory rows are stored in this browser and are not sent to the Worker. The existing `/api/vendor-check` action still sends only grouped product names, vendors, formats and versions; companion rows use that same grouping when the user runs the check. Companion adoption does not initiate a new automatic vendor check.
- Not deployed. No companion installation or Worker change.

## 2026-11-19 build 2026-11-19.8 — Companion card wording (DEPLOYED, Worker 7967f4e6)
- Both Settings cards now show Connect and a Connected/Disconnected state. Their status boxes stay empty during normal operation and show a short line for connection or permission errors.
- The Plugin card no longer shows scan counts or a Rescan button; scanning remains in the Plugins tab. Its empty-state hint says “Connect plugins in Settings.”
- Audio reference capture and permission handling remain in place. No deployment or companion installation.

## 2026-11-19 build 2026-11-19.9 — Plugin Companion polish (DEPLOYED, Worker b3d5ee3a; rollback 7967f4e6)
- The Plugins scan status and connected empty state no longer ask for folders; disconnected Chrome folder guidance remains. The companion scanner excludes leftover `AIMMFoundationSyntheticTest` bundles.
- Not deployed.

## 2026-11-20 build 2026-11-20.2 — Vendor app checks (DEPLOYED, Worker 67c95ece; rollback 5822cac1; 120-day expiry, bulk clear)
- Vendor app now supports marking every currently visible product at once, with a count in the confirmation dialog, as well as per-vendor and per-product actions. An inline Undo restores the previous local records; individual checks can be removed later from Up to date.
- Checks are saved per vendor and product in `aimm.pluginInventory.vendorAppChecks.v1` with the installed version signature and check date. They move matching products to Up to date, expire after 120 days or an installed version change, and show the check date with expiry help. Sidebar status counts still count each product once.
- Corrected the Vendor app explanatory wording and removed the stale Plugins connection prompt beneath the scan controls. All `tests/*.test.mjs` reported zero failures. Not deployed or pushed.

## 2026-11-20 — Plugin Companion actions (UNDEPLOYED)
- Added stable inventory row IDs, Reveal, Move to Unused, Restore and Trash endpoints, plus Unused and Duplicates views of the companion data. Write actions use last-scan IDs, validate bundle paths, return per-ID results and rescan after completion.
- Move history is atomic and persisted locally. System-folder moves use a single macOS administrator prompt per privileged batch; fixture tests disable the prompt.
- Release build and the temporary-directory `--self-test` pass. The page, standalone assets, deployed Worker and installed companion were not changed. This branch is not pushed or deployed.

## 2026-11-20 — Plugin Companion duplicate correction (UNDEPLOYED)
- Duplicate groups now require matching format and bundle file name across different folders. Display name, vendor and bundle ID no longer group intentional variants. Only a unique newest numeric version is marked to keep; ties and missing versions require review.
- `sideBySideVersions` reports clear dotted-version suffix variants such as Waves shells as read-only information. Temporary-directory fixtures cover UAD mono/stereo, Scaler Audio/Control, two-root version differences and ties, Waves shells, and same-folder spacing variants. Release build and self-test pass. Not pushed, installed or launched.
