# video_025 — How North Korea took $6.3B from Binance without stealing a key
Source: https://www.instagram.com/reel/DfUebCrMGhX/ · 137.02s · 30 fps
Sampling: 7 contact sheets at 1 fps + 14 close-ups at 30 fps (560 frames, ~18.7 s) + 6 measure_frame runs. Several mid-reel shots come from the sheets only (est.; listed in the JSON).

## Summary
A heist explainer. The hook crumbles the Binance logo into a coin pile, plants a flag, and runs a 20-minute clock. Then a news timeline and a satellite-map money funnel establish North Korea's track record. The middle is a patient crypto lesson on white (key, public key, address, signature, verification, block), built around one recurring object, a rack-mount signing machine. The attack is then replayed with the same objects: the viewer's own $100 withdrawal becomes "everything", the nonce track explains the 50 permissions, a claw grabs the pile, and an ice block freezes the USDT. It works because every abstraction has one physical object that persists across chapters (pile = wallet, machine = signer, claw = program, ice = freeze).

## A. Typography
- **Caption:** matches the house style. The 2-line block centre sits at 0.196 H, the first line's top at y 332 (measured, f155). Prior words are about #696B6B, the box fill is #081828–#0E192B and the stroke #4878B8 (measured). When the second line holds the active word, line 1 is already grey.
- **On light scenes** (CAP-LIGHT-BG-INVERT): background #F9F9F9, active word #161719, prior words ~#888–#989898, box fill #D8E8F8, same blue stroke (measured, f665).
- **Stage type:** JetBrains-Mono-like for keys, hex, counters and request cards. The big "18,914,7xx" counter is about 60 px (est.). Sans bold for amounts: "$2.5 billion" has an 85 px cap height (measured, f3300). Tiny grey disclosure notes sit bottom-left ("Illustrative", "Sample key, never a real one", "Real signature, from one of the night's spends").

## B. Text animation
- Word blur-in is 1–2 frames. The caption sits within ±0.15 s of the speech ("North" leads by 3 f, "steal" lags by 3 f, "Ethereum" is on the frame; measured).
- The keyword box builds over 4–5 frames (f146–150, measured).
- Hex and keys type on at about 4–6 characters per frame, with the trailing glyphs fading in (f1139–1149, measured). Amounts and the "HEIST" CTA type at about 1 character per 2 frames (measured).
- Digit rolls: the nonce counter rolls +1 in 2 frames (measured, f2513–2515). The balance ticker scrambles its low digits, then settles on $6,360,000,000 (f627–658, measured).

## C. Motion design
- **Disintegrate and re-form** (f27–58): cracks on "steal", side dust jets, a top-down crumble to gold dust, and a settle into a coin pile that colours in (measured).
- The clock coin flips out of the pile in 1 frame. Its time runs 20:05→20:25 over 30 frames with a red ring, then caps (measured).
- **Funds converge** on Pyongyang: tags ease in to the point while the total steps $0M→$2,609M in 18 frames, then a missile rises (measured).
- The block append drops a block with heavy vertical blur in about 3 frames, with no overshoot (measured).
- The ice block grows bottom-up in 8 frames, ease-out (measured).
- The 3-minute clock fast-forwards 20:20:59→20:24:23 in 15 frames with ease-in-out steps (+2 … +31 … +2 s per frame) and lands on "later" (measured).
- The claw retracts in 5 frames. The permission card tilts away in 3D over 3 frames (measured).

## D. Composition
- **No narrator from 0 to 13.3 s.** Content then uses 0.30–0.72 H, and the satellite shot is full-bleed. After that, the stage sits at 0.23–0.55 H.
- One anchor object per chapter, plus a docked context element (ticker card top-left, pile top-left over the nonce track, clock over the amount).
- Light scenes mean "how the system works"; dark scenes mean "what the attackers did". Mean luma is 91 (events.json), far above the house 20–40, because of the long white stretches.

## E. Transitions & editing
- events.json lists 26 hard changes (mean 5.07 s, median 2.33 s). I confirmed only **7.8 s** as a true 1-frame cut. 4.33 is a dock morph: the clock shrinks onto the timeline end in 0.27 s.
- Theme flips (TRN-CROSS-DISSOLVE): 21.03 (3 f ramp through grey), 53.7 (5 f), 77.87 (6 f fade-through). Probably also 39.53, 60.63, 72.23, 112.83 and 124.9 (est.).
- Other joins: a ghost-phone materialise over a blurring machine (8 f), a camera pull-back from the vault face to the whole machine, and a blur-fade into the CTA (5 f).
- Scene level: 32 shots, mean 4.28 s, median 3.88 s. Pacing is fast in the hook (shots under 2 s) and slows to 7–12 s holds during the nonce explanation.

## F. Audio sync
- 204.5 words/min, dense. Visual beats land on keywords: the crack on "steal", the missile on "missiles", the theme flip 0.17 s before "So", the clock landing on "later".
- Pauses of 0.3–0.8 s ("engineer." 12.46, "one?" 22.98) carry the chapter changes.
- SFX are mostly unverifiable. Candidates ≥0.1 s from any word: 2.13 (flag), 12.96–13.06, 52.93 (block slam), 53.88 (flip), 83.7 (coin drop), 115.25.

## G. Visual language
Photoreal 3D coin piles, a chrome logo and a black rack machine, set against flat mono UI cards. Everything is sourced: real amounts, real block numbers, real signatures, each labelled ("Numbers real, read from the chain"), with disclosure notes wherever something is illustrative. The viewer's $100 withdrawal is the protagonist payload: the attack re-uses its exact card with the amount swapped. Green means valid or matched, red means invalid, pale blue is the stablecoin issuer.

## Strongest techniques
- Teach the honest flow with the viewer's own $100, then replay the attack on the same props.
- The nonce track makes an invisible race (counter vs. permission) countable.
- A persistent signing machine as the black box across five chapters.
- The light/dark theme as a chapter grammar (explain vs. attack).
- Physical metaphors for abstract controls: claw = program control, ice block = freeze, hairline strings = issuer control.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-LIGHT-BG-INVERT, CAP-INLINE-EMOJI-ICON, UI-STOPWATCH-COUNT, TXT-TIMELAPSE-CLOCK, TXT-SCRAMBLE-SETTLE, OBJ-DIGIT-DRUM-ROLL, TXT-LIVE-COUNTER, OBJ-ABSORB-INTO, UI-REDRAWN-INTERFACE, TXT-DISCLOSURE-NOTE, TXT-SOURCE-FOOTNOTE, TXT-TYPEWRITER-CURSOR, TXT-LEADER-CALLOUT, TRN-CROSS-DISSOLVE, TRN-BLUR-DISSOLVE, TRN-HERO-PROMOTE, CAM-ZOOM-DIVE, CAM-TRUCK-PAN, DIA-TIMELINE-AXIS, DIA-VS-SPLIT, DIA-DATA-TOKEN-FLOW, DIA-PAYLOAD-THREAD, DIA-UNIT-BLOCK-BARS (variant), FX-SHEEN-SWEEP, UI-COMMENT-CTA-SHEET, UI-DM-LINK-DELIVERY, TRN-LOOP-BOOKEND.

NEW: FX-DISINTEGRATE-REFORM · OBJ-FLAG-PLANT · DIA-TIMELINE-NEWS-PIN · DIA-MAP-FUNDS-CONVERGE · UI-BALANCE-DRAIN-TICKER · DIA-BLACKBOX-SIGNER · DIA-DERIVATION-CHAIN · DIA-BLOCK-STACK-APPEND · DIA-NONCE-TRACK · DIA-CLAW-GRAB · FX-ICE-FREEZE-ENCASE · DIA-FORMULA-TERM-BUILD (est.) · DIA-VERIFY-DEVICE-ROW (est.) · DIA-ISSUER-STRINGS (est.) · DIA-HUB-SPOKE-AMOUNTS (est.) · DIA-SPLIT-PILE (est.). One-line definitions are in patterns_seen.txt.

## Differences from house style
- Long **white-background chapters** (about 40% of the runtime). Mean luma is 91, not 20–40, and the dark scenes use #111 with a faint grid (est.) rather than #000.
- Photoreal 3D assets (coin piles, satellite photo, ice) sit next to flat mono UI, which is more cinematic than the usual redrawn UIs.
- The narrator is absent for the first 13.3 s.
- Only one true hard cut was confirmed. Chapter changes are carried by theme flips rather than cuts.
