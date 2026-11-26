# video_044 — Let's design Cloudflare Workers (one deploy, six chapters)
Source: https://www.instagram.com/reel/DehPwe1MY27/ · 151.28s · 30 fps
Sampling: 8 contact sheets at 1 fps + 15 frame_strip close-ups (11 at 30 fps, 4 at 15 fps; 600 frames, about 24 s frame by frame) + measure_frame on 7 frames. Internals of shots 7, 13 (before 92.3 s), 14 and 16 (after 134.6 s) come from the sheets only (est.).

## Summary
A system-design explainer in the video_019 mould. A 3D Cloudflare logo explodes into a labelled layer stack, then one deploy (`npx wrangler deploy`, hash 3f9a1c2e, user "Léa · Paris", room-42) is followed through six chapters named on a persistent rail: SHIP, REACH, RUN, WARM, DATA, ATTACK. Then a recap table and a follow/share CTA. It works because every abstract claim gets one concrete, measurable picture (a stopwatch to 0.25 s, three IP tags merging, VM rows stripped away, "1 in 10,000"), and the same payload appears in every scene.

## A. Typography
- **Caption:** house face and position, centre at **0.186–0.191 H** (measured f600, f2160, f3330). Dark: active ~#F8F8F8, prior **#606060–#686868** (measured). Light: prior ~#888888 (measured f2580), pale-blue keyword box (CAP-LIGHT-BG-INVERT). Keyword box on almost every phrase.
- **Rail:** tiny mono uppercase chapter names at **y 538–599 (0.28–0.31 H)** (measured), grey #686868 with the active chapter in **orange #E85818** (measured) and an orange progress hairline.
- **Stage type:** mono throughout (IATA codes, IPs, hashes, timers). Big stat numerals are bold sans ("330+", "10 in 10,000"). Redrawn UIs (VS Code-like editor, Workers dashboard, DevTools, Cloudflare docs, Instagram) use small sans at about 12–16 px (est.).
- **Colour code:** orange = our worker/Cloudflare, blue = cold starts and sandbox walls, pink/crimson = attack (#780838 / #B82858 pill, measured), red mono = blocked.

## B. Text animation
- Caption words blur in 0.07–0.1 s after the whisper word start ("shipping" 15.16 → f458; "reaching" 36.18 → f1088; "running" 53.4 → f1604) (measured). "Workers." lands with no lag (f38–39).
- The active rail label turns orange on the frame its chapter word appears in the caption (f456–458, f1086–1088) (measured).
- Code and terminal lines type at about 1 token per frame (measured f75–78). Split-flap letters scramble and settle with a ~2 f left-to-right stagger (measured f1524–1540).
- Counters: city counter **expo-out** 170→330 in 20 frames (240, 302, 325, 329, 330 at f243/247/253/259/261), then an orange "+" pops 4 f later (measured). Ratio counter 122×→157× in 6 f (measured). Stopwatch timer **accelerates** (0.01 s at f771, 0.03 at f782, 0.13 at f795) (measured).

## C. Motion design
- Opening: sheen f1–6, tilt-and-explode into an iso stack f7–12, labels staggered f13–20, Workers emblem plus floor ring on "Workers" (f37–48) (measured).
- Docking everywhere: the emblem becomes the editor's tab icon (f70–75), the terminal shrinks to a corner thumbnail (f209–215), V8 swoops in and docks as the process icon (f1857–1868), and the hash pill lifts out of the dashboard (f237–241) (measured).
- **Layer strip-repack** (f1862–1896): VM runtime/OS/kernel rows fly off as tilted blurred streaks, the names pack into an isolate grid, and queued tenants fly in (measured).
- **Address merge-burst** (f1262–1278, f1324+): three identical IP tags converge into one hero tag, the map pulls out, and the tag bursts into city pins (measured).
- Rack blade pull, 6 f (f1605–1611); sandbox probe lines stop at the wall with an x (f2304–2340); diagonal wipe reveals the sample square (f2787–2792) (measured).
- No overshoot anywhere sampled. Fast moves carry directional blur.

## D. Composition
- No narrator for 0–2.3 s (he rises in at f70). After that the stack is: caption 0.19 H, rail 0.28–0.31 H, one hero card or diagram at 0.33–0.56 H, narrator from 0.72 H (measured).
- Grounds: dark **#111111**, light **#F9F9F9** (measured), with the faint graph-paper grid (FX-GRID-PAPER-BG). Mean luma is 90.5 because of the light chapters.
- The attack map is the only full-bleed element (0.33–0.50 H, edge to edge). Everything else sits in rounded cards with 12–20 px margins (est.).

## E. Transitions & editing
- events.json: 27 hard-change candidates (mean 5.4 s, median 4.17 s). None of the sampled ones is a true 1-frame cut. They are theme flips, blur pushes, docks and whips.
- Scene level: 17 shots, mean 8.9 s, organised by chapter.
- **Theme flips** at 1.87, 14.43, 35.3, 52.67, 81.03 (est.), 95.67 (est.) and 146.3. Each takes 4–5 frames: the old scene smears vertically while the ground passes through grey and the new hero rises (measured at 5). Each lands 0.13–0.4 s before the chapter word. DATA→ATTACK has **no flip** (dark to dark).
- Other moves: whip smear + diagonal wipe (92.77), content squashing into the rail (133.3), and rail labels unfolding into the recap table (134.07–134.6).

## F. Audio sync
- 184 words/min. Chapter openers ("First,", "Next,", "Then,") follow 0.3–0.5 s pauses, and the flip lands inside that pause.
- Visuals sometimes **lag** the key noun: the IP merge starts 0.2 s after "anycast". "airport" (50.76) lands exactly as the flap board enters.
- SFX: 33 of 142 transients sit ≥0.1 s from any word. The best candidates are 122.19 (matches the pill collapse/pull-out), 15.74 (just after the SHIP flip) and 147.34 (follow tap). All are unverifiable without listening.

## G. Visual language
Real product surfaces as evidence (dashboard, DevTools, docs, GitHub repo, blog footnotes), tied together by one hash, one user and one room. Each mechanism gets one quantified picture. Orange "ours" against grey infrastructure keeps the eye on the payload. Premium through consistency, not spectacle.

## Strongest techniques
- Persistent chapter rail that lights per chapter and later unfolds into the recap table.
- Layer strip-repack to show overhead disappearing (VM → isolate).
- Identical-value merge → burst to explain anycast in one move.
- DevTools token flying into a split-flap board: a real header turned into a physical artefact.
- Ratio counters against a reference (157× one server; 10 → 1 in 10,000).

## Reusable patterns
Existing (main ones; full list in the JSON): DIA-ISO-STACK-TOC, TRN-THEME-FLIP-CHAPTER (blur-push variant), TRN-PUSH-UP-BLUR, UI-CHAPTER-RAIL-STAT, DIA-PAYLOAD-THREAD, UI-REDRAWN-INTERFACE, UI-STOPWATCH-COUNT, OBJ-RACK-BLADE-PULL, DIA-QUORUM-TALLY, DIA-LATENCY-ARC, DIA-RECAP-ACCORDION, TXT-SCRAMBLE-SETTLE, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, plus the caption set.
NEW: DIA-GLOBE-CITY-COUNT (globe grows out of a card, city lights + expo-out counter) · DIA-ADDRESS-MERGE-BURST (identical tags merge, then burst into map pins) · TXT-SPLIT-FLAP-BOARD (UI token flies into a split-flap board) · DIA-LAYER-STRIP-REPACK (duplicated layers fly off, items repack dense) · DIA-SANDBOX-PROBE-BLOCKED (probe line hits the wall, "blocked" card) · DIA-RATE-SAMPLE-SQUARE (sample square, "N in 10,000" countdown) · DIA-FLOOD-STREAM-PILL (stream flood + tilted magnitude pill + ratio) · TRN-RAIL-UNFOLD-TO-STACK (chapter rail becomes the recap table).

## Differences from house style
- Two grounds, #111111 and #F9F9F9, with a grid, not pure #000. The caption palette follows the theme.
- A persistent navigation rail sits between caption and stage, coloured orange, not the house blue.
- Theme flips use a vertical blur push through grey, not a plain fade, and one chapter boundary has no flip.
- Captions lag the transcript by ~0.07–0.1 s rather than landing within 1–2 frames.
- No true hard cuts were found in the sampled windows.
