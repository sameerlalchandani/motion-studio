# video_020 — "/full-visual" skill demo: three prompts, three explainer reels, Comment FOLDER
Source: https://www.instagram.com/reel/DfbC4g9M22q/ · 17.2s · 30 fps
Sampling: 1 contact sheet (18 frames at 1 fps) + 7 frame_strip close-ups (6 at 30 fps = 240 frames over 0–1.33, 1.7–3.0, 4.0–5.3, 7.2–8.5, 10.1–11.4, 12.2–13.5; 1 at 10 fps = 37 frames over 13.5–17.17) + measure_frame on f30, f100, f450 + a motion.csv check of the 8.667 cut.

## Summary
A music-only product demo. The whole frame is a redrawn Claude mobile chat (dark theme) running the same loop three times: type a `/full-visual` prompt, send, watch the preview generate, see it expand into a finished explainer reel with a big view count. The three cycles sit in identical 130-frame slots, then a "Comment FOLDER" end card shows the reels drifting in a carousel. It works because repetition is the proof: same input gesture, three different topics, three view counts (9.9M, 358K, 115K).

## A. Typography
- **No caption band.** No karaoke caption on the outer layer; the only house-style caption type lives inside the embedded reels (word blur-in, blue selection box with 2 handles, inline 👍 emoji), so the house style shows up as product output.
- **App UI type:** Inter/SF-like sans. Composer text white about 44 px (est.); the `/full-visual` token and skill chip title in coral **#CE6C52** (measured). Chip subtitle grey #989187 at about 16 px cap (measured).
- **Result card title:** bold white sans ("keyboard explainer") over an italic serif "with Claude Code" (TXT-CREDIT-LABEL), then a dark pill "▷ 9,995,086 views" with bold tabular numerals and grey "views".
- **End card (measured f450):** coral asterisk 120 px; "Comment" bold white, 417 px wide (~39% W); **"FOLDER"** bold coral #CE6C52 with curly quotes, 144 px tall block, 970 px wide (90% W); "to get the link" bold white, 569 px wide.

## B. Text animation
- **Typing:** 1 character per frame (measured: 34 chars in 32 frames), each keystroke shows the iOS key-preview popup and the suggestion bar echoes the current word in quotes. Shift lights for capitals.
- **Slash autocomplete:** "/" brings the command chip in 1 frame (f131→f132); "/fu" snaps to coral "/full-visual " in one frame (f143→f145) (measured).
- **Title:** 2-frame blur-in (measured f81–83, f227–228).
- **Views counter:** expo-out over 14 frames, 40,465 → 358,111; fractions 0.28/0.49/0.64/0.76/0.82/0.88/0.95/0.97 on successive frames (measured). Moving digits are vertically blurred, settled ones sharp.
- **End card:** a stagger of blur-ins: asterisk + "Comment" f391–393, "FOLDER" f393–396 with a slight rise, "to get the link" f398–400 (measured). Roughly 3 frames per line.

## C. Motion design
- **Send flight:** the prompt leaves the composer and flies up-right into the user bubble over 6–8 frames while the keyboard slides down and the composer fades (measured f33–39, f303–311).
- **Progress fraction** n/3 in the header rolls vertically in 2 frames on send (measured).
- **Generation:** the preview is a dark dot-matrix "LED" grid; green/orange tinted shapes appear, then blocks swap to the real render (~0.3 s, measured f53–63, f324–332).
- **Card expand:** the preview grows from about 0.6 W to 0.76 W and recentres in about 6 frames, while the thread above fades (measured f69–75). Ease-out (est.). It stops short of full-bleed and keeps the app chrome.
- **Carousel:** linear right-to-left drift of about 0.13 W/s (est.); the centre card is larger and brighter.

## D. Composition
- Warm near-black **#1B1B16** background (measured), not #000. Mean luma 33.
- No narrator at all on the outer layer. He appears only inside the 115K reel thumbnail on the end card, as that reel's own content.
- Zones are the app's own: top bar y 60–86 px, composer about 0.52–0.57 H over the keyboard (0.62–1.0 H), expanded card x 129–950, y ~140–1500 (7–78% H), with "Reply to Claude…" pinned at about 0.94 H.
- One focal object per phase: composer, then preview, then big card.

## E. Transitions & editing
- **Three true hard cuts** at 4.333, 8.667 and 13.0 (frames + 1-frame metric spike). 12.433 in events.json is a chip burst inside the embedded reel, not a cut.
- Shots: 4.333 / 4.333 / 4.333 / 4.17 s (mean 4.29, median 4.33). The events.json summary (mean 3.43, median 4.17) is skewed by that false candidate.
- Inside each slot everything is continuous UI state change, with no cuts. The cut always lands on an empty composer with the keyboard already up.

## F. Audio sync
- No VO: the transcript is song lyrics, so words/min is meaningless.
- Transients repeat at about 0.60 s (≈100 BPM, est.). The cuts sit on a fixed **130-frame grid** that is not beat-locked (4.333 s ≈ 7.2 beats; cut 4.333 is 0.42 s after transient 3.91). Timing is template-driven, not music-driven.
- SFX unverifiable (possible key clicks are not separable from the music).

## G. Visual language
A faithful Claude mobile UI (Chat/Code toggle, coral asterisk, warm dark greys) used as the stage, with the brand coral as the only accent, carried straight into the CTA. Reels-within-the-reel serve as proof, and the view counts serve as social proof. It feels premium because it never fakes the UI. Every step is a real app state, and the product's own output (house-style captions, 3D scenes) is what gets showcased.

## Strongest techniques
- One state machine repeated in identical slots: the format itself is the claim.
- Key popups + 1 char/frame typing make a fast, believable prompt.
- Dot-matrix pixel resolve reads as "generating" without a spinner.
- Expo-out views counter with blurred moving digits as the payoff of each cycle.
- End-card carousel reuses the three results plus older hits as a proof row.

## Reusable patterns
Existing: UI-PROMPT-TYPING, UI-KEY-PREVIEW-POPUP, UI-CHAT-SEND-FLIGHT, OBJ-DIGIT-DRUM-ROLL (n/3 header), FX-PIXEL-RESOLVE, TRN-CARD-TO-FULLSCREEN (stops at 76% W), UI-EMBEDDED-REEL-CARD, TXT-CREDIT-LABEL, UI-STAT-PILL-COUNTUP, TXT-CTA-KEYWORD-ENDCARD.
NEW: **UI-PROMPT-RESULT-LOOP** (prompt → generate → result card → views, repeated in fixed 130-frame slots with an n/3 header) · **UI-REEL-CAROUSEL-MARQUEE** (playing reel cards drift under the CTA, centre card larger, est.).

## Differences from house style
- No caption band, no keyword box on the outer layer, no narrator: the frame is 100% app UI.
- Background is warm #1B1B16, not pure #000; the accent is Claude coral, not the blue selection box.
- Music-only, with cuts on a fixed slot grid rather than speech or the beat.
- Card expand keeps the app chrome instead of going full-bleed.
