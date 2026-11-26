# video_030 — Keyframes promo: one sentence in, a finished reel out, while the coffee goes cold
Source: https://www.instagram.com/reel/DfHyb9HsR80/ · 38.01s · 30 fps
Sampling: 2 contact sheets at 1 fps + 15 frame_strip close-ups (11 at 24–30 fps, 4 at 11–15 fps; about 560 frames, roughly 17 s frame by frame) + measure_frame on 22 frames (caption, card, footnote, coffee-cup colour counts).

## Summary
This is a product promo told as a 9-step pipeline: prompt, research, script, voice, scene code, light, check and render, delivered, brand. Every step lives on the same window card, and each new sentence turns the card like a cube face to show the next step. At step 06 the reel dives into the phone preview to play the real PS5 reel it made. A coffee cup in the corner drains across the reel, so it shows the "done while I drink a coffee" claim on its own, then refills for a seamless loop. It works because of one fixed frame, a strict one-sentence-one-step rhythm and real artefacts on every card (sources, waveform, code, files, view counts).

## A. Typography
- **Caption:** house style. One line is centred at **y ≈ 366 px (19.1% H)**; two lines span 306–466 px (measured). Active word Bold white, prior words about #686868 (measured). Keyword box stroke about #4878B8 (measured), and it lands on almost every phrase.
- **Card UI:** small uppercase tracked step titles (RESEARCH, SCRIPT…), a blue mono "NN / 09" counter, and mono body text for prompt, code and script. There's a giant near-black ghost step numeral in the card's bottom-right (est. ~300 px).
- **Brand title:** "KEY FRAMES" in heavy, wide-tracked caps (est. ~60 px).
- **Footnote:** grey #6F6E70, cap height about 20 px, centred at **0.839 H** (measured). It changes per step: "Illustration of the process", "Real sources of the PS5 reel", "The real PS5 reel · 1.3M views", "My real profile".
- Accents (measured): highlighter yellow #F8E868, check green #38E848, and gold for cue pins (est.).

## B. Text animation
- Word blur-in takes 1 frame and phrase clears take 1–2 blank frames, both confirmed (f6, f14, f21, f34–35).
- Keyword box builds over about 4 frames (f8–f11; measured).
- The prompt and the search query type at about 1 char/frame; the script types at 5–8 chars/frame with a red block cursor (measured).
- The brand title drops in **one letter per frame**, each falling slightly with blur, over 10 frames (f1012–1021; measured).
- The profile block blurs in over 4 frames (measured).

## C. Motion design
- **Cube turn:** 9–10 frames, ease-in-out, used 8 times (measured on 6).
- **Phone dive:** the card scales past the frame as the phone grows to centre, in 6 frames (f605–611). The reverse pull-out into the next card takes 7 frames (measured).
- Search loupe wanders, then source cards resolve from blur left to right with about a 4-frame stagger (measured at 15 fps).
- Waveform generation counts "N s of audio" with an accelerating fill. The word-alignment playhead is constant speed at about 3–4 frames per word (measured).
- The render bar follows an S-curve: 1, 7, 21, 46, 73, 89, 97, 99, 100 % every 2 frames, then turns green (measured).
- The scrubber rewinds 0589 → 0242 with ease-out in 8 frames. Toggles flip in 2 frames and relight the preview with a sheen (measured).
- The doc sheet rises in 4 frames with a strong ease-out (measured).

## D. Composition
- **No narrator anywhere in the reel.** The card holds about 0.27–0.73 H (est.) on a #101010 ground (measured), with a faint blue elliptical floor rim.
- The coffee cup is fixed at the lower-left (0–0.24 W, about 0.66–0.76 H) and overlaps the card corner. It's the only object that never changes position.
- There's one focal panel per step. The step counter and ghost numeral keep you oriented ("06 / 09") without a separate progress bar.

## E. Transitions & editing
- events.json: 9 hard changes, mean 3.8 s, median 4.05 s. None is a true cut. 6.33, 10.13, 12.93, 30.33 and 33.67 are cube turns, 20.23–20.37 is the phone dive and 25.57 is the pull-out.
- Scene level: 11 shots, mean 3.45 s. The pacing is metronomic, with one step per spoken sentence.
- Vocabulary: cube turn (0.3 s), zoom-dive into a preview, pull-out into the next card, and a loop bookend.

## F. Audio sync
- 214.7 words/min. Every sentence-ending pause (0.32–0.42 s) is followed by a step change 0.15–0.3 s later. The turn starts 0.1–0.2 s before the next sentence's first word (6.30 vs "While" 6.40; 12.83 vs "Then" 12.96; 30.2 vs "When" 30.42).
- Word-locked beats: the hook is clicked on "hook" (11.1), cue pins lock on "locked" (18.17), the frame counter starts on "frame by frame", toggles flip on "light/shadows/details", and Quick Look opens on "video/cover/caption".
- SFX: weak candidates at 3.21, 9.28, 11.81 (the sheet rise), 14.26, 17.12 and 33.83. None verifiable.

## G. Visual language
Real artefacts as proof: GitHub sources, ElevenLabs voice, TSX code, Finder files, profile stats and a 1.3M-view reel, with every card footnoted as "real" or "illustration". The coffee cup is a wordless clock. It's premium through repetition and restraint: a single frame, one turn, the same 0.3 s each time.

## Strongest techniques
- The cube-turn step card: one container, nine faces, with a counter.
- A prop that measures time (draining coffee) and refills for the loop.
- Diving into the in-card preview to play the real output, then pulling back into the next step.
- UI state changes locked to single spoken words (click, toggles, pins, previews).
- The word-alignment scrub as a visual proof of sync.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, UI-COMPOSER-VO-MIRROR, FX-MAGNIFIER-LOUPE, UI-SOURCE-CHECKLIST, UI-PAPER-HIGHLIGHT, UI-OPTION-PICKER, TXT-TYPEWRITER-CURSOR, TXT-LIVE-COUNTER, UI-CODE-RENDER-SPLIT, CAM-ZOOM-DIVE, CAM-PULLOUT-INTO-UI, UI-EMBEDDED-REEL-CARD, FX-SHEEN-SWEEP, UI-QA-FRAME-GRID, UI-RENDER-PROGRESS, UI-REDRAWN-INTERFACE, TXT-SOURCE-FOOTNOTE, TRN-LOOP-BOOKEND.
NEW: TRN-CUBE-TURN (step card rotates as a cube face, 9–10 f) · UI-STEP-WINDOW-COUNTER (persistent step window with NN/09 and ghost numeral) · DIA-PROP-TIME-METER (coffee drains = elapsed time) · FX-KEYBOARD-LIGHT-WAVE (blue glow sweep across keys) · UI-DOC-SHEET-RISE (cream doc slides up prefilled) · UI-WORD-ALIGN-SCRUB (playhead boxes and labels each word) · UI-CUE-TOKEN-PIN (code cue tokens and waveform pins lock together) · UI-TOGGLE-LAYER-ON-WORD (render-layer toggles flip on words) · UI-FILE-QUICKLOOK-CYCLE (delivered files preview one by one) · TXT-LETTER-DROP-TITLE (title drops in 1 letter/frame) · UI-PROFILE-HEADER-ENDCARD (profile stats and top reels end card).

## Differences from house style
- No narrator at all. The bottom zone holds only the cup, the floor rim and the footnote.
- The ground is #101010, not pure #000.
- There are no fly-ins with motion blur. Almost all motion is in-card UI state, plus one repeated 3D cube turn.
- The keyword box appears on nearly every phrase, not only on true keywords.
- It's a self-promo, and the "content" mid-reel is a previous reel (likely video_024) played inside a phone.
