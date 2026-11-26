# 07 · business-churn: brief

## As given
Business/data explainer, ~30 s, landscape + portrait, for startup founders. "Why a small churn rate compounds": 5% monthly churn sounds small but leaves ~54% of customers after 12 months (0.95^12 ≈ 0.54); halving churn to 2.5% keeps ~74%; retention compounds like interest, so fixing churn beats chasing new sign-ups. Creative mode: Intelligent Auto. Numbers must be correct and readable; charts must earn their place (shape of the curve is the point).

## Entry point and gates
Topic → video. Script and storyboard gates were **waived for this validation only** (VALIDATION_BRIEF.md: pre-approved for the test). No voiceover exists, so all timing is reading-speed **estimated (no VO)**.

## Mode
**Intelligent Auto.** The brief is a data argument whose proof is a shape: two exponential decay curves on one axis, and a lead that grows as a ratio. The visual language is inferred from that: an editorial finance chart (the business-finance and data-viz genres in `GENRE_INDEX.md`), one persistent set (a 100-customer cohort that becomes the chart), calm pacing, numbers in mono.

## Layer
**Layer B only.** Layer A (speedy_devv caption band, keyword boxes, black stage, punchy fly-ins) is a tech-reel style; `knowledge-base/INDEX.md` says never to push it onto data pieces unless asked. Everything here comes from the DATA, STORY, TRN and TXT families of Layer B, and the studio rules in `docs/STUDIO_DIRECTION.md` / `docs/FEEDBACK.md`.

## Fact check (the numbers on screen)
| Claim | Maths | Shown as |
|---|---|---|
| 5% a month for a year | 0.95^12 = 0.5404 | 54 of 100 remain (46 lost: "almost half") |
| 2.5% a month for a year | 0.975^12 = 0.7380 | 74 of 100 |
| Year 3 | 0.95^36 = 0.1578, 0.975^36 = 0.4019 | 16 vs 40 |
| The lead as a ratio | 0.7380 / 0.5404 = 1.37; 0.4019 / 0.1578 = 2.55 | 1.4× → 2.5× ("two and a half times") |
| Why "compounds like interest" | the ratio is (0.975 / 0.95)^m = 1.0263^m: the lead grows 2.6% a month, compounded | the ratio chip counts up while the axis stretches |

**Correction made while scripting:** the absolute gap between the curves is *not* what compounds. It grows from 20 points (month 12) to a peak of ~25 near month 27, then shrinks to 24 by month 36. So the script never says "the gap keeps widening" and the picture shows the **ratio**, which does grow without limit. Sources: arithmetic only; no external data. `credits.md` would hold "own calculation, cohort of 100, constant monthly churn".
