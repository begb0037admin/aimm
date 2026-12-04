# Plan: iPad layout, installable app, one installer (recorded 4 Dec 2026)

Status: PLAN ONLY. Nothing built yet except where noted. Kevin asked to record this on 4 Dec 2026.
Live at time of writing: build .82. Build .85 (freeze Audio Specs on tab change) is built, not deployed.

## 1. iPad layout (STARTING NOW)
Problem: on an iPad AIMM does not adapt like it does on a monitor. It was built for desktop and mouse.
- iPad width differs from a desktop.
- Touch has no hover. Hover pills and small click targets do not work.
Fix: a responsive and touch pass. Bigger tap areas, layouts that adapt, no hover-only controls.
Size: small to medium. Run as a normal build: Codex via Jacob, preview first, test at iPad sizes.

## 2. Making it an installable app, in steps (NEXT, recorded)
- Step A, web app install (small): "Add to Home Screen" on iPad; "Add to Dock" on Mac. Icon plus full-screen window. Needs a web manifest, icons, and a check that Cloudflare Access login works inside it. No Apple review.
- Step B, real Mac app (medium): wrap the dashboard in an app window. Needs an Apple Developer account (about $99 a year) so it installs without warnings.
- Step C, real iPad app (medium): same wrapper idea, shipped by TestFlight. Same Apple account.

## 3. One installer with the companions (NEXT, recorded)
- Mac: one installer can put in the Audio Reference companion, the plugin companion, and the dashboard app together. Medium work. Needs Apple Developer ID signing and notarization.
- iPad: companions are Mac helper apps (127.0.0.1:41735 etc.). An iPad cannot run them. The iPad would be the dashboard only; features that need the companions will not work there.
- Open question, untested: how iPad Safari handles the dashboard calling a local companion. A native Mac app would avoid it.

## Not an option
Claude-powered artifacts (claude.com/resources/articles/claude-powered-artifacts): small apps hosted in the Claude app, per-user Claude account. Does not fit AIMM (Worker, Cloudflare Access, Spotify, Hope voice, companions). Page is from mid-2025 and says nothing about Mac companions or installing.

## Order Kevin agreed
1. iPad layout. 2. Home-screen install (Step A). 3. Mac app plus one installer (Steps B and 3).
