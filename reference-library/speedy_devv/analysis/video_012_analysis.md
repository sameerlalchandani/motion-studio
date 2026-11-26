# video_012 — Why a 16 GB Mac beats a 32 GB PC (unified memory)
Source: https://www.instagram.com/reel/DfzVd7dMpGl/ · 62.74s · 30 fps
Sampling: 4 contact sheets at 1 fps + 20 frame_strip close-ups (18 at 30 fps, 2 at 15 fps; 775 frames, about 26 s frame by frame) + measure_frame.py on 9 frames. Shots 5, 7 (parts), 17 and 19 come from the sheets only (est.).

## Summary
Hook, metaphor, payoff. It opens on a live race (M5 MacBook vs a 32 GB gaming laptop), then turns the PC over, opens it and turns its motherboard into an isometric city: separate buildings for CPU, GPU and RAM, with couriers carrying photocopies down a narrow highway. "Broke all of that" shatters the city away to leave one M5 chip. Its die regions tint in the same colours, and the memory package grows into a round meeting table where the GPU reads the CPU's document without copying. Then it unwinds back to the chip, drops it into a laptop and lands a 2.6x stamp. What makes it work is one colour legend shared by caption and stage, and continuous camera moves with no real cuts.

## A. Typography
- **Caption:** Figtree-like, same house style. Centred at **0.188 H** (measured; box bbox y 306–414). Active word Bold #FFF, prior words ~#686868 (measured).
- **Keyword box in legend colours (NEW).** Same 2-handle box, but tinted per entity (measured, 16-level bins): CPU purple stroke ~#B888E8 / fill ~#281838, GPU green ~#88B828 / ~#182808, RAM gold ~#E8C858 / ~#282808, negative red ~#E84868 / ~#280808. Neutral words keep blue ~#4878D8 / #081828.
- **Stage labels:** 3-line leader labels (uppercase role / real part / metaphor, e.g. PROCESSOR / Core Ultra 7 255HX / the brain). Block 261 px wide, lines 22–25 px tall, #DADADA over #ADADAD (measured). Uppercase tracked bracket labels on the chip (CPU · 10 CORES, ONE DIE, UNIFIED MEMORY · 16 GB).
- **Big numerals:** "16 GB" / "32 GB" bold white with small "GB". They act as persistent anchors across three scenes.

## B. Text animation
- Word blur-in takes 1 frame. The box builds 2–3 frames after the word ("company." f259→f262, "SoC." f873→f876; measured). Captions trail Whisper word starts by 0 to 0.3 s ("processor," on time; "company." +0.3 s; measured vs ±0.1 s transcript).
- Leader labels blur in **line by line on the spoken words**: the third line "the brain" lands at f308, 0.2 s after the word (measured).
- The "SoC" bracket label types out to "System on a Chip" (est.).
- Phrase clear is as in the house style: grey, then blank (f889–890; measured).

## C. Motion design
- Opening fly-in is already at speed on frame 0 and settles by f12, no overshoot (measured). Race counters run linearly at 1.23 vs 0.41 %/frame, a ratio of about 3 (measured).
- **Flip to underside:** the lid closes (f150–157), then a 180° flip in 7 frames, ease-in-out (f164–171; measured). The 44,698 px/s flow peak is this flip. The same idea returns when a memory package hinges up to show its solder balls (f1081–1086).
- **Board to city:** a 0.43 s tilt (f243–256) and an extrude. Windows fill in legend colour over 4–8 frames (measured).
- **Shatter-isolate:** fracture hairlines (f817–820), then shards rotate and fall with blur for 14 frames, ease-in (measured).
- **Lid wipe** of 8 frames with a bright edge (f897–905), then per-region tints (measured CPU f935).
- **Read beam:** a green comet line from GPU to document over 18 frames, landing on "read". Then green line-by-line highlights at about 2–3 frames per line (measured).
- **Zero drop:** a 3D red "0" falls 6 frames (ease-in), squashes, and a ring expands to f1440 (measured).
- Bars grow expo-out to 9.0 in about 11 frames. The 2.6x stamp slams in 4 frames at about −20° with a ring (measured). Sheens recur on the chip, memory and screens.

## D. Composition
- **No narrator for 0–7.6 s**; he rises in over f234–239. Before that the stage uses 0.30–0.62 H, after it 0.26–0.62 H.
- One hero per beat: a laptop, a building, the chip, the table. Labels sit top-left or bottom-left on hairline leaders, away from the narrator zone.
- Mean luma 25.6 (events.json). Black ground, but the macro memory shots fill the stage with gold.

## E. Transitions & editing
- events.json: 8 hard changes (mean 6.97 s, median 3.73 s), and **none is a plain cut**. 15.467 is a truck pan, 21.9/22.03 are snap-zoom steps, 25.77–26.27 is a rush pull-out, and 50.9 is a 1-frame snap scale-down of the same chip.
- Scene level: 21 shots, mean 2.99 s, median 2.77 s.
- Vocabulary: hero promote, flip, orbit/tilt, truck pan, **stepped snap zoom** (3 one-frame jumps ~4 frames apart), rush pull-out plus in-place board dissolve (4 frames), shatter, dive into metaphor and **reverse unwind** out of it, absorb into laptop, a 4-frame fade under persistent numerals, and a 2-frame fade to the end card.

## F. Audio sync
- 209 words/min. Beats land on words: "broke" shatter (+0.27 s), "read" beam arrival, "Zero" drop start, "soldered" hinge (+0.1 s), "smoothly" stamp.
- Pauses of 0.3–0.5 s sit before "But on an Apple Silicon chip" and around "Zero copies, zero couriers"; the drops fill them.
- SFX candidates (≥0.1 s from words, est.): 39.72 (disc emboss), 54.54 (bars start, strength 1.85), 57.89 (chip sheen), 9.34 (windows light), 1.51–1.61 (opening). The rest are unverifiable.

## G. Visual language
Real hardware redrawn faithfully (Legion underside, M5 package with real part numbers, LocalScore data), then turned into a metaphor built *from* that hardware, so the metaphor never feels pasted on. One colour legend runs through caption, buildings, die regions, beams and the final share diagram. Red only means waste. It feels premium because of continuity: one camera path from laptop to street level to die to table and back.

## Strongest techniques
- Caption keyword box doubles as the colour legend for the stage.
- Metaphor grown out of the real part, then reversed back into it.
- Shatter-isolate on "broke": a verb staged literally.
- Absence shown as a ghost slot filled by a dropped zero.
- Persistent 16 GB / 32 GB numerals carry the argument across scene swaps.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, OBJ-FLYIN-BLUR, TXT-LIVE-COUNTER, OBJ-STICKER-POPOUT, TRN-HERO-PROMOTE, CAM-ORBIT-REVEAL (top-down to isometric/oblique), CAM-TRUCK-PAN, CAM-ZOOM-DIVE, TXT-LEADER-CALLOUT, TXT-SPEC-LABEL-FADE, TRN-BLUR-DISSOLVE, FX-RIPPLE-SPREAD (ring only), FX-SHEEN-SWEEP, DIA-DIMENSION-CALLOUT, OBJ-ABSORB-INTO (chip docks into logic board), UI-REDRAWN-INTERFACE, DIA-BAR-COUNT, OBJ-STAMP-SLAM, TXT-SOURCE-FOOTNOTE, OBJ-STAGGER-POP, OBJ-OVERLAY-RESLOT (numerals survive, no reslot), UI-FOLLOW-ENDCARD.
NEW: CAP-KEYWORD-LEGEND-COLOUR · OBJ-FLIP-REVEAL-UNDERSIDE · DIA-BOARD-CITY-EXTRUDE · CAM-SNAP-ZOOM-STEPS · FX-SHATTER-ISOLATE · DIA-REGION-TINT-LEGEND · DIA-MORPH-INTO-METAPHOR · FX-READ-BEAM-HIGHLIGHT · DIA-GHOST-SLOT-ZERO.

## Differences from house style
- The keyword box is **not always blue**: it takes the entity's legend colour (purple, green, gold, red).
- The narrator is absent for 0–7.6 s.
- No true hard cuts. Even the biggest framing changes are snap-scales of the same object.
- Stage labels are multi-line and built line by line on words, not a single grey label.
- Captions sometimes trail the word by up to 0.3 s, rather than 1–2 frames.
