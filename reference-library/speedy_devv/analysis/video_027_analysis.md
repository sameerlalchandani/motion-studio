# video_027 — "/full-visual" demo re-skin: battery, PS5, touchscreen, Comment FOLDER
Source: https://www.instagram.com/reel/DfKFymuMwXM/ · 17.09s · 30 fps
Sampling: 1 contact sheet (18 frames at 1 fps) + 9 frame_strip close-ups (8 at 30 fps = 320 frames over 0–3.73, 4.4–5.73, 6.7–8.03, 8.9–10.23, 11.0–12.33, 13.2–14.53; 1 at 15 fps = 38 frames over 14.5–17.03) + measure_frame on f0, f40, f60, f120, f470 + motion.csv check of all 5 hard-change candidates.

## Summary
A second cut of the video_020 template. Same song with the same lyric timing, same redrawn Claude mobile chat, same three-cycle loop (type `/full-visual` prompt, send, pixel-resolve preview, expand to a reel card, count the views), same "Comment FOLDER" end card. Only the topics changed: laptop battery (1,478,148 views), PS5 games on PC (1,356,982), touchscreen (13,365,819). It proves the format is a parameterised template, and it is the clearest evidence in the library that one composition can be re-skinned for a new post with zero timing changes.

## A. Typography
- **No caption band** on the outer layer. House-style captions (word blur-in, blue 2-handle box on "charger", "PS5", "lightest") live only inside the embedded reels.
- **App UI:** Inter/SF-like sans; `/full-visual` token and chip title coral **#CE6C52** (measured), chip subtitle grey. While autocompleting, the chip title bolds the matched prefix ("/**fu**ll-visual") before the composer snaps.
- **Card:** bold white title over italic serif "with Claude Code", dark views pill with bold tabular numerals.
- **End card (measured f470):** asterisk y 238–359, "Comment" 69 px tall, "FOLDER" with curly quotes 146 px tall and 971 px wide (90% W), "to get the link" below. Identical to 020.

## B. Text animation
- **Typing:** 1 character per frame (measured, 35 chars in 35 frames), iOS key-preview popups, quoted suggestion word, shift lights white for "PS". The composer grows upward a line on wrap.
- **Slash flow (measured, cycles 2 and 3 identical):** 5-frame empty hold after the cut, "/" on frame 6, chip on frame 7, snap to coral "/full-visual " 5–6 frames later.
- **Title:** 2-frame blur-in; credit line and views pill blur in together ~9 frames later (measured f79–80, f88–89).
- **Views counter:** **easeOutQuart over 20 frames** (measured f89–108: 0.185, 0.344, 0.478, 0.590, 0.684 of 1,478,148 match 1−(1−k/20)^4 within 0.3%). 020 was written up as expo-out over 14 frames; worth re-checking that one against quart. Moving digits blur vertically.
- **End card:** stagger blur-in, asterisk + "Comment" f406–407, "FOLDER" f408–410, "to get the link" f413–415 (measured).

## C. Motion design
- **Send flight:** bubble flies up-right, chip and composer fade, keyboard drops in ~6 frames; the n/3 counter rolls 2 frames before (measured f37–45).
- **Generation:** dark LED dot-matrix card fades in, coloured blocks sketch the scene and its caption, then random blocks swap to the real render; ~0.45 s per cycle (measured f45–59, f202–216, f330–343).
- **Expand:** preview (~0.62 W, left-aligned) grows to a 853 px card (79% W, measured) and recentres in 5 frames, thread fades (measured f66–70, f222–226, f350–354). Ease-out (est.).
- **Embedded reels keep playing** through every state change, so the card is never a still.
- **Carousel build (not described in 020's write-up):** cards fade in dark, the centre card pixel-resolves first (f418–425), sides follow (f426–428), views pills blur in last (f431–434), then a linear right-to-left drift (~one card pitch per 1.5 s, est.).

## D. Composition
- Warm near-black **#1B1B16** (measured), mean luma 33. No narrator on the outer layer.
- App zones: top bar y 147–191 px, composer ~0.43–0.50 H over the keyboard, expanded card y ~150–1283 px, "Reply to Claude…" pinned ~0.94 H.
- One focal object per phase: composer, preview, card, CTA.

## E. Transitions & editing
- **3 true hard cuts:** 4.733 (f142), 9.1 (f273), 13.5 (f405, 1 blank frame before the CTA). Candidates 2.533 (charger glow flare) and 3.5 (red "destroying" tint) are inside the embedded reel, not edits.
- Shots: 4.733 / 4.367 / 4.4 / 3.53 s, mean 4.26, median 4.38 (events.json says 2.84 / 3.03, skewed by the two false candidates).
- Slot lengths 142 / 131 / 132 frames vs 020's 130. Cycle 1 opens cold mid-typing ("/full-visual exp" at f0) instead of 020's finished prompt, which gives a faster hook.

## F. Audio sync
- No VO; transcript = song lyrics (same track as 020), words/min meaningless.
- Cuts 9.1 and 13.5 sit on transients (9.13, 13.50; 13.5 also on "hit" 13.46), but 4.733 is 0.23 s before one. Most likely the fixed ~131-frame grid happens to land on beats, not deliberate beat-locking (est.).
- SFX unverifiable.

## G. Visual language
A faithful Claude app as the stage, brand coral as the only accent, carried into the CTA. Social proof through view counts and a proof carousel that mixes this reel's three hits with 020's (358K, 9.9M). Premium because nothing is faked: every beat is a real app state, and the house style appears as product output.

## Strongest techniques
- A fully parameterised cycle: identical micro-timing across slots and across two different posts.
- Cold open mid-gesture: the first frame is already doing something.
- LED-grid resolve used twice, as "generating" and as the end-card entrance, which ties the CTA to the product.
- easeOutQuart 20-frame views count, with blurred moving digits.

## Reusable patterns
Existing: UI-PROMPT-RESULT-LOOP, UI-PROMPT-TYPING, UI-KEY-PREVIEW-POPUP, UI-CHAT-SEND-FLIGHT, OBJ-DIGIT-DRUM-ROLL (n/3), FX-PIXEL-RESOLVE, TRN-CARD-TO-FULLSCREEN (stops at 79% W), UI-EMBEDDED-REEL-CARD, TXT-CREDIT-LABEL, UI-STAT-PILL-COUNTUP, TXT-CTA-KEYWORD-ENDCARD, UI-REEL-CAROUSEL-MARQUEE.
NEW: none. Everything here is already in the list; the new facts are measurements (quart count-up, slot micro-timing, carousel pixel-build).

## Differences from house style
- No caption band, no outer keyword box, no narrator; 100% app UI.
- Background #1B1B16, accent coral, not #000 and blue.
- Music-only, cut on a fixed slot grid.
- Differs from 020 only in topics, the cold open mid-typing, slightly longer slots, and the pixel-resolve carousel entrance.
