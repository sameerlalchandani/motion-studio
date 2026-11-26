# 07 · business-churn: storyboard (approved for test only; gate waived)

Timing basis for every scene: **estimated (no VO)**, ~2.8 words/s plus breaths (`script.md`). Frames at 30 fps, global to the 30 s piece. Scenes 6–7 are built as the representative test (`engine/src/validation/v7/`, compositions `val7-fixcompound-<aspect>-<theme>`, global frames 414–774).

## Direction block
- **Mode:** Intelligent Auto. The argument is a shape (decay that bends; a ratio that grows), so the piece is an editorial finance chart story with one persistent set.
- **Layer:** B only. No caption band, keyword boxes or black stage (Layer A is a tech-reel style and `INDEX.md` forbids it on data pieces unless asked).
- **Register:** calm editorial explainer, a little premium. Fewer, slower moves; curves `C.drift` for draws and breath, `C.heavy` for the one big move (the axis stretch), `C.land` for small arrivals. Cut rhythm 1.5–4 s per idea, longer than social: founders must be able to read the numbers.
- **Fonts:** Schibsted Grotesk 700 for statements and 500 for labels (newsy, confident, built for explainers; reads like a business column, not a startup ad). Geist Mono 600 for every figure (tabular, machine-true: the viewer should trust the numbers). No display face: the numbers are the display.
- **Meaning colours:** `danger` = 5% churn (the leak, the customers lost). `ok` = 2.5% churn, the fix and the lead it builds. Never more than these two per scene. Neutral `text`/`textMuted` for axes and statements. Colour is never the only cue: each curve carries a direct label ("at 5% churn").
- **Theme:** dark is a graphite room where the two meaning colours glow faintly into the Environment tint pools; light is warm paper with the darker light-theme meaning tokens (≥ 4.5:1) and warm tinted shadows on the chip. Beyond tokens: the dimmed series drops to 40% in both themes; on light that reads as a pale tint, which is intended (it steps back).
- **Depth:** flat 2D chart in a lit 2.5D Environment (key light, tint pools, grain, vignette). Only the ratio chip is a raised object (two-layer `shadow()`). True 3D would not explain anything here and would cost render time.
- **Hero object:** the cohort of 100 customers: first as a 10 × 10 unit grid, then as the curve it becomes.
- **Signature move (once):** scene 7, the time axis stretches 12 → 36 months while both curves keep drawing on one shared driver; month ticks crowd together, "Year 2/3" slide in from the axis end, and the ratio chip counts 1.4× → 2.5×.
- **Captions:** no word-by-word caption band. One short statement line per passage, hard-cut on its word in a fixed slot (stated motif), so the piece works muted and the chart keeps the stage.
- **Sound approach:** no music bed (the default until a licensed bed passes the bar). Sparse Earshot cues from the same beats: soft `tick` per month only in scene 4 at −10 dB (the monthly rhythm *is* the mechanism), `impact` low on "fifty-four", a single long `riser` under the axis stretch (the signature), `pop` on the verdict. Nothing on statement cuts.

---

### Scene 1: Sounds small
- Passage: P1            Narration: "Five percent churn a month sounds small."
- Time: 0.0–2.6 s (frames 0–78) · basis: estimated (no VO)
- Visual idea: "5%" fills the frame, then shrinks to the size it sounds.          Meaning served: hook · statistic
- Composition: portrait: "5%" centred at ~560 px cap height, then settles small at top-left of the future grid (x 80, y 520) · landscape: "5%" centred, settles beside the future grid's left edge (x 230, y 300); the right half stays empty, waiting for the chart
- Elements: `Counter` (count mode, Geist Mono) for "5%", statement "5% a month sounds small" (Cut), `Environment`
- Animation: f0 already moving: the figure starts at 1.06 scale and drifts in (C.drift) · f40 ("sounds") the figure shrinks 1 → 0.18 and travels to its label slot on `arc()` (C.heavy, ~24 f) · f44 "a month" cuts in muted under it · f60 statement cuts
- Camera: locked; the pull-back is the figure's own scale (reads as the camera pulling away)
- Transition in / out: in: none (frame 0 moves) · out: the small "5%" stays as the grid's label (carry, 0 f)
- Audio: none
- Patterns: `U-STORY-NUMBER-THEN-CONTEXT` (one number alone, then context: here the context is its size); `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` (too close, then pulled back). Change from the recipe: no blur-out (retired for stage elements), the figure shrinks instead.
- Implementation: library `Counter`, TextFx `Cut`, `arc()` from `lib/motion`. No new code. No assets.

### Scene 2: Almost half
- Passage: P2            Narration: "Over a year, it costs you almost half your customers."
- Time: 2.6–6.6 s (frames 78–198) · basis: estimated (no VO)
- Visual idea: 100 dots, 46 go dark in one sweep.          Meaning served: reveal (turn) · statistic (proportion)
- Composition: portrait: 10 × 10 grid, x 160–920, y 560–1320 (76 px pitch), statement above · landscape: grid on the left third (x 230–790, y 260–820) so the right two-thirds can receive the chart later
- Elements: local `UnitGrid` (100 dots, neutral `textMuted` fill), statement "Over a year: 46 of 100 gone" with "46" in danger
- Animation: f78–96 grid fills in by column (`react()` offsets, C.land) · f120 "a year" neutral hold · f150 ("almost half") 46 dots flip to danger at 30% then fade dark in a diagonal sweep, 2-frame flip each (linear), 20 f total · f160 counter "54 left" cuts in
- Camera: locked (the sweep is the event)
- Transition in / out: in: grid grows from the "5%" label's corner · out: same set (scene 3 rewinds it)
- Audio: `pop` −12 dB at f78 (grid lands); none on the flip (silence makes it land)
- Patterns: `U-DATA-UNIT-GRID-FILL` (count as individual people, 100 < 200 units); `U-STORY-ALARM-COLOUR-BEAT` (red as the problem is named); `U-DATA-VERDICT-TINT` (neutral beat first). Change: units go *dark* rather than light up; the loss is an absence.
- Implementation: new local `UnitGrid` (grid of dots with per-unit state curves); candidate for the library (see report). No assets.

### Scene 3: Start with a hundred
- Passage: P3            Narration: "Start with a hundred."
- Time: 6.6–8.0 s (frames 198–240) · basis: estimated (no VO)
- Visual idea: rewind: the dark dots relight, the counter rolls back to 100.          Meaning served: setup · concept
- Composition: portrait/landscape: same grid; counter "100" moves to the grid's top-right
- Elements: `UnitGrid`, `Counter` (count mode, 54 → 100)
- Animation: f198–222 the dots relight in reverse sweep order (C.whip, reads as a rewind) while the counter counts up on the same progress · f222 slow push 1 → 1.03 begins (C.drift)
- Camera: slow push (sets up attention before the mechanism)
- Transition in / out: in: same set · out: reframe (scene 4)
- Audio: none
- Patterns: `U-DATA-COUNTER-LOCKED-FILL` (one progress value drives the dots and the number, so the figure is trusted). Change: runs backwards as a rewind.
- Implementation: `Counter` + `UnitGrid`. No new code beyond scene 2.

### Scene 4: Five percent of whoever's left
- Passage: P4            Narration: "Each month, five percent of whoever's left walks away."
- Time: 8.0–11.4 s (frames 240–342) · basis: estimated (no VO)
- Visual idea: month by month, 5% of the lit dots go dark and a point drops onto the chart at the survivor count.          Meaning served: explanation (mechanism) · process / timeline
- Composition: portrait: grid shrinks to the top (x 330–750, y 520–940); the chart takes y 1000–1420 under it · landscape: grid stays left; chart builds on the right (x 900–1700, y 260–820): the width carries the cause → effect reading
- Elements: `UnitGrid`, local `RetentionChart` (5% series only, months 0–12), month track (12 ticks), tip label
- Animation: f240–262 grid reframes on `arc()` (C.land x / C.heavy y) · f264–330 twelve monthly steps, 5.5 f each, uneven via `react()` scale so it never reads as a metronome; per step: round(100·0.95^m) − round(100·0.95^(m−1)) dots go dark (5, 5, 4, 5, 4, 3, 4, 4, 3, 3, 3, 3: the losses shrink because the base shrinks, which is the point), the curve's tip advances one month, the tip label counts
- Camera: lateral reframe, then locked
- Transition in / out: in: reframe (continuity) · out: carry (scene 5)
- Audio: 12 × `tick` −10 dB, one per month step (round-robin takes)
- Patterns: `U-DATA-MILESTONE-TRACK` (a head activates each month); `U-DATA-TIP-RIDER-LABEL` (the count rides the newest point). Change: the head is driven by the grid, so cause (dots) and effect (curve) move on the same frame.
- Implementation: `UnitGrid` + `RetentionChart` (the test component, run with domain 12 and only the 5% series). No assets.

### Scene 5: Fifty-four remain
- Passage: P5            Narration: "After twelve months, fifty-four remain."
- Time: 11.4–13.8 s (frames 342–414) · basis: estimated (no VO)
- Visual idea: the 54 lit dots fly into the curve's end point, and the chart takes the stage.          Meaning served: proof · statistic
- Composition: portrait: chart grows to x 130–700, y 560–1390, labels right · landscape: chart grows to x 230–1440, y 240–880, labels right
- Elements: `ElementCarry` (grid rect → end point), `RetentionChart`, tip label "54 / at 5% churn"
- Animation: f350–372 the remaining dots converge on the tip on arcs with `react()` offsets (C.land) while the grid's dark dots fade (C.leave) · f372–392 chart rect scales to its stage rect (ElementCarry, C.heavy) · f384 ("fifty-four") the label lands, statement "After 12 months: 54 of 100 remain"
- Camera: push into the chart (the carry *is* the push)
- Transition in / out: in: carry · out: none (scene 6 is the same shot)
- Audio: `impact` −8 dB at f384
- Patterns: `U-TRN-ELEMENTS-BECOME-LAYOUT` (the dots travel into their role in the next layout); `U-DATA-TIP-RIDER-LABEL`.
- Implementation: library `ElementCarry` + `RetentionChart`. No assets.

### Scene 6: The fix (built)
- Passage: P6 + P7            Narration: "Now halve churn to two and a half percent. Seventy-four stay."
- Time: 13.8–18.8 s (frames 414–564) · basis: estimated (no VO)
- Visual idea: a second curve draws on the same axis above the first and lands on 74 beside 54.          Meaning served: comparison (the fix) + proof · comparison / statistic
- Composition: portrait: statement top (x 80, y 250, 64 px); plot x 130–700, y 560–1390; labels in the column x 728–940 · landscape: statement top-left (x 230, y 84, 60 px); plot x 230–1440, y 240–880 (the width is for the time axis, which scene 7 stretches); labels at x 1476+
- Elements: `Environment` (danger pool fades to half, ok pool rises), local `RetentionChart` (two series), `Cut` statement "Halve churn to 2.5% a month" ("2.5%" in ok)
- Animation: f414 statement cuts; the 5% series and its label step back to 40% (C.drift, 8 f) · f428–500 the 2.5% curve draws months 0 → 12 (`LIB["inOut.sine"]`, 72 f) with its tip label counting 100 → 74; the label waits until the tip leaves the shared start point (month 1.2 → 2.4 fade) so it never sits on the red line · f506–516 the 5% series returns to full · f510 ("Seventy-four") the 74 lands: scale spring 1.22 → 1 (response 0.4, damping 0.7, transform only), "at 2.5% churn" cuts in · f500–584 slow push 1 → 1.025 (C.drift) + seeded `wiggle` drift
- Camera: slow push during the hold (no dead hold)
- Transition in / out: in: same shot as scene 5 · out: same shot (scene 7)
- Audio: `swish-soft` −14 dB under the draw (f428), `pop` −10 dB at f510
- Patterns: `U-DATA-TIP-RIDER-LABEL` (variation "second series repeats the move": the value is produced as the line draws); `U-DATA-TREND-PHASE-COLOUR` (colour carries the meaning, with direct labels as the second cue its `unsuitable_for` asks for); `U-DATA-LANDING-OVERSCALE` (the 74 overshoots its slot on landing). Change: no legend; labels ride the tips.
- Implementation: `engine/src/validation/v7/RetentionChart.tsx` (new, local), `Video.tsx`, `beats.ts`. Library: `Environment`, `shadow`, TextFx `Cut`, data utils `labelPx`, `alpha`, `polyD`. No assets.

### Scene 7: It compounds (built; signature move)
- Passage: P8 + P9            Narration: "And that lead compounds, like interest. By year three, it's forty customers to sixteen. Two and a half times as many."
- Time: 18.8–25.8 s (frames 564–774) · basis: estimated (no VO)
- Visual idea: time stretches to three years; both curves keep falling, the red one much faster, and the ratio between them counts up to 2.5×.          Meaning served: explanation (turn 2) + proof · comparison over time
- Composition: portrait: same plot; the ratio chip sits in the empty top-right of the plot, right-aligned straight above the gap it measures · landscape: same, with the chip over the axis end and the tip labels in the right column
- Elements: `RetentionChart` (domain animates), dashed gap connector, ratio chip (raised surface, mono figure), statements "That lead compounds, like interest" then "Year 3: 40 customers vs 16"
- Animation: f564 statement cuts; the dashed connector draws between the two tips (C.land, 10 f) · f567 the chip cuts in: "1.4× / the lead" · f584–650 the axis stretches 12 → 36 months (C.heavy, 66 f) on one shared driver for both tips (`U-DATA-LINE-RACE`: never ease the two lines differently); month ticks crowd together, "Year 2" and "Year 3" slide in from the axis end, the push releases 1.025 → 1 (C.heavy, 40 f), the tip labels count 74 → 40 and 54 → 16, the chip counts 1.4× → 2.5× · f636 statement cuts to the year-3 numbers · f720 ("Two and a half times") verdict: the chip flips to the ok box in one frame (no colour tween) and springs 1 → 1.5 landscape / 1.25 portrait (response 0.45, damping 1) with "as many customers"
- Camera: no camera move; the axis stretch is the "pull-out" in data space, and the push from scene 6 releases into it
- Transition in / out: in: same shot · out (scene 8): the chip collapses into the 100-dot grid (`ElementCarry`), 14 f
- Audio: `riser` −12 dB, f584, 66 f (the signature, ends on "year three"); `pop` −10 dB at f720
- Patterns: `U-DATA-LINE-RACE` (shared driver, "linear vs exponential arguments", hold on the final gap); `U-STORY-PULL-BACK-TO-WHOLE` (adapted: the axis stretches instead of a camera scale; C.heavy as in its recipe); `U-DATA-VERDICT-TINT` (neutral chip, then the flip on the beat); `U-DATA-TIP-RIDER-LABEL` (labels count). Rejected: `U-STORY-ZOOM-OUT-REVERSES-MEANING` (the wider view amplifies, it doesn't reverse), `U-CAM-PULLOUT-KEEPS-PACE` (unsuitable for declining data).
- Implementation: same files as scene 6. No assets.

### Scene 8: Fix the leak
- Passage: P10            Narration: "Before you chase more sign-ups, fix the leak."
- Time: 25.8–30.0 s (frames 774–900) · basis: estimated (no VO)
- Visual idea: back on the opening set: the 100-dot grid; a few dots drop out, then the leak is "fixed" and the grid holds; the line gets a marker swipe.          Meaning served: payoff / CTA · claim
- Composition: portrait: grid centred (x 160–920, y 640–1400), statement above at y 300 · landscape: grid left (x 230–790), statement right (x 900–1700, two lines, 72 px)
- Elements: `UnitGrid`, `ElementCarry` (chip → grid), statement "Fix the leak before you chase sign-ups" with `Wipe` (ok tint) behind "Fix the leak"
- Animation: f774–788 chip carries into the grid · f790–830 three dots drain (danger, C.leave), on "fix" (f845) the drain stops; grid holds with drift · f850 marker swipe behind "Fix the leak" (C.reveal, 12 f) · f870–900 living hold (wiggle on grid, slow push)
- Camera: pull-out from the chart to the grid (the carry), then slow push
- Transition in / out: in: carry · out: end (hold 1 s)
- Audio: `impact` −14 dB at f845 (the leak stops)
- Patterns: `U-TXT-MARKER-SWIPE` (the line you would underline; editorial, not dark luxury); `U-DATA-UNIT-GRID-FILL` (return of the opening set: a stated motif, payoff restates the turn on the opening object).
- Implementation: `UnitGrid`, TextFx `Wipe`, `ElementCarry`. No assets.
