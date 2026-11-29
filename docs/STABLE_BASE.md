# AIMM stable base build

**Stable base: build 2026-11-23.82** (declared by Kevin, 29 Nov 2026). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it. Earlier stable bases (.81, .80, .78, .74, .69, .65) are kept below.

## What is pinned (build .82)

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.82` (commit 3ac26c01 on main) |
| Worker `aimm` (the site) | version 35860579-f96c-49ec-8fbe-396e51fe78de |
| Worker `aimm-proxy` (relay) | version 75364b20 (unchanged since .71) |
| Hope Primary agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn (unchanged since .74) |
| Hope Backup agent_2601kqm4g7txfsvv0pkvpe02389p | same prompt as Primary (16,359 chars), 85 tools; relay only |
| Audio Reference Companion app | no change needed for .82 |
| Tests | 344 Node tests pass |

## What .82 added
The "Disconnect Spotify?" confirm bar sits on its own row: one-line label, Disconnect and Cancel fully visible, nothing squeezed.

## How to go back to .82
Site: `git checkout stable-2026-11-23.82` then `cd standalone && npx -y wrangler@4.161.0 deploy`, or `wrangler rollback <version id>`. Hope: nothing changed since .74.
---

# Previous stable base: build .81

Stable base .81 (declared 29 Nov 2026): Audio Specs fill while a Spotify song plays. Tag `stable-2026-11-23.81`, site version 4aadef4b-c874-4151-a2ad-c189771db02d, 342 tests. Roll back with `git checkout stable-2026-11-23.81` then deploy, or `wrangler rollback 4aadef4b-c874-4151-a2ad-c189771db02d`.
---

# Previous stable base: build .80

**Stable base: build 2026-11-23.80** (declared by Kevin, 28 Nov 2026, after he tested it live). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it. Earlier stable bases (.78, .74, .69, .65) are kept below.

## What is pinned (build .80)

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.80` (commit 829d9970 on main) |
| Worker `aimm` (the site) | version 25a146c0-1bd6-4d3c-aeac-95d8b6efe279 |
| Worker `aimm-proxy` (relay) | version 75364b20 (unchanged since .71) |
| Hope Primary agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn (unchanged since .74) |
| Hope Backup agent_2601kqm4g7txfsvv0pkvpe02389p | same prompt as Primary (16,359 chars), 85 tools; relay only |
| Tests | 337 Node tests pass |

## What .79 and .80 added
.79: icons sit beside the label (one row) on Open Spotify, Top up, Account, vendor source links and Added in Plugin Tag Manager. .80: in Spotify Reference "Pick it from a list", the next song plays by itself and stops at the end of the list (Kevin confirmed it works live).

## How to go back to .80
Site: `git checkout stable-2026-11-23.80` then `cd standalone && npx -y wrangler@4.161.0 deploy`, or `wrangler rollback <version id>`. Hope: nothing changed since .74.

---

# Previous stable base: build .78

**Stable base: build 2026-11-23.78** (declared by Kevin, 28 Nov 2026). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it. Earlier stable bases (.74, .69, .65) are kept below.

## What is pinned (build .78)

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.78` (commit f3667221 on main) |
| Worker `aimm` (the site) | version 8f6e81a3-5f56-4650-ab93-69feb4d1b8e8 |
| Worker `aimm-proxy` (relay) | version 75364b20 (unchanged since .71) |
| Hope Primary agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn (unchanged since .74) |
| Hope Backup agent_2601kqm4g7txfsvv0pkvpe02389p | same prompt as Primary (16,359 chars), 85 tools; relay only |
| Tests | 327 Node tests pass |

## What .75 to .78 added
One button per companion card (lit green Connected, grey Connect with white text) on Plugin companion and Audio reference; Installer hub and Website buttons on Plugins cards are one row tall; Website is a clear grey button; both have a visible hover.

## How to go back to .78
Site: `git checkout stable-2026-11-23.78` then `cd standalone && npx -y wrangler@4.161.0 deploy`, or `wrangler rollback <version id>`. Hope: nothing changed since .74.

---

# Previous stable base: build .74

**Stable base: build 2026-11-23.74** (declared by Kevin, 27 Nov 2026). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it. The previous stable bases (.69 and .65) are kept below.

## What is pinned (build .74)

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.74` (commit 3a477f68 on main) |
| Worker `aimm` (the site) | version e3ea6d8c-28d5-4000-8df9-9dc08b40aa6e |
| Worker `aimm-proxy` (relay) | version 75364b20 (unchanged since .71) |
| Hope Primary agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_5801m8fe8fdbegdbbj0gkcrsyqmn |
| Hope Backup agent_2601kqm4g7txfsvv0pkvpe02389p | same prompt as Primary (16,359 chars), 85 tools; relay only |
| Tests | 319 Node tests pass |

## What .70 to .74 added
UAD licence fix (unowned UAD plug-ins no longer shown as owned), one consistent publisher spelling with capitals everywhere, and "I bought the UAD ..." by voice (central owned list in R2, tools uad_find and uad_set_owned on both brains).

## How to go back to .74
Site: `git checkout stable-2026-11-23.74` then `cd standalone && npx -y wrangler@4.161.0 deploy`, or `wrangler rollback <version id>`. Hope: restore the pinned Primary version; the Backup matches it.

---

# Previous stable base: build .69

**Stable base: build 2026-11-23.69** (declared by Kevin, 26 Nov 2026, after live tests). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it. The previous stable base, build .65, is kept below.

## What is pinned (build .69)

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.69` (commit 7d660ba7 on main) |
| Worker `aimm` (the site) | version e59324e7-42c8-4d6e-8f6f-d4605f4eaef3 |
| Worker `aimm-proxy` (search and Hope relay) | version 696ce5e2-cd2a-4d89-ac2f-7d5c5023274c |
| Hope Primary agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_4701m8bxhhane90s0ry1zhpagmst |
| Hope Backup agent_2601kqm4g7txfsvv0pkvpe02389p (other ElevenLabs account) | same prompt as Primary (15,812 chars), 85 tools; reachable only through the relay |
| Secrets | HOPE_INTERNAL_TOKEN on both Workers, YOUTUBE_API_KEY on aimm-proxy (values never stored in the repo) |
| Tests | 295 Node tests pass |

## What .66 to .69 added
Channels through the official YouTube Data API (spoken names, right-channel choice, Library-first), Hope opens a channel in the Playlist, shows her picks and adds several videos, the Deepgram (Luna) route now sends every tool (was cut at 39), token-free same-origin Hope routes, backup Hope brain matched to the primary.

## Tested live on .69 (26 Nov 2026)
Open a channel by spoken name on Deepgram, ElevenLabs Primary and ElevenLabs Backup; her picks; add several videos; paste a channel into the Playlist search bar; Fix Queue walkthrough and skip on Deepgram (two real fixes from a six-stem mix). Everything on the .69 test list passed.

## Known limits
Hope can only browse a channel's newest 22 videos; she cannot read the Library herself to confirm an add.

## How to go back to it
1. Site: `git checkout stable-2026-11-23.69` then `cd standalone && npx -y wrangler@4.161.0 deploy`, or `npx -y wrangler@4.161.0 rollback <version id>`.
2. Relay: same from `worker/`.
3. Hope: restore the pinned version of the Primary in ElevenLabs. The Backup's old state is saved in docs/handover-assets/hope-backup-agent-rollback/.

---

# Previous stable base: build .65

**Stable base: build 2026-11-23.65** (declared by Kevin, 26 Nov 2026). Treat this as the known-good starting point. Anything new is built on top of it, and if something breaks we can return to it.

## What is pinned

| Part | Pinned to |
|---|---|
| Git tag | `stable-2026-11-23.65` (commit bd49ba03 on main) |
| Worker `aimm` (the site) | version e6ce7eab-3fbd-4451-b163-71e9619534cc |
| Worker `aimm-proxy` (search and Hope relay) | version c3d127cc-7f33-4b04-9d26-40b498644160 |
| ElevenLabs Hope agent_9001m42hnyrwedts40en5a5npapp | published version agtvrsn_3801m89zt4h5f19r3np4gma2dhqs |
| Secrets | HOPE_INTERNAL_TOKEN set on both Workers (values never stored in the repo) |
| Tests | 277 Node tests pass |

## What is in it (builds .48 to .65)
Hope as a conversation (Fix Queue walkthrough, personality, undo and skip tools), icon-only chat actions (star, play and stop, copy), Notes Play and one Favourites panel, Fix Queue redesign (list left, "Analysis" text right, tick and cross per row), Stem mix redesign, one shared play and pause transporter in both places, stem auto-labelling (Vocals, Drums, Bass, Guitar, Keys, Other), the token-free Analysis route (`/api/hope-explain`).

## How to go back to it
1. Site: `git checkout stable-2026-11-23.65` then `cd standalone && npx -y wrangler@4.161.0 deploy`. Or roll the Worker back to the pinned version id with `npx -y wrangler@4.161.0 rollback <version id>`.
2. Relay: same for `worker/` and aimm-proxy.
3. Hope: in ElevenLabs, restore the pinned version of the agent (agents version history on the main branch).

## Rules for changes on top of the base
- Work on a branch from the tag, ask Kevin before anything goes live, and re-run the 277 tests.
- When a newer build is declared stable, add a new tag and update this file; do not delete old tags.
