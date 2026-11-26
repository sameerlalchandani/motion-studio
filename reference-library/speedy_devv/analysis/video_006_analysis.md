# video_006 — Grover's algorithm: the wrong answers shrink
Source: https://www.instagram.com/reel/Df7XLnBjv7C/ · 146.07s · 60 fps
Sampling: 8 contact sheets at 1 fps + 27 frame_strip close-ups (about 1,070 frames, roughly 37 s frame by frame; mostly every 2nd native frame, one window at full 60 fps) + measure_frame on 9 frames, row-luma scans on 3, motion.csv at 6 candidate cuts. Shots 6–7, 9–10, 16, 18–19, 23–25, 31, 33–35 internals come from the sheets only (est.).

## Summary
It opens on a myth ("tries every answer at once") and spends the reel replacing it with one picture: 1,000 suitcase-lock codes laid out as a 3D slab of tiles on pillars, where pillar height is the wave. Collapse, flip, average, mirror and 25 rounds are all state changes of that one set. A suitcase at the airport anchors the metaphor and pays off when the lid opens. What makes it work is that the set never changes: every tile *is* a lock, so the camera can dive from "1,000 codes" to "your suitcase" without a cut.

## A. Typography
- **Caption:** same face and size as house (line about 75 px tall; measured f5626). Top band centre **0.188 H** (measured f504, f1100, f7960). For 0–5.5 s, with no narrator, it sits **low at 0.740 H** (measured f60).
- Prior words are lighter than in 001: about **#999** rather than #6C6C6C (measured; 16-level quantised).
- **Keyword box** is brighter: fill about **#082850**, stroke about **#4CACF6** (001: #081528 / #4375CD) (measured f18, f504, f1100). It still has 2 handles.
- **Leader callouts:** tiny uppercase tracked white labels on hairlines (est. 14–20 px). **Readouts:** bold sans numerals, about 40–70 px (est.), for the counters, the doubling number and the temperature.
- Inline emoji before keywords (suitcase, eyes).

## B. Text animation
- Word blur-in takes about 2 native frames (1/30 s), landing 0–4 frames after the word timestamp ("computer" 1.10 → sharp f70; measured). The keyword box builds over about 6 native frames (f6–f12; measured).
- Phrase clear is 2–3 blank native frames; no grey frame was seen at the 30 fps sampling (measured f572–576).
- **Counters (all measured):** possible-codes 0→1,000 is **ease-in-out** over 1.05 s. TRIES 0→500 is **expo-out** over 0.9 s and hits 500 on the spoken "tries". The doubling counter runs 1→1,024 in 0.95 s. The temperature falls 288 K → 0.015 K **on a log scale, accelerating, at 2 significant figures** in about 2 s. The round label steps 1, 2, 5, 10, 15, 20, 25 about every 0.45 s.
- Labels blur in over 1–2 frames and ride with the 3D anchor.

## C. Motion design
- **Lock drums** spin with vertical blur, staggered by 6–8 native frames, and land on 999 by f1036 (measured).
- **Clone stream:** copies 000, 001, 002 … peel off about every 6 native frames and fill the grid while the camera pulls back (measured).
- **Tile pop-out:** a tile rises and flies toward the camera at about 6x (ease-out, 0.27 s). The return is ease-in (measured).
- **Red X slam:** 4 native frames from oversize to 1x, with a red glow, landing on "useless" (measured).
- **Flip:** the tile lifts, rotates 180° and hangs below the plane in 0.3 s (measured). The right pillar rises through the plane in 0.25 s (measured).
- **Light as state:** a beam drops and a ripple ring lights the floor in 0.3 s. A magenta or gold band sweeps the grid. Everything flashes white and decays over 0.27 s (measured).
- **Camera:** continuous dives, cranes and tilts of 0.5–1.2 s, ease-in-out. Two of the grid-to-tile dives are about 0.6 s each (measured).

## D. Composition
- **Full-bleed 3D, not pure black:** mean luma 55.4 (001: 25.5). The fridge, the airport and the copper chip are bright. A **dark scrim band** behind the caption (luma 16–60 vs 120–187 around it; measured f1740, f7560) keeps it readable. The airport has no scrim, and the grey prior words wash out there.
- The narrator is absent for 0–5.5 s; the stage then uses the whole frame and the caption drops to the empty narrator zone.
- One hero element at a time (a tile, a pillar, a lock), placed at 0.30–0.45 H. Callouts sit up-right of it.

## E. Transitions & editing
- events.json lists 17 hard changes (mean 8.11 s, median 3.47 s). Only **100.75 and 102.017 are true 1-frame cuts** (luma 31→17→31: a flat side-section insert). **3.767** is an instant colour drain. 8.633 is the white flash. 54.47 is a sustained colour wash. 63.58–63.73 and 76.2–76.4 are dive blur. 125.68 is a push. 130.37 is a glow match (all checked).
- Scene level: 34 shots, mean 4.3 s, median 3.9 s.
- Vocabulary:
  - Vertical push between scenes (0.25–0.5 s, both directions).
  - Shared-object match: tile↔suitcase lock and fridge glow↔chip macro, masked by a wheel spin or a bloom peak.
  - Zoom dive and pull-out.
  - Split-screen pane slide.
  - End-card vignette shrink.

## F. Audio sync
- 206 words/min. Visuals land on the word: the chip glows on "computer", the X on "useless", 999 on "1000", TRIES=500 on "tries", the lid opens on "opens".
- Pauses of 0.3–0.6 s precede scene changes (4.94 → narrator entry; 11.42 → airport).
- SFX can't be verified. Candidate transients sit ≥0.1 s from words at 18.21 (clone stream), 28.93 (chip dive), 63.96 (dive landing), 102.74 (pillar rise), 108.78/109.08/109.57 (round steps) and 140.56 (search pill).

## G. Visual language
"Looking" always has the same look: a scan line and viewfinder brackets, then a verdict (green check, red X, collapse). Magenta means the wave, with a footnote saying it's invisible in reality. Gold means the check. Grey means measured or dead. Honesty footnotes recur ("Illustration", "Values illustrative", "Not to scale", "Page 1 of the 1996 paper, redrawn"). It feels premium because one coherent 3D world carries an abstract idea, and every number is precise.

## Strongest techniques
- One persistent set (the amplitude field) carries the whole algorithm. You never re-establish context.
- The metaphor object is the data object (tile = lock), which allows seamless zoom-dives between story and abstraction.
- Counters with honest easing: the log countdown for temperature, expo-out for tries, stepped rounds.
- A consistent "observation" reticle grammar for a physics concept.
- A split-screen race to land the payoff numbers.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-SCRIM-BAND, CAP-INLINE-EMOJI-ICON, CAP-LOWER-RELOCATE (new trigger: narrator absent), TXT-LEADER-CALLOUT, TXT-LIVE-COUNTER, TXT-SOURCE-FOOTNOTE, OBJ-STAMP-SLAM, CAM-ZOOM-DIVE, FX-SCAN-LINE, FX-FOCUS-DIM, TRN-PUSH-UP-BLUR (slower here, both directions), UI-REDRAWN-INTERFACE, DIA-SCALE-REFERENCE.
NEW:
- DIA-AMPLITUDE-FIELD
- OBJ-DIGIT-DRUM-ROLL
- OBJ-CLONE-STREAM
- FX-OBSERVE-RETICLE
- FX-RIPPLE-SPREAD
- FX-ALL-FLASH-DECAY
- TRN-SHARED-OBJECT-MATCH
- TRN-ORTHO-INSERT
- DIA-DOUBLING-LIGHTUP
- DIA-ROUND-STEPPER
- DIA-SPLIT-RACE
- TXT-LOG-COUNTDOWN
- UI-PAPER-HIGHLIGHT
- UI-FOLLOW-ENDCARD
- CAM-CRANE-TILT

## Differences from house style
- 60 fps source (001 is 30 fps).
- Full-bleed bright 3D renders instead of objects on pure black, so the caption needs a scrim.
- The caption sits at **0.74 H** while the narrator is absent, then jumps to 0.188 H.
- Keyword box colours are brighter blue, and prior words are a lighter grey (#999).
- Almost no cuts: continuity comes from camera moves through one set rather than from promotes and docks.
- No objects fly in with blur from off-screen. Things rise out of the grid or are revealed by the camera.
