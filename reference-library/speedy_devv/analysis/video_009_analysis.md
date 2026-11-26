# video_009 — "/full-visual": type a prompt, Claude makes the explainer
Source: https://www.instagram.com/reel/Df5UnZ7lDcE/ · 21.99s · 60 fps
Sampling: 2 contact sheets at 1 fps + 15 frame_strip close-ups (10 at 30 fps, 5 at 60 fps; about 420 frames, roughly 12 s frame by frame) + full-res crops and pixel samples on 9 frames. Internals of the showcase clips (PS5, eye, beer) are described from the strips only (est.).

## Summary
A 22 s promo for a Claude Code slash command. It opens inside a redrawn Claude app where the spoken prompt is typed live, the message sends, the result builds from an orange dot matrix and expands full-screen into a moon/laser explainer. A montage of ~1 s showcase clips follows, then a WhatsApp skit (editor quotes $150, reply "Nah, I'm good."), a tile grid that multiplies on "as many as", a usage meter, and a comment-keyword CTA. It works because the product is shown being used, then its output is the B-roll for everything after.

## A. Typography
- **Caption:** same system as house style. Centred at y ≈ 358 px (18.6% H), "slash" ascender 53 px, so ~64–68 px Figtree-like (measured). Active word Bold #FFF; prior words Regular **#A3A4A2** (measured on f60, f390, f1300), noticeably lighter than video_001's #6C6C6C. Numbers are spelled out ("twenty", "a hundred and fifty dollars").
- **Keyword box:** blue stroke, round blue-with-white-ring handles top-left and bottom-right, fill ~#1B2534 (measured). Unchanged.
- **UI type:** app sans for the UI, serif greeting "Good night, little bird", orange command text ~#D97757. Bubbles use an Inter-like sans at ~52–56 px (est.).
- **Credit label:** bold sans title over an italic serif "with Claude Code" (est. ~26/24 px).
- **CTA:** "Comment" white bold, cap height 68 px; "FOLDER" in heavy sans, cap height 140 px, #D97251, with curly quotes (measured).

## B. Text animation
- Word blur-in is 1 frame, within ±2 frames (30 fps) of the spoken word (measured: "Claude" −0.03 s, "this." +0.05, "quoted" −0.02).
- The keyword box trails its word by 0.07–0.2 s ("Claude" f210–214, "this." f250–252) (measured).
- Phrase clear: 1 grey frame, then ~4 blank frames at 60 fps (measured f860–865). New phrases often appear 1 frame before a cut.
- "FOLDER" blur-in with a slight scale-down, ~5 frames at 30 fps, 0.06 s after the word (measured).
- Typing in the composer runs at ~1 character per 2–4 frames with iOS key popups. The palette highlights the matched prefix in orange (measured f60–78).

## C. Motion design
- **Send:** text flies into a sent bubble and the keyboard drops, 6 frames at 60 fps (measured f217–223).
- **Dot-matrix resolve:** orange dot grid → halftone silhouette → random pixel blocks → real image in ~11 frames at 60 fps, while the media is already playing (measured f223–234). This repeats on the CTA cards with a ~0.1 s stagger.
- **Card expand:** inline card to full-bleed in 4 frames at 60 fps (measured f235–239).
- **Live counter:** ROUND TRIP runs at exactly 1.000 s/s and freezes at 2.564 s, the real light round trip (measured).
- **Bubbles:** scale in from ~60% with a fade and push the stack up, 6–8 frames at 60 fps, slight overshoot (est.).
- **Command chip:** scales from 0.35 to 1 over ~10 frames at 60 fps, ease-out; exits drifting down over 4 frames (measured).
- **Usage meter:** card pops in over 4 frames at 30 fps; "This week" counts 0→47% in 0.5 s, ease-out (per-frame values measured), with bars synced (#2775D2 on #021E40).

## D. Composition
- **No narrator at all.** Footage is full-bleed for 22 s, and the caption is the only constant layer.
- The opening lives in a warm near-black Claude UI (#1B1B16, measured), not #000. The montage is bright: mean luma 61.4 for 8.2–19.9 s vs 24–38 elsewhere (measured).
- Overlays (bubbles, chip, usage card) sit at 0.50–0.65 H, centred on the stage band. On the end card the caption moves down to ~0.86 H because the headline holds the top (measured).

## E. Transitions & editing
- events.json: 14 hard changes, mean 1.46 s, median 0.85 s. Confirmed 13 true 1-frame cuts or grid splits. **9.067 is a white bloom inside a clip**, not a cut. The 19.85 end card is a ~0.1 s dip and fade-up that events.json didn't flag.
- Scene level: 12 shots, mean 1.83 s, median 1.65 s. Background segments: 16, mean 1.37 s, median 1.05 s.
- Rhythm: a slow 4 s UI demo, a 2.7 s hold on the first result, then ~1 s clips, accelerating to 0.33–0.37 s grid splits before the CTA.
- Vocabulary: UI send flight, card-expand, hard cuts under persistent overlays, grid multiply, dip to the end card. No blur dissolves or zooms between shots.

## F. Audio sync
- 199 words/min. Cuts land on phrase-start words, 0–0.1 s early (6.70 "or", 8.17 "Claude", 10.27 "You", 17.23 "With", 18.02 "make").
- The 1.0 s and 0.9 s VO pauses after "this." and "one." let the first two showcase clips play alone. The punchline bubble lands in the 0.4 s pause after "video."
- SFX: one candidate at 13.39 (0.15 s from "style", coinciding with ring pulses in the gold-mechanism clip). A weak candidate at 16.54 may be speech. The rest are unverifiable.

## G. Visual language
Product-as-proof: the real app, the real command, then its output used as the B-roll. The palette is borrowed from the brands: Claude orange and warm black bookend the reel, and WhatsApp green carries the skit. Premium comes from speed and fidelity: a frame-accurate UI redraw, a 4-frame expand, and literal staging of the words ("as many as" → tiles multiply).

## Strongest techniques
- The spoken prompt typed live in a pixel-faithful app UI.
- Dot-matrix → pixel-block resolve as the "AI is generating" beat.
- Inline card expanding to full-bleed as the hand-off from UI to output.
- A persistent chat-bubble skit over hard-cut B-roll.
- A grid multiplying on the beat to literalise quantity.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, UI-REDRAWN-INTERFACE, TXT-LIVE-COUNTER, DIA-BAR-COUNT, TXT-SPEC-LABEL-FADE, TXT-SOURCE-FOOTNOTE. From video_007 (same template): UI-PROMPT-TYPING (here the typed text mirrors the VO word for word), FX-PIXEL-RESOLVE (here it starts from an orange dot grid and a halftone stage), TRN-CARD-TO-FULLSCREEN, UI-CHAT-THREAD-STACK, DIA-VIDEO-WALL-SUBDIVIDE, UI-COMMAND-CHIP, TXT-CTA-KEYWORD-ENDCARD, TRN-SHOWREEL-HARDCUT (cuts land on phrase-start words).
NEW: UI-CHAT-SEND-FLIGHT (composer text flies into the sent bubble, keyboard drops, 6 frames at 60 fps) · TXT-CREDIT-LABEL (bold sans title + italic serif "with Claude Code") (est.) · CAP-LOWER-RELOCATE (caption drops to ~86% H under the end-card headline).

## Differences from house style
- No narrator anywhere; full-bleed footage throughout.
- Background is warm #1B1B16 in the UI and end card, not #000. The mean luma (48.3) is far above the house range.
- Prior caption words are #A3A4A2, not #6C6C6C.
- The caption relocates to ~86% H on the end card.
- Montage pacing (~1 s clips, median background segment 1.05 s) is much faster than video_001's 5.8 s.
- Transitions are hard cuts under persistent overlays rather than continuity moves (promote/dock/zoom).
