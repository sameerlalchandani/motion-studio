# video_013 — How these reels get made: five steps with Claude
Source: https://www.instagram.com/reel/DfwtI-Vs8NB/ · 56.52s · 30 fps
Sampling: 3 contact sheets at 1 fps (57 frames) + 15 frame_strip grids at 30 fps (600 frames) + 9 custom-crop grids sampled every 1–3 frames (339 frames) + pixel measurements on 4 frames. Cut points for shots 3, 10, 12, 16 and 18 come from the sheets and events.json only (est.).

## Summary
A two-character dialogue on a full 3D moon set (no black stage). "My videos aren't going viral" is answered with proof (a 39.2M-view wall), then five steps under a chapter pill with progress dashes: one line, sources, code not AI video, self-check, local render. Then the cost, a recap that expands the picked opening into the real reel, and a typed-comment CTA. Every claim gets a small redrawn UI floating above the 3D action, which carries the explanation.

## A. Typography
- **Caption:** 1–3 word chunks, all white (#FEF9F6) Bold, Inter/SF-like, cap height ~57 px, so ~80 px (7.4% W) (measured). Centred at **y ≈ 1306 px = 0.68 H** (measured), over the subject, not in the top band. There's no grey dimming of earlier words.
- **Keyword pill:** one stressed word per chunk sits in a white rounded pill (#F8F8F8–#FDFDFD, radius ~18 px, 88 px tall) with near-black text #0A090A (measured, f350). The same pill is reused inside terminal output ("subscription").
- **Chapter pill:** dark pill #18171A, ~540 × 84 px, centred at 0.126 H, grey #BCBBBE prefix ("STEP 1 ·") plus a bold white title. Cap height 31 px, so ~44 px type (measured). Below it are 5 dashes, 44 × 8 px, 14 px gaps, active #FCFCFC and inactive #4C4C49 (measured).
- **Panels:** fill #141316, ~0.07–0.94 W (measured). They have tiny tracked uppercase grey titles, white bold claims, mono (JetBrains-like) terminal and code text, and ~100 px bold counters with a small grey "/ total" suffix (measured).

## B. Text animation
- Caption chunks **scale-pop**: width 0.89–0.93 → 1.01 → 1.0 over 3–4 frames (measured f341–345, f418–421, f888–891). Exit is instant on the next chunk.
- A chunk appears on its first word (±0.1 s, measured on "not AI video", "my iPhone"), so later words in the chunk are shown up to 0.6 s early.
- Terminal typing runs ~22 chars/s and trails the voice by 0.1–0.3 s (measured). The block cursor blinks at ~0.5 s. The recap retypes at ~45 chars/s.
- Pill text hard-swaps on cuts and also re-titles sub-beats without advancing the dashes ("YOU NEVER TOUCH THE CODE").
- Counters swap format at the end: 39,209,613 becomes "39.2M views" in 1 frame (f160).

## C. Motion design
- Notifications and the negation tag slide in with motion blur in 4–5 frames, ease-out, no overshoot (measured).
- **Counters:** total views 0 → 39.2M over 33 frames and render frames 0 → 4,714 over ~46 frames, both **easeInOutCubic** (measured fit within ~0.05). That is an S-curve, not the house expo-out. The in-reel view counter and the cost counter step with playback.
- Tile promote: the thumbnail accelerates out of the wall into a centred playing card in 10 frames (f287–296), the label blurs off, and playback starts.
- Code builds the world: keycaps rise from the floor as "keys: 26" types, and bubbles slide in on the "typed:" line (f942–981).
- QA rings draw on in ~12 frames, then crossfade to the fixed frame with a FIXED chip, staggered about 4 frames apart.
- The 3D camera does the bigger moves: a wall push-in (4.3–5.3 s, est.) and a reverse angle over the shoulder. Confetti closes the reel.

## D. Composition
- Three layers: chapter pill (0.11–0.16 H), UI panel (0.13–0.36 H), and the 3D scene full-bleed with the caption at 0.68 H. The narrator zone is the main subject here, so the caption sits over it and the top 40% stays free for UI.
- Panels are always full card width and dark, with one focal UI at a time. The background is busy (sun, earth, moon dust), so mean luma is **55.9** (measured), about twice the house range.

## E. Transitions & editing
- events.json lists 21 hard changes (mean 2.57 s, median 2.38 s). I confirmed true 1-frame cuts at 3.133, 7.5, 11.333, 13.833, 16.0, 29.033, 38.067, 45.233, 47.5, 51.767, 54.433 and 55.133. 23.533 is a panel blur-dissolve with a continuous background, and 53.8 is a card-to-fullscreen.
- 20 shots: mean 2.82 s, median 2.82 s. Coverage is shot/reverse-shot dialogue: a close-up for questions and a wide or box shot for answers.
- Overlays survive cuts: the 39.2M card across 6.1, the pill everywhere, and the composer across 55.133 (where confetti fires).
- Panel swaps blur-dissolve over 3–4 frames, often on top of a hard cut.

## F. Audio sync
- 185 words/min. UI beats land on words: the pick outline on "pick", the stamp right after "fact", the patent chip on "patent", the X tag 0.1 s after "AI", the fix swap on "fix", and FOLDER typed while "folder" is spoken.
- Pauses of 0.3–0.5 s sit before most speaker-change cuts (2.82 → 3.13, 13.74 → 13.83).
- SFX candidates: 29.18 (0.32 s from any word, a whoosh just after a cut), 10.53 (click as the reel starts), 31.93 (keys rise) and 42.34. The rest is unverifiable.

## G. Visual language
Playful 3D set, sober UI. Every UI is a redrawn real tool (lock screen, terminal, code editor, voice-gen credits card, comment box) in one dark-panel system. Green means verified, red means rejected, and white pills mark emphasis. Proof comes before process, and the recap expands into the actual reel the prompt produced.

## Strongest techniques
- Chapter pill + 5 progress dashes turn a dialogue into a numbered tutorial.
- Code typing builds the 3D world in sync, which shows "not AI video" instead of saying it.
- A source checklist with a "CUT · NO SOURCE" stamp makes rigour visible.
- The picked option expands to full screen and becomes the real result.

## Reusable patterns
Existing: CAP-PHRASE-SCALE-POP, CAP-KEYWORD-PILL, TXT-CHAPTER-PILL, CAM-DIALOGUE-COVERAGE, OBJ-OVERLAY-RESLOT, TXT-LIVE-COUNTER, CAM-ZOOM-DIVE, TRN-HERO-PROMOTE, UI-EMBEDDED-REEL-CARD, UI-PROMPT-TYPING, OBJ-STAGGER-POP, FX-FOCUS-DIM, OBJ-STAMP-SLAM, UI-CHECKLIST-CHIP, TRN-BLUR-DISSOLVE, UI-REDRAWN-INTERFACE, TRN-CARD-TO-FULLSCREEN, UI-COMMENT-CTA-SHEET, FX-CONFETTI-BURST.
NEW: UI-LOCKSCREEN-NOTIF-STACK · OBJ-WALL-RISE-GRID · TXT-STEP-PROGRESS-DASHES · UI-OPTION-PICKER · UI-SOURCE-CHECKLIST · TXT-NEGATION-TAG · DIA-CODE-BUILDS-WORLD · UI-QA-CIRCLE-FIX (close to video_015's UI-QA-FRAME-GRID, but uses a ring draw and a before/after swap) · UI-RENDER-PROGRESS.

## Differences from house style
- Full 3D environment instead of black, with luma 55.9.
- Caption sits at **0.68 H** as white chunks with a pill keyword. There's no word-by-word dimming and no blue box.
- UI lives at 0.11–0.36 H. Counters are easeInOutCubic, not expo-out.
- Mostly hard cuts (dialogue coverage). Overlays carry the continuity across them.
