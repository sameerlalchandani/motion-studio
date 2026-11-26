# 06 · Broad Street, 1854: storyboard

Status: **approved for this validation only** (the storyboard gate was waived for the test, as the user pre-approved it). All timings are **estimated (no VO)** at 2.6 w/s, 30 fps. Global frames are listed; the engine test (`val6-pump-*`) covers scenes 5–6 as test-local frames 0–360 (global 405–765).

## Direction block
- **Mode:** Style-selected: documentary (archival-inspired, calm authority). **Layer:** B only (see `brief.md`).
- **Register:** documentary/calm. Curves `C.drift` for camera breath and trucks, `C.heavy` for decisive camera moves, `C.reveal` for masked type, `C.leave` for the one exit that matters (the handle). Holds of 1.2–2.5 s, slow push-ins, no pops, no elastic. Shot lengths of 2–8 s, longer than the genre's 1.2 s median, because each scene is one continuous camera move rather than a cut sequence.
- **Type:** `display` **Instrument Serif** (italic) because serif signals archive in documentary (17% of clips) and the brief asks for it; it carries one headline per beat and the street name, never body text. `text` **Schibsted Grotesk** for its newsy authority, readable at label sizes for callouts and rail labels. `mono` **Geist Mono** for dates and the place line: dates are machine-true facts.
- **Meaning colours:** `danger` = deaths and the outbreak period (marks after the verdict, the rail's travelled stretch, the distance rings). `cold` = water: the pump, its callout, the 8 Sep event, the handle, drips. Ink (`theme.text`) = the record before it's interpreted. Neutral muted = the unaffected district. At most two meaning colours per scene.
- **Theme:** dark is a night archive (ink-white marks on charcoal blocks, black streets). Light is a paper plate (white blocks, warm paper streets, ink marks). The danger and cold tints come from tokens per theme. Paper warmth comes from the theme's warm ground, not an inversion.
- **Depth:** flat 2D inside a 2.5D rostrum camera (`CameraRig`), because a map is a document and the camera is the storyteller. No 3D: it would cost render time without explaining anything.
- **Hero object:** the map of Soho, an original simplified street grid built from Broad Street, Cambridge Street, Golden Square and their blocks. Plain-coordinate polygons in `RouteMap`, never traced from Snow's plate.
- **Signature move (once):** S5, the rostrum truck along Broad Street while marks stack house by house, then a pull-back to the whole district. The marks turn red outward from one point, and one pump lights among four unlit ones.
- **Recurring motif:** the date rail (`Timeline`), born from the opening year row and present in every scene.
- **Captions:** none. Documentary pieces use restrained on-frame headlines instead of a caption band: one serif line per beat that also carries the story muted. No source labels on frame (credits in `script.md` / `credits.md`).
- **Sound approach:** a low drone bed (cholera is a quiet killer, so no stingers). `tick` per house stack in S5 (soft, thinned to ~1 in 3), `swish-soft` on the pull-back, a single `impact` (low, −6 dB) on the handle lift, `riser` only under P9 → P10. Music: sparse sustained strings or piano-free pad, ducked under the VO. Mastered to −14 LUFS / −1 dBTP.

---

### Scene 1: The year
- Passage: P1            Narration: "London, 1854."
- Time: 0.0–2.6 s (frames 0–78) · basis: estimated (no VO)
- Visual idea: a row of years slides right-to-left (toward the past) and decelerates, settling on 1854 in large serif; "London" sits below in mono.          Meaning served: hook · timeline (era)
- Composition: portrait: the year row runs across y ≈ 820 with 1854 centred, other years fading at the edges, "London" under it; the faint street grid sits under the paper grain. · landscape: the row spans the full width with 1854 left of centre (per the pattern), leaving room on the right where the plate will form.
- Elements: custom `YearRow` (serif numerals, mono tick marks; reusable, so a library candidate), `Environment` (paper grain), `TrackIn` on "London".
- Animation: f0 the row is already moving (frame 0 moves) · f0–54 decelerate onto 1854, `C.heavy` long ease-out · f40 "London" TrackIn 24 f · f54–78 the row thins down to one hairline (the rail is born).
- Camera: slow pull back 1.06 → 1.0 (`C.drift`), so the era arrives rather than cuts in.
- Transition in / out: in, cold open on motion · out, the year row collapses into the date rail (element carry), so S2's rail is already there.
- Audio: drone bed fades in at f0; a `tick` per year passing, decelerating with the row.
- Patterns: `U-MAP-YEAR-TICKER-REWIND`, the history opener that eases onto the era (changed: no archive photo behind it, since there are no portraits; the street grid ghost replaces it). `U-STORY-RECURRING-MOTIF`: the row becomes the rail.
- Implementation: new `YearRow` (≈60 lines, frame-pure), `Timeline` for the rail. No assets.

### Scene 2: Five hundred in ten days
- Passage: P2            Narration: "In ten days, more than five hundred people in Soho died of cholera."
- Time: 2.6–8.1 s (frames 78–243) · basis: estimated (no VO)
- Visual idea: a small setup line "in ten days" over a large serif "500+"; the rail below marks 31 Aug and draws its first ten days in the danger colour.          Meaning served: setup · statistic
- Composition: portrait: setup at y ≈ 640, numeral at y ≈ 760–1000 (≈ 300 px serif), "died of cholera" under it in text muted, rail at the bottom of the safe area. · landscape: number in the left two-thirds, rail across the bottom, "Soho" kicker top-left.
- Elements: `StatBlock` (mode count, `prefix`/`unit` muted), `MaskRise` on the setup, `Timeline` (event "31 Aug, Outbreak").
- Animation: f84 "in ten days" MaskRise · f108 ("more") the counter counts 0 → 500 over 36 f `C.heavy`, landing on "five hundred", and the "+" cuts in · f150 the rail's danger fill runs 31 Aug → 10 Sep over the same span the VO says "ten days" (`C.drift`) · f200 "died of cholera" cut on "died".
- Camera: a slow push (1.0 → 1.04, `C.drift`) keeps the held number alive.
- Transition in / out: in, the rail carries from S1 · out, the number dims to 25% and its line becomes the first line of S3 (dim-to-ink starts from the same baseline).
- Audio: a soft `impact` on the count landing (−8 dB); the drone continues.
- Patterns: `U-TXT-SETUP-PAYOFF-SCALE`, small setup and big payoff (not equal weight). `U-DATA-COUNTER-WITH-SPATIAL-MOVE`, one number counting while the frame moves. Rejected `U-DATA-UNIT-GRID-FILL` (more than 200 units become texture).
- Implementation: library `StatBlock` with `fontFamily` from `type.display`. Note: StatBlock sets numbers in mono by design, so we need a serif override, which is a library gap (see report).

### Scene 3: Bad air
- Passage: P3            Narration: "Most doctors blamed bad air."
- Time: 8.1–10.3 s (frames 243–309) · basis: estimated (no VO)
- Visual idea: the accepted theory set as a quiet line; each word darkens to ink as it's spoken, and "bad air" carries the stress.          Meaning served: problem · quote / claim
- Composition: portrait: two lines centred at y ≈ 800 ("Most doctors blamed" / "bad air."), serif 110 px. · landscape: one line, left-aligned on the text column, with a faint haze texture behind "bad air".
- Elements: custom `InkLine` (dim-to-ink; small, library candidate), `Environment` with grain only.
- Animation: f243 line set at 30% contrast · words lift to full ink on each word (est. f243, 255, 266, 278, 290), 6 f each, `C.reveal` · "bad air" lands in italic.
- Camera: locked (a type beat; stillness by choice, with grain alive).
- Transition in / out: in, it rises from S2's dimmed baseline · out, it holds into S4 (same line, corrected).
- Audio: none (silence lets the claim sit).
- Patterns: `U-TXT-DIM-TO-INK-WORD-BUILD`, voice-paced and calm (its unsuitable case is high-energy promos). `U-TXT-HIERARCHY-STACK`, with stress on "bad air".
- Implementation: new `InkLine` (≈40 lines). No assets.

### Scene 4: The water
- Passage: P4            Narration: "John Snow, a physician, suspected the water."
- Time: 10.3–13.5 s (frames 309–405) · basis: estimated (no VO)
- Visual idea: "air" is struck through in ink; "water" is written in beside it in the cold colour with one underline. Snow's name and role appear as a text credit, with no face or silhouette.          Meaning served: explanation (the turn) · quote / claim
- Composition: portrait: the S3 line stays; the strike crosses "air", "water" drops in below-right, and the name credit sits low (y ≈ 1350). · landscape: "water" to the right of the struck word on the same baseline; the credit bottom-left above the rail.
- Elements: `LowerThird` (name "John Snow", role "physician", meaning cold), strike line (`Wipe` from TextFx), `MaskRise` "water", `TextFx` `Wipe` underline.
- Animation: f309 LowerThird stands up · f352 ("suspected") strike draws across "air" over 9 f `C.whip` · f370 ("water") "water" MaskRise and the underline wipes after it lands (f382) · f392 the underline's cold colour starts to drain downward (setup for the carry).
- Camera: locked, then f395–405 a slight push toward "water".
- Transition in / out: in, same line as S3 · out, **carry**: the cold underline drops and becomes the cold pin of the Broad Street pump on the map (it lands at S5's start, before the pump is named, as an unlit pin among the others).
- Audio: `swish-soft` on the strike (−10 dB).
- Patterns: `U-TXT-STRIKE-AND-CORRECT`, a wrong cause struck and a right one supplied. `U-TXT-ACCENT-UNDERLINE-DRAW`, one underline, used once in the piece.
- Implementation: library `LowerThird`, TextFx `Wipe`/`MaskRise`. No assets. Name credit only, no portrait (brief rule).

### Scene 5: House by house → one pump  *(built in the test)*
- Passage: P5 + P6        Narration: "He traced each death, house by house. The deaths crowded around one spot: the pump on Broad Street."
- Time: 13.5–21.5 s (frames 405–645; test-local 0–240) · basis: estimated (no VO)
- Visual idea: a rostrum camera glides along Broad Street while death marks stack at each door; then it pulls back to the whole district, the marks turn red outward from one point, and that one pump lights among unlit ones.          Meaning served: explanation → reveal · place + comparison
- Composition: portrait: kicker y 200, serif headline y 246, map plate (double neatline) 960 × 824 at y 446, date rail y 1284–1540; the whole-district view sits at zoom 1.12 so blocks fill the plate. · landscape: map plate 1140 × 920 on the right (x 660), left column with kicker, headline, callout label and the rail; the width tells the story: text and time on the left, place on the right.
- Elements: `RouteMap` (`coords: "plain"`, blocks as `land`, Golden Square garden as `outline`, five pump pins, route = the Broad Street pump), custom `DeathMarks` and `Rings` overlay (same `fitProjection`), `CameraRig`, `Callout` ("Broad Street pump", cold), `TrackIn` street name with a map-style halo, `MaskRise` headlines, `Timeline` rail, `Environment` (danger pool fades in on the verdict).
- Animation (test-local frames):
  - f0–104 truck west from (640, 432) to (485, 420) at zoom 2.6 → 2.35 with roll −2.5° → −1.2°, `C.drift` (slow stops, rostrum)
  - f0–64 houses in the band appear east → west as the camera passes; each house's marks stack one by one at 1.6 f per mark, each growing in 4 f `C.land` ("house by house")
  - f46 "House by house." MaskRise 16 f
  - f104–160 ("crowded") pull back to the whole district, `C.heavy`; the remaining houses' marks fill in during the pull-back
  - f141–152 ("spot") **verdict tint**: marks within 260 units flip ink → danger as a ripple outward from the pump; marks further away flip to muted. Two distance rings draw (22 f, `C.heavy`, react offsets)
  - f158 headline swaps (cut) to "One pump." · f169 ("pump") the pump pin pops with a ring (the other four pumps stay unlit) · f173 callout dot lands and its leader draws to "Broad Street pump" · f192 ("Broad") "Broad Street" tracks in along the street
  - f160–240 slow push 1.12 → 1.18 (`C.drift`), so the hold stays alive
- Camera: truck + roll settle → pull-back → slow push. Reason: the method (one door at a time), then the pattern (the whole), then attention narrows to the cause.
- Transition in / out: in, the cold pin carried from S4's underline · out, straight into S6's dive (same shot, no cut).
- Audio: soft `tick` per stacked house (every third house, −14 dB, tight to the stack frames); `swish-soft` at f104 on the pull-back; `pop` (−10 dB) at f169 on the pump pin; the drone opens slightly (+2 dB) on "spot".
- Patterns: `U-CAM-ROSTRUM-DOCUMENT` (slow glide with a small rotation over a document; documentary affinity 3; changed: the "document" is our own map, and the stops are continuous because the marks give each stop its event). `U-STORY-PULL-BACK-TO-WHOLE` (tracked close-up, then the whole with headroom; the map isn't messy). `U-DATA-VERDICT-TINT` (a neutral ink beat, then colour gives the verdict; changed: a distance ripple instead of a single flip, because "around one spot" is spatial). `U-COMP-ACCENT-AMONG-IDENTICALS` (one lit pump among four unlit; this is not a fair-comparison context).
- Implementation: library `RouteMap`, `CameraRig`/`rigAt`, `Callout`, `Timeline`, `fitProjection`, TextFx. New (test-local): `soho.ts` (original street geometry, illustrative per-house counts that fall off with distance; the brewery frontage left empty, as in the record), `DeathMarks`, `Rings`, a `screenOf()` helper that maps a map point through the camera so screen-space callouts follow it. No external assets.

### Scene 6: The handle  *(built in the test)*
- Passage: P7            Narration: "On the eighth of September, its handle was removed."
- Time: 21.5–25.5 s (frames 645–765; test-local 240–360) · basis: estimated (no VO)
- Visual idea: the camera dives toward the pump; the pin is promoted into a drawn street pump that drips water; the rail jumps to 8 Sep; the handle is lifted off and out of the plate. The pump stays: same slot, new state.          Meaning served: payoff (action) · event + timeline
- Composition: portrait: the drawn pump 340 × 510 centred in the plate, headline "8 September." with the muted line "The handle is removed." beneath; the rail shows both events. · landscape: the pump 300 × 450 in the plate's centre-right; headline and line in the left column above the rail.
- Elements: `PumpDrawing` (original ink drawing, theme tokens only; handle, drips), `carryRect` (pin → hero), `ContactShadow`, `Timeline` event "8 Sep, Handle removed" (cold), `Environment` (cold pool replaces danger).
- Animation (test-local):
  - f240 callout exits (leader retracts); f242–282 camera dives to the pump at zoom 1.6, `C.heavy`; the map dims to 30% (`C.drift`, 22 f)
  - f244–278 **carry**: the pin grows into the drawn pump on an arc (`carryRect`, `arc`, `C.heavy`); the contact shadow fades in with it
  - f264 onward drips fall from the spout every 26 f (water still flowing)
  - f263 ("eighth") "8 September." MaskRise · f286 ("September") the rail marker travels 31 Aug → 8 Sep over 30 f; the event pops in cold
  - f318 ("handle") the handle takes a cold outline (8 f `C.reveal`) and "The handle is removed." rises
  - f333–339 anticipation: the handle dips 7° (`C.wind`) · f339–354 it lifts up and away (−38°, up and out of the plate, `C.leave`), clipped by the plate edge. No drip spawns after f341.
- Camera: dive to detail (fast in, `C.heavy`); the return comes in S7.
- Transition in / out: in, the same shot as S5 · out, S7 pulls back from the pump to the rail (the return half of the dive), and the pump shrinks back into its pin.
- Audio: `swish-soft` on the dive (f242); a faint water drip under the drips (a library candidate cue kind, since there's no `drip` kind today, so use `tick` at −18 dB); a low `impact` (−6 dB) on the lift at f339.
- Patterns: `U-CAM-DIVE-TO-DETAIL-RETURN` (overview → detail → return; vector drawing, so the "raster too low-res" case doesn't apply). `U-OBJ-SAME-SLOT-STATE-CHAIN` (the pump keeps its slot; handle on → handle gone). `U-DATA-MILESTONE-TRACK` (the rail head lands on a discrete date).
- Implementation: library `Timeline`, `carryRect` (not `ElementCarry`, whose scale mode clips its box so the handle couldn't leave it), `ContactShadow`. New: `Pump.tsx`. No assets.

### Scene 7: Already fading
- Passage: P8            Narration: "The outbreak was already fading."
- Time: 25.5–27.9 s (frames 765–837) · basis: estimated (no VO)
- Visual idea: the rail grows daily bars of fatal attacks: a peak on 1 Sep, already low by the 8 Sep marker. The handle didn't start the decline, and the picture says so.          Meaning served: comparison (honest nuance) · statistic over time
- Composition: portrait: the rail turns vertical (`Timeline` vertical) with horizontal day bars to its right (13 rows fit the tall frame). · landscape: the horizontal rail with vertical bars above it across the full width; the pump pin small at the left.
- Elements: `BarChart` (horizontal in portrait, vertical in landscape), `Timeline` marker on 8 Sep kept.
- Animation: f765–790 the camera returns from the pump to the rail (pull-back, `C.heavy`) · f775 bars grow in date order (cascade, `react()` offsets, `dur()` by bar length) · bars before 8 Sep in danger, from 8 Sep in muted (phase colour plus labels "before" / "after the handle" as the second cue) · hold 0.6 s.
- Camera: the return half of the S6 dive, then locked on the chart.
- Transition in / out: in, pull-back from the pump · out, the bars sink back into the rail and the camera rises to the map.
- Audio: none, or a faint `tick` per bar (−18 dB).
- Patterns: `U-DATA-BAR-CASCADE-GROW` (portrait has more than 8 categories, which the spec flags; avoided by turning the rail vertical so rows have room). `U-DATA-TREND-PHASE-COLOUR` (before/after the handle, with labels so colour isn't the only cue). `U-DATA-TARGET-FIRST` (the 8 Sep marker exists before the bars reach it).
- Implementation: library `BarChart`, `Timeline`. **Data:** Snow's Table 1 (fatal attacks by day). Only 1 Sep = 143 and 8 Sep = 12 were verified in this session (UCLA Snow site); enter and verify the full series before production.

### Scene 8: The case for water
- Passage: P9            Narration: "But Snow's map made the case that cholera travels in water,"
- Time: 27.9–32.2 s (frames 837–966) · basis: estimated (no VO)
- Visual idea: back to the whole map as a document; one cold line draws from the pump into the red cluster and through it, linking water to the deaths.          Meaning served: proof · concept (evidence)
- Composition: portrait: the full plate centred, the headline "In the water." above. · landscape: the plate on the right; the headline in the left column; the line runs from the pump out along Broad Street.
- Elements: `RouteMap` (same), cold `polyline` with a travelling head (`alongPolyline`), the serif headline.
- Animation: f837 the camera rises from the rail to the plate (`C.heavy`) · f880 ("case") the cold line draws from the pump through the cluster (one path along the streets, `C.drift`, 40 f) · f915 ("water") "In the water." MaskRise.
- Camera: a slow pull-back to a slightly wider plate (margins show the paper texture, so it reads as a published map).
- Transition in / out: in, rising from the rail · out, the plate recedes and the rail stays (anchor).
- Audio: `riser` (low, −12 dB) from f900 into S9.
- Patterns: `U-COMP-LINKED-BY-LINE` (a drawn line links items; documentary affinity 4). `U-STORY-PULL-BACK-TO-WHOLE`. (`U-STORY-ZOOM-OUT-REVERSES-MEANING` was considered and dropped: the wider view doesn't reverse the reading, which its spec warns would mislead.)
- Implementation: library `RouteMap`; a small custom path-draw (could reuse `RouteMap` route legs with `bulge: 0` if pins were placed along the streets).

### Scene 9: Epidemiology
- Passage: P10            Narration: "and it is still taught as a founding moment of epidemiology."
- Time: 32.2–39.5 s (frames 966–1185, including a 2.5 s final hold) · basis: estimated (no VO)
- Visual idea: the map settles into a small plate; the rail closes at its last stop; a small line "a founding moment of" sits over a large serif "Epidemiology".          Meaning served: ending · abstract idea
- Composition: portrait: the word centred at y ≈ 900 (≈ 150 px serif); the plate as a small framed thumbnail above it; the rail under it. · landscape: the word left-aligned in the left two-thirds; the plate thumbnail on the right edge; the rail underneath.
- Elements: `MaskRise`, the serif display, the plate (scaled), `Timeline`.
- Animation: f966–1010 map, rail and year settle into the end layout (elements become layout, `C.heavy`) · f1040 setup line · f1065 ("epidemiology") the big word MaskRise (`C.reveal`, 18 f) · f1110–1185 hold with a slow push (1.0 → 1.02).
- Camera: a slow recede, then a breath-only hold.
- Transition in / out: in, elements carry into the end layout · out, hold 2.5 s, no CTA (documentary norm).
- Audio: the riser resolves into a sustained pad, and the drone fades out over the hold.
- Patterns: `U-TXT-SETUP-PAYOFF-SCALE` (small setup, large payoff). `U-TRN-ELEMENTS-BECOME-LAYOUT` (hero elements travel into their final roles; not a single-subject scene).
- Implementation: library TextFx and `Timeline`; the plate re-used from S5 at a smaller scale.
