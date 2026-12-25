# MixBus vendor and preset fixes — 25 December 2026

Build 2026-12-25.1, companion 0.2.2. Vendor-first headings and secondary category labels; search, category and vendor filters intersect in Add and Edit. Expand/collapse indicators use plus/minus, not disclosure chevrons; navigation and transport icons remain unchanged.

Corrected exact IK T-RackS and SSL catalogue-to-folder and publisher aliases. Added Waves XPS, FabFilter FFP and standard AU/VST files in fixed user vendor directories; identified and added installed FabFilter Pro-Q 4 and Pro-MB to the picker. 14,686 locally indexed preset names across 208 products; no truncation. Native-only or embedded factory presets without readable local files are reported honestly, not invented. Never uploads audio or reads preset contents.

Verified on the real Mac companion and an isolated browser candidate: Soundtoys Decapitator 47, R-Vox 22 (BG Vocal), IK Saturator X 13, SSL Native Bus Compressor 2 30; vendor/category intersection and +/− bus toggles. Actual endpoints additionally confirmed Pro-Q 4 171 and Black Box Analog Design HG-2MS 75. Native safety self-tests 23 pass; new isolated fixture assertions pass; 382 Node tests on Mac: 379 pass, 3 skip, 0 fail. Companion origin restrictions preserved. Prior 0.2.1 app retained in rollback directory; no DAW changes. Cloud site build is the only live Worker updated by this release; Hope and proxy unchanged.

Current pre-change website rollback version: 1cc29687-728a-46d9-8a87-79d0ed85b611. Earlier approved 24 Dec release version: bdcbcd05-7263-482f-8c33-81374aa31245. The prior source commit is 1beb1e3e69ac25957e6bcfd5692aaa28e36dba17. Cloudflare Access policy remains unchanged.
