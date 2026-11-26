# 07 · business-churn: validation report

## Label
**Partial render (stills).**
- Written: script (72 words, about 30 s estimated, no VO), semantic pass, and the full 8-scene storyboard.
- Built: scenes 6–7 (global frames 414–774, 12 s) are real Remotion code, checked as stills in all 4 variants.
- Storyboard only: scenes 1–5 and 8.
- No audio, no VO, no clip.
- **The script and storyboard gates were waived for this validation only** (VALIDATION_BRIEF.md).

## Code
- `engine/src/validation/v7/beats.ts`: estimated beats, global frames.
- `RetentionChart.tsx`: new local component.
- `Video.tsx`.
- `V7.tsx` registers `val7-fixcompound-<aspect>-<theme>` (360 f).
- Library and engine used: `Environment`, `shadow`, TextFx `Cut`, data utils `labelPx` / `alpha` / `polyD`, `lib/motion`.
- Frame-pure, colours from the theme, fonts from TypeSet. `npx tsc --noEmit`: 0 errors.

## Visual strategy
An editorial finance chart story on one persistent set.
- **Grid to chart:** a cohort of 100 customers starts as a unit grid, which shows a proportion of people. It becomes a retention chart only once the shape over time is the argument.
- **Colour:** two meaning colours, danger for 5% churn and ok for 2.5%. Every curve has a direct label, so colour is never the only cue.
- **Type:** numbers in Geist Mono, words in Schibsted Grotesk.
- **Statements:** one hard-cut statement line per passage keeps the piece readable muted.
- **Signature move:** the time axis stretches from 12 to 36 months while both curves draw on one shared driver, and a ratio chip counts 1.4× up to 2.5×.

**How it differs from the other genres:** no device, no 3D, no caption band and no kinetic headline. Nearly all the motion is data motion: lines draw, labels count, the axis rescales. The camera only does a 2.5% push and release, and holds are long enough to read the numbers. The chart earns its place because the shape of the curve is the argument.

**Correction forced by the semantic pass:**
- The absolute gap between the curves peaks near month 27 (about 25 points) and then narrows, so "the gap keeps widening" would be false on screen.
- What compounds is the ratio, (0.975/0.95)^m = 1.0263^m. The script says "that lead compounds" and the chip shows the ratio.
- Checked figures: 0.95^12 = 54.0, 0.975^12 = 73.8, 0.95^36 = 15.8, 0.975^36 = 40.2. Ratios 1.37 and 2.55.

## Self-critique (quality-control.md; scored from stills, motion judged from code)
| Lens | Score | Why |
|---|---|---|
| Readability | 4 | Figures are 68–83 px mono, labels ≥26 px, both curves direct-labelled, numbers verified. Weak spot: for about 3 s the 5% series is dimmed to 40% while the focus hands over, and on light paper its label falls below 3:1. |
| Timing | 3 | Only estimated beats exist. The draw lands a beat before "Seventy-four", the stretch lands on "year three", and the verdict flips on "two and a half times". None of it is checked against a real take. |
| Hierarchy | 4 | Statement, then curves, then tip numbers, then chip: this read order holds in every still. The verdict frame is the busiest: the chip and the "Year 3: 40 vs 16" statement both carry weight for 1.8 s. |
| Variety | 4 | Each move appears once: draw, landing overshoot, connector, chip, axis stretch, colour verdict. The statement cut repeats on purpose (stated motif). In the storyboard, no two consecutive scenes share a move. |
| Safe areas | 4 | Portrait stays inside x 60–940 and y 200–1540. Landscape is recomposed (plot widened to use the width), not cropped. |
| Both themes | 4 | Both run on tokens: light is warm paper with the darker meaning colours and a tinted chip shadow; dark is graphite with faint meaning pools. Nothing beyond tokens needed to change. |
| Craft vs stock | 3.5 | Clean and correct, but a 2D chart sits close to the genre's competent default. The stretch and the counting ratio lift it, and those only exist in motion, which wasn't watched. |

Fixes after the first stills:
1. The "Year 3" label landed at 25% opacity.
2. The portrait verdict chip (1.5×) touched the green curve; portrait now uses 1.25×.
3. Secondary labels on landscape were 22–23 px; they're now ≥26 px.
4. The landscape plot was widened and the portrait plot made taller.

Stills checked (10): portrait-dark and landscape-light at frames 30, 110, 190 and 340; portrait-light and landscape-dark at 250.

## Not verified
- **VO and audio sync:** there's no `words.json`, no cues, no mix and no loudness check.
- **Full-length flow:** scenes 1–5 and 8 are unbuilt, including the hook, the dots-to-chart carry and the payoff.
- **Motion:** no MP4 was rendered and the motion was never watched; it was judged from stills and code.
- **QC:** `qc_render.py` and the critic subagent weren't run.
- **Contrast:** judged by eye, not measured.

## Library gaps and bugs found
1. **LineChart (gap):** it takes one series, its x range is fixed to the `values` array, and it interpolates with a spline. This scene needs several series, an animated domain, exact `y(x)` plotting and per-series end labels, so I built it locally. It could become a `MultiLineChart` in the library.
2. **No UnitGrid component (gap):** `U-DATA-UNIT-GRID-FILL` has no component, and scenes 2, 3, 4 and 8 need one.
3. **`labelPx()` floor was 22 px (bug vs the studio rule):** on landscape with k<1 it returned 22–23 px, below the 26–34 px rule. I worked around it locally with `LABEL_FLOOR = 26`. *(Fixed in the library afterwards; see `docs/validation/README.md`.)*
4. **Two `formatNumber`s (DRY bug):** `data/util.ts` takes an options object and prints `-`; `type/StatBlock.tsx` takes positional args and prints `−`. Both are exported from barrels under the same name.
5. **No caption path without a VO (gap):** `StageCaption` needs `words.json`. A per-passage "statement slot" component would cover unvoiced tests.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent file writes of `report.md` were blocked.)*
