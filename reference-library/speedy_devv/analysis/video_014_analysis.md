# video_014 — How swipe typing knows which word you meant
Source: https://www.instagram.com/reel/Dfxq5lOJOvc/ · 73.58s · 30 fps
Sampling: 4 contact sheets at 1 fps + 18 frame_strip close-ups (15 at 30 fps, 3 at 15 fps; 719 frames, about 27 s frame by frame) + pixel measurements on 9 frames. Internals of 53–55 s, 57–60 s and 71–73.6 s come from the sheets only (est.).

## Summary
One continuous 3D phone explains swipe typing as shape matching. It opens on a macro of a finger sliding over keys that latch gold, isolates the glowing line, turns the keyboard into a stack of glass "word-shape" templates (the dictionary), and walks through "hello" (the double L), candidates, the 2003 IBM paper, near-identical shapes (vampire/value), context words and unknown words, then ends in a Follow/share CTA on the same phone. It works because a single visual object, the line through key centres, carries the whole idea and is never cut away from: it is drawn, lifted, stacked, compared and traced onto the source paper.

## A. Typography
- **Caption:** house style confirmed. Centre y 361 px = 18.8% H (measured), ascender height 53 px (measured), active word #FBFBFB bold, prior words #6B6B6B regular (measured). Keyword box fill #0A1426, stroke ~#4878C8 (measured), 2 handles.
- **Inline icons** before boxed keywords: keyboard (“keyboard”), book (“dictionary”), phone (“iPhone”).
- **Stage labels:** word labels on glass cards are white bold sans, about 40 px (est.). Word-tag pills are dark with white text, about 22 px (est.).
- **Disclosure note:** grey #8E8E8E (measured), 16–18 px (est.), top-left at x 49, y 238 (12.4% H, measured). Text such as "Trail colour added. / Word lines drawn visible.", "Illustrative", "Candidates from our own matcher on Google's word counts, not Apple's model."

## B. Text animation
- Words blur in over 1 frame, about 0–0.1 s after the spoken word ("keyboard" f10 vs 0.28 s; "become" 40.03 vs 39.96) (measured). The prior word dims 1 frame before the next arrives (f9). Phrase clear: 2 blank frames (f32–33) (measured).
- Letter glow: the LL in "hello" turns orange in 3 frames on "has", just before "two" (f932–935, measured).
- Highlighter wipes on the article's date and "swipe typing" (~6 frames, measured at 15 fps ±1).

## C. Motion design
- **Swipe trail:** each key under the finger switches dark grey to gold in about 2 frames and stays latched (C key f47). The trail glow ramps in over 4 frames after the gesture (f70–74) (measured). Gold keys ~#C3A47A / #E7D6BE, trail core ~#F8E8D8 (measured).
- **Line draw with ball head:** vampire (white #E1DEDB) then value (orange #C69C49), ~10 frames each (measured).
- **Card overlay:** "helo" slides in from the left onto "hello" in 17 frames, ease-out with no overshoot (f847–864, measured).
- **Stack:** outline in 2 frames, plane lifts in 14 frames (f512–528), layers extrude in ~20 frames, tags pop with a 1–2 frame stagger (measured). The stack collapses into the phone with ghost layers (f592–609).
- **Camera:** pull-back + orbit 0.77 s (f181–204), zoom dive into the L key accelerating over 19 frames (f1113–1132), 3-frame whip pan L→O (f1144–1146), crane up the stack (61.4–62.0) (all measured).
- **Context chips:** 2-frame stagger, 3-frame fade each; the set swaps in 4 frames (measured).
- **Exploded view:** the screen layer lifts off the phone body while the camera tilts, 0.6 s ease-in-out (f2007–2025, measured).
- Rendered photoreal fingertip as the input device, entering at speed from the right.

## D. Composition
- Narrator absent 0–~5.5 s. The macro keyboard then fills 0.24–0.75 H, edge to edge.
- After that, the phone sits at 0.22–0.72 H and bleeds behind the narrator. Cards and stacks float at 0.30–0.62 H. The research paper briefly fills 0.22–0.95 H.
- Background is near-black #030100 with a faint warm floor glow; the caption band is pure #000 (measured). Mean luma is 43.1, higher than house, because of large gold surfaces.
- Single focal object throughout. Gold means "the user's input / active match"; white or clear means "dictionary".

## E. Transitions & editing
- events.json lists 4 hard changes (mean 14.71 s, median 4.4 s). **None is a cut**: 27.833 is a blur pull-out, 32.233 the end of a 12-frame blur dissolve, 36.167 a stack swoop, 37.233 a zoom dive. No true cut was found in any sampled window.
- Scene level: 15 shots, mean 4.91 s, median 5.4 s.
- Vocabulary: camera moves (orbit, dive, whip, crane), object continuity (plane → slab → stack → card), a sheen-masked morph (card → paper, 11 frames), and an in-screen dissolve (article → chat, 4 frames).

## F. Audio sync
- 208.7 words/min. Captions lag speech by 0–0.1 s. Stage actions are placed on words: letter glow on "has", stack on "dictionary", line draws on "vampire/value", chips on "Then".
- Pauses of 0.4–0.6 s precede scene shifts (5.36, 15.04, 40.8, 55.26, 63.54).
- SFX unverifiable. The strongest isolated transient is at 46.69 (0.43 s from any word; candidate). Weak candidates at 1.17 (finger entry) and 55.59.

## G. Visual language
Gold light on dark glass, Apple-keynote-like. Honest annotation is a recurring motif: every artistic liberty is footnoted top-left. Real artefacts are redrawn (iMessage, the 2003 IBM paper, a 2019 news article, Google's figure, the profile page and share sheet). The narrator holds props that echo the beat (a dictionary card box, a magnifier), but the stage never depends on them.

## Strongest techniques
- One visual primitive (the line through key centres) carries the whole explanation.
- Keyboard plane → glass slab → template stack: an abstract dictionary made physical.
- Overlay comparison of shapes (sliding card, two-colour lines).
- Tracing the reel's own gold line onto the original paper's figure.
- Top-left disclosure notes that make a stylised visual feel trustworthy.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-INLINE-EMOJI-ICON, UI-REDRAWN-INTERFACE, UI-PAPER-HIGHLIGHT, UI-TAP-DEMO, UI-FOLLOW-ENDCARD, TRN-HERO-PROMOTE (candidate chip → card), TRN-BLUR-DISSOLVE, FX-SHEEN-SWEEP, FX-FOCUS-DIM, CAM-ZOOM-DIVE, CAM-ORBIT-REVEAL, CAM-CRANE-TILT, CAM-TRUCK-PAN (as a 3-frame whip), OBJ-STAGGER-POP, DIA-EXPLODED-LAYERS, TXT-SOURCE-FOOTNOTE.
NEW: FX-SWIPE-TRAIL-GLOW · DIA-PATH-DRAW-COMET · DIA-WORD-SHAPE-CARD · DIA-SHAPE-OVERLAY-COMPARE · DIA-TEMPLATE-STACK · DIA-CONTEXT-CHIPS · TXT-DISCLOSURE-NOTE · TXT-LETTER-GLOW · TRN-SHEEN-MORPH · DIA-SOURCE-FIGURE-TRACE (est.) · DIA-KEY-DISTANCE-RAY · UI-SHARE-SHEET-SEND.

## Differences from house style
- No true cuts at all; everything is camera moves or object continuity.
- Warm gold is the dominant colour, so luma is higher (43 vs ~20–40).
- Phrase clears with 2 blank frames and no grey frame.
- A top-left disclosure note replaces or supplements the bottom source footnote.
- Stage content regularly bleeds into the narrator zone (phone body, the paper at 0.95 H).
- A rendered photoreal fingertip is the main actor in the UI demos.
