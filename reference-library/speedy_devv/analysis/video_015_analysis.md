# video_015 — The "keyframes" folder: the rules Claude reads to make these reels
Source: https://www.instagram.com/reel/Dfvatk4JSNf/ · 21.01s · 30 fps
Sampling: 2 contact sheets at 1 fps (21 frames) + 13 frame_strip close-ups at 30 fps (520 frames, about 17.3 s of 21 s frame by frame) + measure_frame/OpenCV samples on 10 frames. Gaps seen only on the sheets: 2.6–3.0, 6.0–6.6, 9.2–9.5, 10.8–11.1, 12.4–13.3, 14.6–15.0, 16.3–16.9.

## Summary
A self-referential payoff reel. It opens on the previous viral reel, counts its 13,883 comments, pulls back to a wall of people all asking for "FOLDER", drops that counter into a gold "keyframes" folder, opens it into a carousel of three rule cards (grab, show, check) that each demonstrate themselves, then feeds the folder into Claude Code, which renders the 9M-view reel the video started on. The prompt typed at the end is that reel's topic, so it loops. What makes it work is one container object (the folder) carrying the story from social proof to rules to tool, with zero hard cuts.

## A. Typography
- **Caption:** house style confirmed. Two lines, centred, block centre at 0.19–0.20 H (measured f29, f130), line run 68–70 px tall incl. descenders (measured). Active word Bold white #EEEDF1–#F8F8F8, prior words Regular ~#68686D (measured).
- **Keyword box:** fill ~#0C1117 area, stroke ~#5175B4 (measured median f355), used on almost every phrase: 14,000 · thing: · folder. · open · grab · show · check · this · topic.
- **Rule cards:** bold black sans rule sentence (~40–44 px, est.), mono filename "03-motion-and-sync.md" (~20 px, est.), mono grey note, tiny tracked uppercase tab label (GRAB/SHOW/CHECK). Paper #ECE6CF–#F4F1E2 (measured).
- **Counters:** wide-tracked tabular digits in pills; comment pill white then gold, views pill gold #F8E4A4 (measured median).
- **Terminal:** mono throughout, orange status text ("Reading the rules…", "typing"), green tick lines.

## B. Text animation
- Word blur-in is 1 frame (measured f1, f301, f345). Most words appear 0–0.14 s before speech ("grab" f301 vs 10.12, "9" f549 vs 18.44, measured). Exception: "Inside," shows at 7.20, 0.44 s early, filling the pause after "it." (measured f216).
- Keyword box builds over 3 frames (f305–307, f347–349; measured), one frame faster than video_001's 4.
- Nested caption inside the SHOW demo ("is smaller than your 👍 thumb") uses the same blur-in and grey prior words, plus an inline emoji. The rule shows itself working.
- Prompt typing ~2 chars/frame (41 chars in 21 frames, measured), then the composer border flips gold in 1 frame before sending.

## C. Motion design
- **Drum-roll counters** (OBJ-DIGIT-DRUM-ROLL): comments 1,240 → 13,883 over f13–f65 (1.73 s), expo-like ease-out (measured: 7,007 at f22, 11,07x at f30, 13,6xx at f48). Views 0 → 9,000,000 in 11 frames (f548–f559), landing with a warm bloom and gold sparkles exactly on "million" (measured).
- **Folder rise:** already at speed on the first frame, strong ease-out, no overshoot (centre 0.95 → 0.87 → 0.81 → 0.75 → 0.71 H on f145–f149, settled 0.58 by f158; measured).
- **Absorb:** the counter shrinks and drops into the folder (f166–f172), the folder lip glows, and a sheen sweeps over it (f177–f180) (measured).
- **Push-through:** the flap hinges open in 4 frames on "open", then swells and exits the bottom with a gold light spill (f211–f230) (measured).
- **Carousel:** fan-out in 8 frames, swaps in 5–6 frames with strong horizontal blur (measured). Demo windows wake left/centre/right at f251/f259/f268, roughly on "senior / motion / designer" (measured).
- **QA grid:** "frames checked" 0 → 4,714 over f416–f435; checks and red flags stamp on; the red "flickers" pill turns green on "before" (measured f437).

## D. Composition
- **No narrator at all** in this reel. Stage uses 0.28–0.78 H (rule card 824×960 px, 76% W, measured f355). Full-bleed renders run edge to edge under the caption.
- Background is **not pure black**: navy-black radial vignette, corner #050407, centre #0C141B (measured). Mean luma 44.2 (events), lifted by the gold folder and skin-tone macro.
- One hero object at a time (phone, folder, card, terminal), with neighbours cropped at the edges for depth. Overlays (counter pill) stay in screen space while the world moves under them.

## E. Transitions & editing
- events.json lists 5 hard changes (mean 3.49 s, median 1.67 s). None is a cut: 0.333 is a 3-frame snap pull-out into the phone, 9.867 a carousel blur swap, 17.467 a card-to-fullscreen, 19.3/19.467 a pull-out into the terminal thumbnail (all measured).
- Scene-level: 13 shots, mean 1.61 s, median 1.77 s. Very fast, but continuous: every shot hands its object to the next.
- Vocabulary: pull-out into UI, pull-back multiply, absorb, flap push-through, carousel swap, blur dissolve (terminal in, 4 frames), card promote to full-bleed.

## F. Audio sync
- 202.7 words/min. Visual beats land on stressed words: gold recolour on "same", flap on "open", pill green on "before", 9,000,000 on "million".
- Pauses (0.44–0.78 s) after "thing.", "folder.", "it." each carry a visual build (folder rise, flap, push-through).
- SFX: candidates at 0.85, 1.55 (strongest transient, 0.17 s from ",000") and 1.87 during the comment drum-roll, and 13.91 during the QA count. Probably tick sounds (unverified). All others sit within 0.1 s of a word.

## G. Visual language
Warm gold on navy-black is the palette: gold means "the answer" (FOLDER, folder, counters, views pill, composer border). Cream paper cards bring analogue warmth against dark UI. Real interfaces are redrawn (Instagram comments, Claude Code). Premium comes from honesty details (13,883 vs "14,000", "Magnified illustration" footnote) and from each rule card proving its own rule.

## Strongest techniques
- One container object carries the whole story: counter → folder → cards → composer chip → render.
- Self-demonstrating cards: a scrubber for "first second", a nested caption for "every word", a QA grid for "every frame".
- Recolour every instance of a keyword at once to turn a noisy wall into one signal.
- Loop bookend: open on the payoff, end on the prompt that makes it.
- Drum-roll counters that land on the spoken number with a bloom.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-INLINE-EMOJI-ICON, CAM-PULLOUT-INTO-UI, CAM-PULLBACK-MULTIPLY, OBJ-DIGIT-DRUM-ROLL, OBJ-FLYIN-BLUR, OBJ-ABSORB-INTO, FX-SHEEN-SWEEP, TXT-LIVE-COUNTER, TXT-LEADER-CALLOUT, TXT-SOURCE-FOOTNOTE, UI-REDRAWN-INTERFACE, UI-PROMPT-TYPING, UI-EMBEDDED-REEL-CARD, TRN-CARD-TO-FULLSCREEN, TRN-HERO-PROMOTE, TRN-BLUR-DISSOLVE.
NEW: FX-KEYWORD-RECOLOR (every instance of a keyword turns gold on cue) · TRN-FOLDER-OPEN-PUSHTHROUGH (flap opens, camera pushes through) · UI-CARD-CAROUSEL-FAN (stack fans to 3D carousel, one slot per keyword) · UI-RULE-FILE-CARD (markdown rule card with live demo window) · UI-QA-FRAME-GRID (frame thumbnails checked, red flag → green pass) · UI-FOLDER-DROP-ATTACH (folder shrinks into composer as path chip) · UI-STAT-PILL-COUNTUP (icon pill drum-rolls, lands with flash) · TRN-LOOP-BOOKEND (est.; opens on payoff, ends on its prompt).

## Differences from house style
- No narrator anywhere; stage extends to 0.78 H and full-bleed shots fill the frame.
- Background is a navy radial vignette (#050407 → #0C141B), not #000.
- Keyword box builds in 3 frames, not 4, and is used on nearly every phrase.
- Gold, not colour-coded tokens, is the single meaning colour.
- No true cuts at all; median shot 1.77 s, far faster than video_001's 5.84 s.
