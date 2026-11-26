# video_008 — Claude Code's /full-visual makes explainer videos (showcase + "comment FOLDER")
Source: https://www.instagram.com/reel/Df8AUkOiXIY/ · 22.23s · 30 fps
Sampling: 2 contact sheets at 1 fps (23 frames) + 13 frame_strip close-ups at 30 fps, full crop (~480 frames, ~16 s of the 22.2 s frame by frame) + pixel measurements on 6 frames (f0, f30, f130, f440, f590, f640/f660).

## Summary
A promo for a Claude Code skill, built on the same template as video_007. A redrawn Claude mobile app types and sends "/full-visual what happens if the Earth were flat", renders the result and expands it to full-bleed. Ten generated explainer clips then hard-cut by as proof, while a WhatsApp-style thread on top tells the story (an editor quotes $150 a video, "Nah, I'm good"). The clip subdivides into a wall of clips with a usage meter, and the reel closes on "Comment FOLDER". The proof never stops moving under a calm, persistent overlay.

## A. Typography
- **Caption:** house position confirmed, centre **0.188 H** (measured f130). Ascender 55 px, so about 64–68 px Figtree-like. Active word Bold #F4F6F7. **Prior words are lighter, ~#A4A4A1** (measured f30), than video_001's #6C6C6C.
- **Keyword box:** the 2-handle box, used on almost every phrase (15 in 22 s).
- **End card:** "Comment" white bold (67 px line). **"FOLDER"** heavy grotesk in Claude orange **#D77351**, 140 px tall and 709 px wide (66% W), with separate curly quotes. Subline white bold, about 46 px (est.). The caption **relocates to ~0.83 H** (measured).
- **Credit lower-third:** bold sans title over a grey italic-serif "with Claude Code" at ~0.83 H (est.).
- **Bubbles:** about 44–48 px regular sans (est.), with 9:41/9:42 timestamps and ticks.

## B. Text animation
- Word blur-in takes 1 frame (f1, f10; measured). Frame 0 has no caption.
- Phrase clear is 2 blank frames (f207–208, f299–300; measured). At 7.0 the new word **leads the cut by 1 frame** (f209 "Or", f210 cut).
- Credit swap: the label is gone on the cut and the new one blurs in from cut+2 over 4 frames (f212–216; measured).
- End card builds on the spoken words: "FOLDER" blurs in over 4 frames on "folder" (f619–622), and the subline over 3–4 frames on "and" (f634–638) (measured).
- App typing runs at ~1 char per 1–2 frames with an iOS key popup per press (f33–f39; measured).

## C. Motion design
- **Pixel resolve:** LED dot grid → coloured mosaic → sharp frame in 7–8 frames (f125–131, f603–612). Two cards are staggered by ~3 frames (measured).
- **Card to full-bleed:** 32% W → 88% W → full in **2 frames** (f132–134; measured). video_007 logged ~4 frames.
- **Chat bubbles:** scale up from ~0.4 at the tail with a fade over 4–5 frames, ease-out, no overshoot. Older bubbles slide up in sync, with per-frame shifts of ~80/60/32/20/28 px (f519–523; measured).
- **Usage counter:** 0 → 47% in 16 frames: 1, 4, 10, 16, 22, 27, 32, 36, 39, 41, 43, 44, 45, 46, 46, 47 (measured). That's CSS-"ease"-like with a slow start, **not expo-out**. Bars #2875D1 track it. The panel itself rises and fades in over 5 frames (f565–569).
- Clip content (generated, not overlay): globe flattening, motion-blurred pull-out, ring zoom through clouds, pulse-ring highlight, glowing wire.

## D. Composition
- **No narrator at any point.** Overlays sit in a 0.45–0.72 H band; the caption stays at the top.
- UI and end card use warm near-black **#1B1B16** (measured), not #000, which bookends the reel in the app's palette.
- Montage clips are full-bleed and bright (mean luma 47.4). No caption scrim is visible (est.), so grey prior words go weak over the map shot.
- Outgoing bubbles are right-aligned (69% W, x 230–979; measured), incoming left. New bubbles enter at a bottom slot ~0.65 H (est.).

## E. Transitions & editing
- events.json: 12 hard changes, mean 1.71 s, median 1.1 s. Scene level gives 13 shots.
- 10 are 1-frame hard cuts (7.0, 8.467, 9.467, 10.567, 11.8, 12.433, 13.333, 14.1, 17.567, 20.1).
- The others: 4.233 is the card expand, and 18.267 / 18.567 are wall subdivisions (a third step at 18.933).
- The 11.8 cut hides behind a light flare in the outgoing clip (f351–353).
- The 30,406 px/s flow peak at 12.43 is a cut artefact.
- Rhythm: 4.4 s of UI build, then ~1 s cuts, then a 2.1 s end card.

## F. Audio sync
- 200 words/min.
- Cuts land on word onsets ("You" f317 exact, "When" f354, "all" f284).
- "Nah, I'm good." lands inside the 0.42 s pause after "video." as the punchline. The reply bubble arrives on "he" (14.14).
- The counter finishes right before "allows" (19.54).
- SFX: only 1.95 (0.11 s from "if", during typing) is a weak keyboard-tick candidate. Everything else is unverifiable.

## G. Visual language
Product-native: the real app is redrawn (keyboard, slash autocomplete, usage meter), with Claude orange as the only accent. Proof by volume: ten polished clips in 14 s, then a wall of them. A familiar messaging UI carries the narrative instead of graphics.

## Strongest techniques
- Type → send → pixel-resolve → full-bleed: the product's output becomes the video.
- A persistent chat thread turns a montage into a story.
- Wall subdivision says "as many as you want" without text.
- A real usage meter kills the objection, easing to modest numbers.
- The keyword CTA builds word by word in the brand colour.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, UI-REDRAWN-INTERFACE, UI-PROMPT-TYPING, FX-PIXEL-RESOLVE, TRN-CARD-TO-FULLSCREEN (2 frames here), TRN-SHOWREEL-HARDCUT, UI-CHAT-THREAD-STACK, UI-COMMAND-CHIP (static here, no pop), DIA-VIDEO-WALL-SUBDIVIDE, TXT-CTA-KEYWORD-ENDCARD, TXT-LIVE-COUNTER, DIA-BAR-COUNT, TXT-LEADER-CALLOUT and CAM-ZOOM-DIVE (inside clips), TXT-CREDIT-LABEL (swaps on cuts: blur-in 2 frames after), CAP-LOWER-RELOCATE (end card).
NEW: none. TXT-CREDIT-LOWER-THIRD was appended to patterns_seen.txt in a race with video_009's TXT-CREDIT-LABEL. It's a duplicate; use TXT-CREDIT-LABEL.

## Differences from house style
- No narrator; the full frame is used.
- Warm #1B1B16 instead of #000 in the UI and end card. The middle section is full-bleed footage.
- Prior caption words are ~#A4A4A1, lighter than #6C6C6C.
- The caption drops to ~0.83 H on the end card.
- Counters use a slow-start ease, not expo-out.
- Editing is cut-driven (~1 s hard cuts), not continuity-driven.
- No source footnotes. Credits name the tool instead.
