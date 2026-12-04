# AIMM iPad layout: design spec (Step 2, UI_CHANGE_PROCESS.md)

**Status:** FINAL FOR CODEX. Kevin decided Q1 to Q5 (see Decisions). Ready for Codex via Jacob. Not implemented. Not committed.
**Designed by:** Jules. **Implemented by:** Codex only, routed through Jacob (steps 3 to 9). **Accountable lead:** Cat (docs/CLAUDE.md, step 0).
**Request (Kevin, 4 Dec 2026):** AIMM adapts to a computer screen but does not feel right on an iPad. Make it work on an iPad.
**Build reviewed:** `standalone/assets/index.html`, stamp `2026-11-23.85` (local main checkout). The live site was not checked, because Cloudflare Access blocks an agent check.

## What was checked, and how

- Rendered a copy of the file in headless Chrome at 768, 820, 1024, 1180 and 1440 px wide. Empty state only: no mix loaded, no Spotify, no sign-in. Screenshots are in `/private/tmp/claude-501/-Users-admin/4cafa38d-7fc9-40a3-adf8-57b3affa9715/scratchpad/ipad-render/` (w768.png, w820.png, w1024.png, w1180.png, w1440.png).
- Read the CSS breakpoints: 1023/1024 (layout switch and Hope rail), 839 px strip width (tabs go icon-only), 720 and 560 (type and stacking).
- **Not checked:** real touch behaviour, hover and pointer media on an iPad, Safari, and Hope during a live call. These need an iPad or iPad-emulated preview before sign-off. Touch rules below are read from the CSS, not from a device.

## What is wrong today (measured)

1. **Tabs lose their labels** from 768 to 1180 px. The seven tabs show icons only. At 1440 they show labels.
2. **Hope is hidden at 768 and 820.** It is an overlay. I found no always-visible control that opens it at these widths. The code opens it from internal paths only, such as the composer focus path. Confirm this on the preview.
3. **At 1024 and 1180, Hope takes a fixed 380 px column.** Mix Check is left with about 596 px at 1024 and 752 px at 1180. At 1024 the Spectral Balance card is only 280 px wide. Its Capture button runs under the Hope column, and the stop button is hidden. At 1180 the legend clips ("Saved targe").
4. **Hover-only detail.** About 215 lines in the file use `:hover`. Each needs a tap equivalent on touch.

## Breakpoint plan (proposed)

| Width (px) | Device case | Tabs | Hope | Mix Check |
|---|---|---|---|---|
| 1440 and up | Desktop | Unchanged (labels, one row) | Unchanged docked column | Unchanged |
| 1280 to 1439 | Laptop | Labels, one row | Docked column, as today (1280 breakpoint, DECIDED Q3) | Unchanged |
| 1180 and 1024 | iPad landscape | Labels, one row | Closed by default. Labelled header button opens it as an overlay (DECIDED Q1) | Full width (two columns: Audio Specs and Spectral Balance) |
| 820 and 768 | iPad portrait | Labels, two rows of 4 then 3 | Closed by default. Labelled button opens it as an overlay (DECIDED Q1) | Single column |

The 1280 breakpoint is decided (Q3). Codex must confirm by render that the Spotify row and the legend fit at 1280 when Hope is docked (checklist item 6).

## Area by area

- **Tabs bar (DECIDED Q2).** A labelled grid across the top, not the icon rail. Labels always show. Landscape: one row of seven labelled pills (the strip is about 990 px or more). Portrait: two rows, 4 then 3, equal widths, 48 px tall. The seven destinations never scroll sideways and never go icon-only.
- **Hope panel (DECIDED Q1).** Below 1280 it is an overlay, closed by default (width `min(86vw, 360px)`, as today). A visible "Hope" button in the header opens it. Close is a labelled button. Today's close control is a `⇥` glyph with only a tooltip. The Hope internals (composer, orb, transcript, styling) are Markey's and do not change under this spec. Markey must review any edit to the open or close control.
- **Mix Check order.** Head, transport (Mixing, Mastering, Stem Splitter and the drop zone), Audio Specs, Spectral Balance (Saved Targets, Spotify Reference, legend, canvas), then the Fix queue. The order does not change. Below 1280 the Hope column is gone, so the existing two-column block (Audio Specs left, Spectral Balance right) returns at 1024 and 1180. Single column stays at 768 and 820.
- **Spotify Reference.** Identity row, then search full width, then Capture and stop as two full-width buttons of 52 px height. This extends the existing 720 px rule. At 1024 and 1180, with Hope as an overlay, the single row should fit (confirm by render).
- **Audio Specs.** Keep the 2-column tiles. No change to labels or boxes.

## Touch rules

- No action works only on hover. Every hover style has a tap or selected state. Keep the existing `(hover:hover)` gate for hover-only colour changes.
- Hit area is at least 44 by 44 CSS px for every control. Padding can make a small glyph reach this size. Applies to: tabs, Mixing and Mastering and Stem pills, Saved Targets `+` and delete, the Hope button, the Hope close, Capture and stop.
- No icon is the only label of a control. Tabs get visible labels. A glyph-only control needs a visible text label or a visible name.
- No double-tap, press-and-hold, or drag as the only way to do something.

## Type and spacing

- **Headings.** Use the section-title token, `--aimm-section-title-size`: 20 px, and 18 px at 560 px wide. Audio Specs and Spectral Balance use this token. Do not add a new heading size. DECIDED Q4: the site-wide 20 px and 18 px apply; the design standard is corrected to match.
- **Other text.** Keep the existing sizes (13 px labels, 14 px supporting text). Do not add sizes.
- **Gutter.** Keep `--gutter` at 16 px. Keep the card padding at each breakpoint.
- **Room to breathe.** Check the wide (1440 and 1180) and narrow (768) renders before Kevin sees them. Nothing bunched, nothing clipped.

## Boxes and emoji

- No box, border or pill behind counts, arrows, icons or markers (UI_DESIGN_STANDARD, 21 Nov 2026). The "Coming soon" tag is a pill behind text. DECIDED Q5: it becomes plain text with no box.
- No emoji. Use only typographic glyphs already in the app (`★`, `×`, `✓`, `↑`, `↓`). Add none.

## Out of scope

- **Companions** (Audio Reference, Plugin companion). They run on `127.0.0.1` on a Mac, and an iPad cannot run them. The iPad shows the dashboard only. Companion features keep their existing "not connected" state. No change here.
- **Installable app.** "Add to Home Screen" and any Mac or iPad wrapper are the separate Steps A, B and C in `docs/PLAN-app-install-and-ipad.md`. Not part of this spec.
- **Hope internals** (Markey). No change to markup, styling or behaviour.
- **Other tabs** (Library, MixBus, Plugins, Community, Marketing, Settings). Each gets its own spec after the Mix Check shell is approved.
- **Cloudflare, Worker, Access and Wrangler config.** No change.

## Checklist for Codex (Jules checks each item)

1. Renders saved at 768x1024, 820x1180, 1024x768, 1180x820, 1280x800 and 1440x900.
2. No horizontal page scroll at any of these widths.
3. No element crosses its card edge (Capture, stop, legend, Saved Targets, Spotify row).
4. Tabs show labels at every width. One row at landscape; 4 then 3 at portrait.
5. Hope is closed by default below 1280. A labelled button opens it. A labelled close closes it. The composer is reachable on the 768 render.
6. At 1280 and above, the render matches the current 1440 render (no regression).
7. Mix Check order is head, transport, Audio Specs, Spectral Balance, Fix queue.
8. Every control has at least a 44 by 44 CSS px hit area.
9. Every hover style has a tap equivalent. The `(hover:hover)` gates are kept.
10. Section titles use `--aimm-section-title-size`. No new heading size is added.
11. No new box behind counts, arrows, icons or markers.
12. No emoji added. No glyph-only control.
13. Hope markup and styling are unchanged. The only Hope change is the open or close shell rule, and Markey has reviewed it.
14. `AIMM_BUILD` is bumped. Wrangler config is untouched.
15. Page syntax check passes, and `node --test tests/hope-web-search.test.mjs` passes (UI_CHANGE_PROCESS step 5).
16. Touch check is done on an iPad or iPad-emulated preview, and the device used is recorded.
17. Work starts from a fresh clone of origin/main on a new branch. No Claude agent runs git writes (UI_CHANGE_PROCESS, Rules).

## Decisions (Kevin, final)

- **Q1. DECIDED.** Between 1024 and 1279 px, Hope opens as a labelled overlay, not docked.
- **Q2. DECIDED.** On iPad, the tabs are a labelled grid across the top, not the icon rail.
- **Q3. DECIDED.** 1280 px is the breakpoint where Hope stays docked. Codex must confirm by render.
- **Q4. DECIDED.** Use the site-wide 20 px and 18 px section titles. The design standard gets corrected to match (see Next steps).
- **Q5. DECIDED.** "Coming soon" tags become plain text, no box.

## Next steps

1. Codex builds from this spec via Jacob, following UI_CHANGE_PROCESS.md steps 3 to 9. Markey reviews any Hope-shell change first.
2. Jules renders the built layout at 768, 820, 1024, 1180, 1280 and 1440 and checks it against the checklist before showing Kevin.
3. Correct `docs/UI_DESIGN_STANDARD.md` so the panel-heading sizes match Q4 (20 px desktop, 18 px at 560 px). Pending.
4. When shipped, update `docs/CLAUDE.md` (it still says "Desktop-only layout") and `DASHBOARD.html`, and close the iPad item in `docs/PLAN-app-install-and-ipad.md`.
