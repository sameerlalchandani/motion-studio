# video_003 — Your touchscreen doesn't feel your finger, it feels missing charge
Source: https://www.instagram.com/reel/DeW3kuNM2v5/ · 84.52s · 60 fps
Sampling: 5 contact sheets at 1 fps + 17 frame_strip close-ups (6 at 60 fps, 11 at 30 fps; 680 frames, about 17 s frame by frame) + measure_frame/OpenCV pixel reads on 8 frames. Shots 10, 13, 15, 18, 19 and 21 internals come from the sheets only (est.). Frame numbers are 60 fps frames.

## Summary
Hook: a fingertip and a pen over the same magnified screen cut-away. The finger pulls the gold charge arcs up; the pen gets nothing. The reel then explains the wire grid, the per-crossing charge and the "dip" readout, and replays the same test with a glove, a water drop and a conductive-thread glove. It ends by pulling out into an Instagram UI for the CTA. What makes it work is one persistent **cross-section set** that every subject is dropped onto, so each comparison reads instantly, plus a number row that reports the result.

## A. Typography
- **Caption:** Figtree-like. Single line centred at **y 357 px = 18.6% H** (measured, same as 001). "and" is 54 px ascender height and 119 px wide (measured), so slightly larger than 001 (est. 68–72 px). Active word white #F8F8F8; prior words about #686868 (measured).
- **Keyword box:** stroke about #4878C8 (measured), dark navy fill, 2 handles. Same as 001.
- **New: inline emoji icons** before concrete nouns (📱 phone, ⚡ electricity, 💧 salty, 🧤 gloves, 🌧 rain, 💦 wet).
- **Readout row:** mono digits, 25 px cap height at y 0.735 H (measured). Rest values are grey #9E9FA2 and changed values white (measured).
- **Callouts:** small tracked uppercase white labels on hairline leaders (GLASS, CHARGE, CROSSING, WOOL, CONDUCTIVE THREAD), about 20–24 px (est.).
- **Stat:** "120 scans a second" with a big number and a two-line label, plus "Apple, iPhone X and later" as the source. Footnotes: "Magnified illustration", "Values illustrative", "Texas Instruments".

## B. Text animation
- Word blur-in is **1 frame at 60 fps** (f15 blurred, f16 sharp; measured). The previous word dims **one frame before** the next word arrives (f14). Icons arrive on the same frame as their word.
- Keyword box builds in 4 frames at 60 fps (f19–f23, so about 2 frames at 30 fps; measured). That is twice as fast as 001.
- Phrase clear: last frame, then **4 blank frames at 60 fps** (f1118–f1121; measured), so the same timing as 001 in real time.
- Callouts: the leader draws first, then the label blurs in 4 frames later (f1432 → f1436; measured).

## C. Motion design
- **Field arcs**: an idle shimmer, which bends and streams into a conductor over about 0.3 s (measured bursts).
- **Readout counters** count down irregularly and decelerate: 100→81/62/84 over f2252–f2282 (0.5 s, ease-out; measured). A white pulse runs along the electrode row first, so the "scan" is visible.
- **Lattice trace**: rows draw left to right with comet heads, about 2-frame stagger (19.93–20.40; measured). A **reveal band** shows the "invisible" wires only inside a moving light band (17.73–18.50; measured). A **scan line** descends linearly through the value matrix.
- **Drop splat** at 62.35–62.50: fall, squash into a dome, splash (measured). Under the drop the same 81/62/84 values appear as under the finger, which is the visual proof.
- **X-ray cut-away**: the finger turns translucent to show Na+ and Cl- ions (est.).
- Fast moves carry directional blur and no overshoot, as in the house style.

## D. Composition
- **No narrator anywhere in the reel.** The stage is full-bleed 0.26–1.0 H. The caption sits on a dark top gradient band about #101010 (measured), **not pure black**. Mean luma is 49.8.
- The cross-section stack spans the full width at about 0.55–0.75 H. Subjects enter top-left into 0.28–0.58 H. Phone scenes centre the device at 0.30–0.80 H.
- There is one focal subject at a time. Comparisons happen across time, on the same set, rather than side by side.

## E. Transitions & editing
- events.json lists 25 hard changes (mean 3.25 s, median 2.11 s), but most are camera moves: 3.767 is a truck pan, 40.117/40.2/40.35 are one orbit, 79.65 is the pull-out. Scene-level count is **21 shots, mean 4.0 s, median 4.35 s**.
- Transition vocabulary: **push-up with vertical motion blur** (8–10 frames at 60 fps, used 4 times between the phone world and the cut-away; measured), zoom-dive (into the glass, into a crossing with tilt, into the glove tip), pull-out, **orbit reveal** from side to overhead (0.22 s; measured), blur dissolve (0.2 s), and a final **pull-out into the UI**.
- True cuts are likely at 49.4, 63.87, 68.57, 72.58 and 73.67 (est., not close-up checked).

## F. Audio sync
- 199.5 words/min. Caption words land within ±0.1 s of speech. "phone" appears 0.05 s early, "rows" 0.13 s early, "Imagine" 0.08 s late (measured vs whisper).
- Visual beats hit words: arcs on "charge" (26.20), touch ring on "touch" (44.36), arc isolation on "missing" (76.88), and the Follow tap 0.1 s before "Follow".
- 24 transients sit ≥0.1 s from word starts. The strongest SFX candidates are 13.40 (snow), 58.83 (screen change), 68.80 (cut to cut-away), 27.61 (pull-out) and 32.71 (ions). All are unverified.

## G. Visual language
A dark macro world of warm skin, gold field lines, an RGB subpixel strip, knit and glassy drops. Gold means charge, white numbers mean "changed", grey 100 means "at rest". Honesty markers ("Magnified illustration", "Values illustrative", cited specs) and redrawn real UIs (iOS, Instagram).

## Strongest techniques
- One persistent cut-away set used as the experiment's control.
- A readout row turning the effect into numbers; identical values prove drop = finger.
- The reveal band shows "invisible" wires.
- Orbit reveal: 2D slice to 3D grid in 0.2 s.
- The CTA pull-out makes the reel itself the stage.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-SCRIM-BAND (dark top gradient over full-bleed stage), OBJ-DROP-IN-BLUR, TXT-LIVE-COUNTER, TXT-SOURCE-FOOTNOTE, UI-REDRAWN-INTERFACE, FX-SHEEN-SWEEP, CAM-ZOOM-DIVE, TRN-BLUR-DISSOLVE, FX-FOCUS-DIM.
NEW: CAP-INLINE-EMOJI-ICON · DIA-CROSS-SECTION-STACK · DIA-FIELD-ARCS · DIA-NODE-READOUT-ROW · FX-REVEAL-BAND · DIA-LATTICE-TRACE · FX-SCAN-LINE · TRN-PUSH-UP-BLUR · CAM-ORBIT-REVEAL · FX-XRAY-CUTAWAY (est.) · OBJ-DROP-SPLAT · UI-TOUCH-RING (est.) · CAM-PULLOUT-INTO-UI · UI-TAP-DEMO · TXT-LEADER-CALLOUT · CAM-TRUCK-PAN.

## Differences from house style
- **No narrator at all**; the stage is full-bleed to the bottom edge.
- The background is **near-black #101010–#181818 with vignettes**, not #000.
- The source is **60 fps**. Word blur and box build are 1 and 4 frames at 60 fps, which is half the real-time duration of 001's box.
- The previous word dims one frame *before* the next word appears.
- Inline emoji icons in the caption.
- Labels are white with hairline leaders, not grey labels under the object.
- Continuity comes from returning to one set, not from promoting or docking elements.
