# video_024 — Switch games running natively on iPhone (NXNative)
Source: https://www.instagram.com/reel/DfW_jkbsGlP/ · 122.88s · 30 fps
Sampling: 7 contact sheets at 1 fps + 17 frame_strip close-ups (14 at 30 fps, 3 at 15 fps; about 560 frames, about 19 s frame by frame) + measure_frame on 6 frames. Shots 13–14, 16, 19, 23–25 and 27–29 internals come from the sheets only (est.).

## Summary
An explainer in seven chapters: the hook (Nintendo locks games to the Switch, the community frees them), why emulation is slow on iPhone, why native works (both are arm chips), what's missing (system calls and shaders), how NXNative fixes it, a second Claude-Code-installed project, traction, the catch, then legal and CTA. The structural device is a **dark/light theme flip at every chapter boundary**. Inside chapters, continuity is total: one phone persists and gets re-hosted (Switch, boards, MacBook, cable, requirements board) instead of being cut away.

## A. Typography
- **Caption:** same Figtree-like face and position, two-line centre at **0.188 H** (measured f1106). Dark theme: active #F8FAFF, prior #666C6E (measured). Light theme: active near-black, prior **#8E8E8F**, keyword box pale-blue fill about #D8E8F8 with a blue stroke (measured). That matches CAP-LIGHT-BG-INVERT, but here it's driven by the chapter theme, not by footage.
- An inline gamepad glyph comes before "controller" (CAP-INLINE-EMOJI-ICON).
- **Stage type:** big tabular counters (16,266, 28,669, 60/30, 115), heavy sans at about 70–200 px (est.), with grey footnotes ("of 16,268 · Mario · nxnative docs"). Mono for asm, system calls and terminals. Yellow highlighter marks on redrawn README/doc text.

## B. Text animation
- Word blur-in, keyword box and phrase clear behave as in the house style (confirmed on several strips).
- At a theme flip the caption **fades with the ground** over the same 4 frames, and the new chapter's first word blurs in one frame later (f314→f315, measured).
- Counters: the Metal translation counter is **linear, +614/frame** (measured f1759–f1773). The 115 counter is ease-out (2→4→10→…→114→115 every 2 frames, measured). The star counter is a slot-style drum roll with vertical blur, and its star fills gold in 2 frames (measured).

## C. Motion design
- **Opening (no narrator, 0–10.4 s):** cartridges rain in at 1–2 frames apart with blur (f0–f39), dissolve into pixel dust (f60–f88), two Nintendo seal pills slap onto the corners in 3 frames each with a 3-frame stagger (f65–f70), avatar bubbles swarm in (f91+), and the Switch shatters and **reforms as an iPhone** (f119–f139). All measured.
- Rotate-to-landscape with app launch: 7 frames, about 10° overshoot (f303–f310).
- Device flips reveal logic boards (f824–f829, f1096–f1102). Arm instructions stream from the Nvidia chip into the Apple chip (f975–f1053).
- **Tile flip wave:** dark tiles cover the MacBook screen (10 frames), then flip to Metal tiles diagonally from top-left. Two tiles stay dark, matching the 16,266/16,268 footnote.
- Packing: files absorb into the .ipa at about 6-frame stagger, a cable draws on, the file rides the cable, the laptop blurs out and the phone is promoted (f1871–f1947).
- Spin-dock: the phone rotates down to the MacBook's corner while the MacBook rises (f1566–f1576). Overlay chips hold their screen position.
- No springy overshoot except the phone rotation. Everything else is ease-out or linear.

## D. Composition
- Stage objects sit at 0.30–0.55 H. Long panels (asm trace, calendar) reach about 0.74 H, and the CTA keyboard fills the bottom, with the narrator layered over it.
- One hero device at a time, sometimes a two-device stack (Switch over iPhone, Switch board over iPhone board, phone + 60 over Switch + 30).
- A faint **60 px graph-paper grid** sits under both themes. Dark ground is **#111111, not #000** (measured). Mean luma is 139.6 because of the light chapters.

## E. Transitions & editing
- events.json: 30 hard changes (mean 3.96 s, median 3.2 s). Almost none are cuts: 2.27 is the seal slap, 3.97–4.37 the particle reform, 10.2 the rotation, 23.17–23.33 the blinds wipe, 27.03 a blur dissolve, 52.37 the spin-dock, 64.37 a hero promote, 71.23 a screen swap inside a persistent phone. **No true full-frame cut was confirmed** in sampled windows.
- **Theme flips at 10.4, 36.47, 50.37, 79.47, 91.73 and 111.5.** Each takes 4 frames (measured at four of them) and lands 0.1–0.25 s before the chapter's first word.
- Scene level: 31 shots, mean 3.96 s. Chapters run 10–26 s.

## F. Audio sync
- 214 words/min. Visuals lead speech by 0–0.4 s (avatars 0.37 s before "community", phone solid 0.2 s before "iPhone", seals on "Switch").
- Pauses of 0.3–0.56 s sit at chapter flips ("app." → flip → "But").
- SFX candidates (≥0.1 s from any word): 0.29/0.59 (cartridge impacts), 66.94 (strength 1.63, game start), 95.08 (0.32 s clear, calendar), 120.05 (typing). The rest are unverifiable.

## G. Visual language
Real artefacts as evidence: the GitHub issue number, docs quotes, acknowledgements, 404 pages and star counts, all with footnotes. Colour has meaning: Nintendo red for lock-in, Metal green for translated, yellow highlighter for the key claim, red for errors and 404s. The theme flip gives a two-minute explainer readable chapters without title cards.

## Strongest techniques
- Dark/light theme flip as a silent chapter marker.
- Particle reform: the Switch becomes the iPhone in 20 frames.
- Tile flip wave tied to a linear counter, with the unconverted remainder left visible.
- File rides the cable into the phone, then hero promote.
- The CTA is fulfilled on screen: comment posts, the DM arrives with both repo links.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-LIGHT-BG-INVERT, CAP-INLINE-EMOJI-ICON, OBJ-DROP-IN-BLUR, OBJ-STICKER-POPOUT, OBJ-FLIP-REVEAL-UNDERSIDE, DIA-TEARDOWN-SEQUENCE, FX-XRAY-CUTAWAY, FX-FOCUS-DIM, FX-PIXEL-RESOLVE, TXT-LIVE-COUNTER, TXT-SOURCE-FOOTNOTE, OBJ-STAGGER-POP, OBJ-ABSORB-INTO, TRN-HERO-PROMOTE, TRN-BLUR-DISSOLVE, TRN-SHOWREEL-HARDCUT, UI-EMBEDDED-REEL-CARD, UI-REDRAWN-INTERFACE, UI-PAPER-HIGHLIGHT, UI-PROMPT-TYPING, UI-AGENT-TODO-ADVANCE, OBJ-DIGIT-DRUM-ROLL, UI-STAT-PILL-COUNTUP, DIA-SLOT-GRID-FILL, UI-SHARE-SHEET-SEND, UI-COMMENT-CTA-SHEET, UI-KEY-PREVIEW-POPUP, UI-CHAT-THREAD-STACK.
NEW: TRN-THEME-FLIP-CHAPTER · FX-GRID-PAPER-BG · OBJ-SCATTER-RAIN · OBJ-PIXEL-DISINTEGRATE · OBJ-SEAL-SLAP · OBJ-CROWD-SWARM · TRN-PARTICLE-REFORM · OBJ-ROTATE-LANDSCAPE-LAUNCH · FX-BLINDS-WIPE · UI-ASM-TRACE-PANEL (est.) · DIA-INSTRUCTION-STREAM · DIA-TILE-FLIP-WAVE · OBJ-CABLE-TRANSFER · DIA-FRAME-CADENCE-STRIP · OBJ-RADIAL-ACCRETE-COUNT · UI-DEAD-LINK-404 (est.) · DIA-CALENDAR-SPAN-FILL (est.) · OBJ-SPIN-DOCK · UI-DM-LINK-DELIVERY.

## Differences from house style
- The background is **#111111 with a 60 px grid**, not pure #000, and half the reel is on a **light #F9F9F9** ground.
- Caption palette switches per chapter theme, not per footage.
- The narrator is absent for the 10.4 s hook. He rises in from below on the first light frame.
- Counters mix linear (translation progress) and ease-out (tallies). The type of easing seems to carry meaning: linear for work in progress, ease-out for a total.
