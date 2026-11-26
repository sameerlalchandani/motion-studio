# 07 · business-churn: semantic pass

Timing basis for everything below: **estimated (no VO)**. Pattern IDs are real IDs from `knowledge-base/universal/PATTERN_INDEX.json` (queried with python: `use_cases` ∩ {chart-story, stat-highlight, comparison}, ranked by `genre_affinity` for data-viz-infographic + business-finance, then tier and `max_craft`; `unsuitable_for` read in `patterns/<FAMILY>.json`).

## Passage table

| # | Passage (verbatim) | Core idea | Narrative role | Emotional effect | Subject | Content type | Clearest visual form | Medium | Motion purpose | Candidate patterns (reason) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Five percent churn a month sounds small. | A 5% monthly loss feels harmless. | hook | curiosity (mild doubt) | the rate "5%" | statistic | One number, alone, shown huge then *made* small: the figure literally shrinks to the size it "sounds". | typography | emphasise (smallness), create emotion | `U-STORY-NUMBER-THEN-CONTEXT`: number alone first, context after; one number only. `U-CAM-CLOSE-TO-CONTEXT-PULLBACK`: start too close, pull back, here so the figure looks small. |
| 2 | Over a year, it costs you almost half your customers. | 12 months at 5% removes 46 of every 100 customers. | reveal (turn) | tension | a cohort of 100 customers | statistic (proportion) | 100 unit dots; 46 go dark at once. Proportion of people reads better as units than as a chart. | data viz (unit chart) | reveal | `U-DATA-UNIT-GRID-FILL`: "this many out of all of these", 100 units is under the 200-unit limit. `U-STORY-ALARM-COLOUR-BEAT`: the problem named in red. `U-DATA-VERDICT-TINT`: neutral beat, then the flip. |
| 3 | Start with a hundred. | Reset: one cohort of 100. | setup | calm, attention | the cohort | concept | The same grid rewinds: dark dots relight, counter rolls back to 100. | data viz + typography | clarify (we will now see *how*) | `U-DATA-COUNTER-LOCKED-FILL`: the counter and the lit dots are one fact, so the viewer trusts the figure. |
| 4 | Each month, five percent of whoever's left walks away. | The loss is a share of the *remaining* base, so it compounds. | explanation (mechanism) | understanding | month-by-month survivors | process / timeline | A month track ticks 1–12; each tick darkens 5% of the lit dots and drops a point at the survivor count on a chart beside the grid. | data viz | clarify, connect (grid ↔ chart) | `U-DATA-MILESTONE-TRACK`: a head activates each month. `U-DATA-TIP-RIDER-LABEL`: the count rides the newest point. |
| 5 | After twelve months, fifty-four remain. | Exact result: 54 of 100. | proof | sobering | the 5% curve end | statistic | The 54 lit dots collapse into the curve's end point, which carries the "54" label; the chart takes the stage. | data viz | connect (grid becomes chart), emphasise | `U-TRN-ELEMENTS-BECOME-LAYOUT`: the dots travel into their role in the next layout. `U-DATA-TIP-RIDER-LABEL`. |
| 6 | Now halve churn to two and a half percent. | The fix: churn at 2.5%. | comparison (the fix) | hope | the 2.5% curve | comparison | A second curve draws on the same axis while the first steps back. | data viz (line) | reveal, clarify | `U-DATA-TIP-RIDER-LABEL` (variation: second series repeats the move). `U-DATA-TREND-PHASE-COLOUR`: colour carries meaning (red leak, green fix), with direct labels as the second cue. |
| 7 | Seventy-four stay. | 74 of 100 after a year. | proof | relief | the 74 endpoint | statistic | The 74 lands with a small overshoot beside the 54. | data viz + typography | emphasise | `U-DATA-LANDING-OVERSCALE`: the final number overshoots its slot on landing. |
| 8 | And that lead compounds, like interest. | The ratio between the two grows 2.6% a month, compounded. | explanation (turn 2) | insight ("aha") | the lead (ratio) | comparison over time | The time axis stretches 12 → 36 months while both curves keep drawing on one shared driver; a ratio chip counts 1.4× upward. | data viz | reveal, connect | `U-DATA-LINE-RACE`: both series on one shared driver so only the curve shape differs; "linear vs exponential arguments". `U-STORY-PULL-BACK-TO-WHOLE` (adapted: the axis stretches instead of a camera scale). |
| 9 | By year three, it's forty customers to sixteen. Two and a half times as many. | Year 3: 40 vs 16, a 2.5× ratio. | proof / emphasis | conviction | 40, 16, 2.5× | statistic + comparison | Tip labels land on 40 and 16; the ratio chip turns green and grows: the verdict. | data viz + typography | emphasise | `U-DATA-VERDICT-TINT`: neutral chip, then a 1–3-frame colour flip on the word. `U-DATA-TIP-RIDER-LABEL`. |
| 10 | Before you chase more sign-ups, fix the leak. | Priority: retention before acquisition. | payoff / CTA | resolve, urgency | the founder's choice | quote / claim | Back on the opening set: the 100-dot grid, the leak visibly slows; the line "Fix the leak first" gets a marker swipe. | typography + data viz | create emotion, emphasise | `U-TXT-MARKER-SWIPE`: the part you would underline. `U-DATA-UNIT-GRID-FILL` (return of the opening set, stated motif). |

## Notes
- **Numbers checked** (see `brief.md`): 54.0, 73.8, 15.8, 40.2, ratio 1.37 → 2.55. The **absolute gap peaks near month 27 (≈25 points)** and then narrows, so no passage claims "the gap keeps widening"; the *ratio* is what compounds and is what passage 8–9 show.
- **Chart earns its place only in 4–9.** 1–3 are a single number and a unit grid (a proportion of people, not a trend). The line chart arrives when the shape over time is the argument (decay that bends, then two curves whose ratio grows).
- **Rejected candidates:** `U-STORY-ZOOM-OUT-REVERSES-MEANING` (its `unsuitable_for`: "data where the wider view does not actually reverse the reading", and here it amplifies); `U-CAM-PULLOUT-KEEPS-PACE` (`unsuitable_for`: "flat or declining data"); `U-DATA-FOLLOW-CAM-HEAD` (axis leaves frame; precise reading of values matters here).

## Variety and continuity check
| Passage → next | Text animation | Camera | Transition / layout | Born from the last? |
|---|---|---|---|---|
| 1 → 2 | figure shrinks (scale) → statement cut | pull-back → locked | the shrunk "5%" becomes the grid's label | yes (carry) |
| 2 → 3 | flip (colour) → counter roll | locked → slow push | same grid, rewound | yes (same set) |
| 3 → 4 | counter → tick track | push → lateral reframe (grid moves left / up) | grid makes room for the chart | yes (reframe) |
| 4 → 5 | tip rider → carry of dots | reframe → push into chart | dots become the end point | yes (carry) |
| 5 → 6 | label → second tip rider | push → drift | same chart, second series | yes (same set) |
| 6 → 7 | rider → overshoot land | drift → slow push | none (one shot) | yes |
| 7 → 8 | land → chip cut | push → release as axis stretches | same chart, axis stretches | yes |
| 8 → 9 | chip count → verdict flip | stretch lands → locked drift | same | yes |
| 9 → 10 | verdict → marker swipe | locked → pull-out to the grid | chip collapses into the grid | yes (return to opening set) |

**Stated motif:** one short statement line per passage, hard-cut on its word, in the same slot. It repeats on consecutive passages on purpose: it is the muted-viewing caption of the piece.
**Signature move (used once):** the time axis stretching 12 → 36 months while both curves draw on (passage 8).
