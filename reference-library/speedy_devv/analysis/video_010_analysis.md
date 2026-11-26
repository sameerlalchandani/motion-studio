# video_010 — /full-visual promo: "how memory chips are made", then a showreel and the $150 editor joke
Source: https://www.instagram.com/reel/Df5UnKJFJQw/ · 21.25s · 60 fps
Sampling: 2 contact sheets at 1 fps (22 frames) + 13 frame_strip close-ups (5 at 60 fps every frame, 8 at 30 fps; 433 frames, about 11.8 s of 21.2 s frame by frame) + measure_frame on 7 frames + a per-frame diff_stage check around all 16 candidate changes. Clip internals come from strips and sheets only.

## Summary
A fourth cut of the same template as video_007/008/009, with a different prompt and mostly different B-roll. The Claude app types "/full-visual how memory chips are made". The result card pixel-resolves and expands into a white "AI chip explainer", then nine more outputs hard-cut about once a second while a WhatsApp-style thread plays the "$150 a video / Nah, I'm good." joke on top. The frame steps to a 4x4 wall with a usage meter, and a "Comment FOLDER" card closes. It works because text leads picture: every cut lands on a phrase onset with the caption already there.

## A. Typography
- **Caption:** centre **0.188 H** (measured f60, f400). The line box including the selection box is 109 px tall, so about 64–68 px Figtree-like (est.). Active word white; prior words **#A0A0A2** (measured f60, f1190), the same as 007–009, not house #6C6C6C.
- **Light-background caption** on the white chip clip: active dark, box fill **#D8E8F8**, stroke **#3878C8** (measured f240). It swaps back to white-on-dark instantly on the cut frame (f375).
- **Credit lower-third:** bold sans title over an italic serif "with Claude Code". It is centred at 0.84 H on the white clip and bottom-left on dark ones. Not every clip carries one (soda, emoji and AirPods have none).
- **End card** on #1B1B16 (measured f1250): asterisk 120 px, "Comment" 69 px tall, **"FOLDER" orange #D77351**, 144 px tall, subline 83 px. The caption moves to **0.830 H** (measured f1190).
- Numbers are spelled out in the caption ("twenty", "a hundred and fifty dollars").

## B. Text animation
- Word blur-in takes 1–2 frames at 60 fps ("Claude" f464–466, measured). The keyword box builds handles, then stroke, then fill over about 6 frames ("this." f221–227, measured).
- **Caption timing:** lags speech about 0.28 s while typing ("full" f54 vs 0.62), then stays within ±0.1 s (measured, 20+ words).
- **Phrase clear before a cut:** "twenty minutes." clears at f369, and "Or" blurs in on the old clip at f373, 2 frames before the cut (measured).
- **Pauses:** the caption goes **blank** in the 0.92 s pause, but **holds** "this." in the 0.98 s pause (sheet, est.).
- **Credit:** the title blurs in 4 frames after the cut, the byline 3 frames later (f379–384, measured).
- **End card:** "Comment" arrives 0.25 s before it is spoken. "FOLDER" (f1176–1182) and the subline (f1204–1208) land on their words (measured).

## C. Motion design
- **Card to fullscreen:** width 0.48 → 0.52 → 0.67 → 0.86 → 0.94 → 0.99 → 1.0 W over f213–219, 0.1 s, **ease-in-out** (measured). 007 called it ease-in over 4 frames.
- **Pixel resolve:** about 0.17 s on the inline card (f202–212). On the end card the right thumbnail trails the left by 2–4 frames (measured).
- **Command chip:** 0.35x to a peak of about 1.1x, settled by f636 (0.35 s; overshoot est.). It shrinks out over f658–661, 1 frame before the cut.
- **Chat bubbles** scale from the tail in about 8 frames, ease-out (f664–672 measured, easing est.). Each reply pushes the stack up about 200 px (est.).
- **Usage meter:** 0 → 47% over f1080–1110. Increments rise then decay (2, 5, 6, 6 … 2, 1, 1), so it is **ease-in-out** (measured), not linear.
- Motion inside the clips (cap pop, emoji shatter, fibre burst) belongs to the outputs, not the reel's system.

## D. Composition
- **No narrator**; full-bleed throughout. Mean luma 74.9 (measured).
- Overlay layer: caption 0.188 H, chat stack 0.55–0.75 H, chip about 0.62 H, usage panel about 0.33–0.64 H (est.). A soft dark scrim sits behind the caption over the foam (est.).
- End card: headline 0.13–0.41 H, two thumbnails 0.44–0.78 H, caption 0.83 H.

## E. Transitions & editing
- events.json lists 12 hard changes (mean 1.63 s, median 1.05 s). **All 12 are true 1-frame cuts**: each is a single-frame diff spike with no blend. Three of them are grid steps (17.267, 17.617, 17.95). 19.033 (the end card) is also a cut, though it is flagged only as a caption change. 3.55–3.65 is the expand, not a cut.
- 14 shots: mean 1.52 s, median 1.15 s. A 3.2 s typing open, then about 0.6–1.4 s clips, one 3.27 s hold on the eye while the joke plays, and a 2.2 s CTA.
- The overlay never cuts. The bubble survives five clip changes and the 2x2 step, and is gone at 3x3.

## F. Audio sync
- 203 words/min.
- **Cuts land on phrase onsets** (cut vs word): 6.25/6.26 "or", 7.683/7.70 "Claude", 9.80/9.80 "You", 16.55/16.60 "With", 17.267/17.28 "make", 17.95/17.96 "your". The caption word starts 1–2 frames before the picture cut.
- Pauses become beats: the output plays alone (6.78–7.70), and the silent punchline bubble fills 16.18–16.60.
- SFX: everything is unverifiable except a weak candidate at 8.10 (the cap pop, 0.08 s after "can").

## G. Visual language
Proof over explanation: the input, then many outputs. The outputs share one look (glossy 3D macro, gold and amber, black or white sets), so ten clips read as one product. Claude brand cues bookend the reel, and real UIs ground every claim.

## Strongest techniques
- Text leads picture: the caption arrives 1–2 frames before each cut.
- A persistent overlay (chat, chip, meter) over a hard-cut showreel.
- An ease-in-out card expand from the tool's UI into the output.
- The silent punchline bubble in a VO pause.

## Reusable patterns
Existing: UI-PROMPT-TYPING, UI-CHAT-SEND-FLIGHT, FX-PIXEL-RESOLVE, TRN-CARD-TO-FULLSCREEN, CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-LIGHT-BG-INVERT, CAP-SCRIM-BAND (est.), TXT-CREDIT-LOWER-THIRD, TRN-SHOWREEL-HARDCUT, UI-COMMAND-CHIP, UI-CHAT-THREAD-STACK, AUD-SILENT-BEAT-REVEAL, DIA-VIDEO-WALL-SUBDIVIDE, UI-REDRAWN-INTERFACE, TXT-LIVE-COUNTER, DIA-BAR-COUNT, TXT-CTA-KEYWORD-ENDCARD, CAP-LOWER-RELOCATE.
NEW: AUD-CUT-ON-PHRASE (cut on a phrase's first word, caption 1–2 frames early; named in video_009's digest but never appended).

## Differences from house style
- No narrator, 60 fps, footage-driven (luma 74.9).
- Prior words are #A0A0A2, not #6C6C6C. There is a light-bg palette, and the caption relocates to 0.83 H on the end card.
- All hard cuts; the card expand is the only continuity move.
- The counter eases in and out, not expo-out.
- It is the same template as 007/008/009, with a new prompt and clip order (the eye shot is shared with 009), so it adds little new vocabulary.
