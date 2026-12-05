# Plan: AIMM iPad app (separate from the browser version)

Status: PLAN ONLY. No code written. Written 5 Dec 2026 at Kevin's request.
Live site (aimixmasters.com) stays on build .85. The computer browser version is not changed.

## Why a separate app
- The iPad problem sits in the shared web page. Fixing it there risks the computer version, which Kevin is happy with.
- A separate iPad app has its own screens built for touch. The browser version cannot break.
- Decided 5 Dec 2026: build the iPad app first. Keep the code structured so the same app can run on the Mac later. Do not move the Mac off the browser until the iPad app is proven.

## What the app is
- A native iPad app (SwiftUI). Installed from TestFlight first, then the App Store or direct install if Kevin wants.
- First screens: Mix Check (Audio Specs, Spectral Balance, Spotify Reference) and Hope (the chat).
- Other tabs (Library, MixBus, Plugins, Community, Marketing, Settings): later phases. Not in the first build.

## What it reuses (no rewrite of the server)
- The existing Cloudflare Worker endpoints (for example the Hope AI route and the Spotify token route). The app calls these; it does not copy the web page layout.
- Sign-in: the same Cloudflare Access login as the live site. To be confirmed in the first spike.

## What it does not do
- The Mac companion apps (Audio Reference companion, plugin companion) stay on the Mac. The iPad cannot run them, so any feature that needs them is off on the iPad until a later plan.
- No phone version (phones are out of scope).
- No change to the live website or the computer browser version.

## Phases (each one shown to Kevin before the next)
1. Spike (small): a blank iPad app that signs in to Cloudflare Access and calls one Worker endpoint. Confirms the sign-in and the connection work.
2. Mix Check screens: Audio Specs, Spectral Balance, Spotify Reference. Preview on the iPad first.
3. Hope chat: scrolls the full height, message box and buttons always reachable, swipe as needed.
4. TestFlight build for Kevin's iPad (needs the paid Developer Program).
5. Later: other tabs, and a decision on the Mac app (one app for both, as discussed).

## Needs from Kevin before phase 1
- A free Apple Account (Kevin signs up; agents cannot). This is enough to install Xcode and run the app on Kevin's own iPad (phases 1 to 3).
- Install Xcode from the Mac App Store.
- Confirm the Apple ID to use and the app name (for example "AIMM").
- The paid Apple Developer Program (about $99 a year) is only needed for phase 4 (TestFlight) and any App Store release. Not needed before then.

## Risks
- Sign-in inside an app behaves differently from a browser. Tested in phase 1.
- Spotify playback: the Spotify player needs a logged-in Spotify session. Checked in phase 2.
- Two codebases (web and iPad) can drift. Mitigation: shared server endpoints, and a written list of which features are on each platform.

## Process
- Codex builds, through Jacob, as for other AIMM builds. Jules reviews design. Markey reviews anything in Hope's voice/chat logic.
- Nothing is merged to main, deployed or sent to TestFlight without Kevin's yes.
