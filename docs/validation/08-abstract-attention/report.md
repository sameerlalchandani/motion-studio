# Report: 08 · abstract, "attention is finite"

## Label
**Partial render (clip).**
- Storyboard for the full 21 s piece (5 scenes).
- Scenes 3 and 4 (10 s, 300 frames) are real Remotion code in all 4 variants: `val8-yesno-<portrait|landscape>-<dark|light>`.
- Checked: 10 stills and one muted MP4 (portrait-dark, 0.5 scale, `test.mp4`).
- No sound and no full production.
- The gates were waived for this validation only.

Code: `engine/src/validation/V8.tsx`, plus `v8/field.ts`, `color.ts`, `LightField.tsx`, `InkLine.tsx` and `Video.tsx`.

## Visual strategy
- **One law, shown two ways.** Seven points of light share a fixed budget, and words turn from dim to ink as they're read. In code, the chosen light's share is `1 − Σ others`, so it can only brighten by taking light from the rest.
- **Signature move: the transfer.** Threads of light leave the six other points and are absorbed by the one. It returns once in small form (an ember goes out on "something else") and once more as the loop seam.
- **Calm, premium register.** One continuous shot: no cuts, no colour, no pops. Instrument Serif with italic. A 2.5D camera with one push-in and one pull-back.
- **Themes.** Dark is emitted light in a night room. Light is ink on paper, art-directed rather than inverted.

**Why it doesn't share a template with the other genres:**
- No caption band, keyword box, diagram, chart, UI, object or 3D.
- Meaning colours are deliberately unused; brightness is the only channel.
- Scenes run 3.4–5.4 s, slower than every measured genre.
- The camera serves one idea (moving toward the yes) instead of touring.
- The light theme changes the metaphor's material, not just its tokens.

## Where first principles were used (the collection has only 13 abstract clips)
1. **Conservation as a rendering rule.** No pattern encodes a zero-sum quantity.
2. **Division, not multiplication, in S2.** `U-LOGO-RADIAL-MULTIPLY` means "one makes many", so the source has to visibly shrink.
3. **No light outside the budget.** No particles and no decorative glow, so the library's `Particles` is deliberately unused.
4. **Light theme as ink.** `U-FX-LIGHT-MASK-REVEAL` lists bright grounds as unsuitable.
5. **Dim-to-ink used for meaning, not VO pacing.** For example, "dims." settles to the muted colour.
6. **The ember going out on its word.**
7. **Pacing.** The calm register overrides the measured 2.16 s abstract beat.
8. **Camera.** The camera guide calls abstract too thin, so it was adapted to a single push and a single pull.

## Self-critique (quality-control.md; scored by the validation agent, not a fresh critic subagent)
| Criterion | Score | Justification |
|---|---|---|
| Readability | 4 | The smallest stage text is 73 px in portrait and 77 px in landscape (floors are 30 and 40). The muted "dims." is about 6.4:1 on dark and 4.6:1 on light. Ghosted words are intentionally faint until lit. |
| Timing | 3.5 | The clip confirms the drain ripples outward in rank order and the chosen light grows steadily. The couplet holds about 2 s and the thesis 1.9 s. Weakness: `C.leave` starts slowly, so motes bunch at their sources for about 10 frames before streaking. Fix: a gentler start curve. Full-length timing is untested. |
| Hierarchy | 4 | One hero per beat: in S3 the light, in S4 the 112 px thesis against the 73 px setup line. Italic is the only emphasis channel. |
| Variety | 4 | The camera goes locked, then push, then pull. S2 and S3 share a stage on purpose, as a stated motif. Using one text treatment throughout is also a motif, but a critic may call it monotone. |
| Safe areas | 4 | Everything is inside the portrait (60–940 × 200–1540) and landscape (120–1800 × 70–990) safe areas. After fixes, no ember sits behind the thesis. In the ember beat, the last mote streak crosses just above "Every" in landscape. |
| Both themes | 3.5 | Dark is the stronger world. Light is clean ink, but in-flight motes read as ink tadpoles or spatter, and a faint banding ring remains around the ink drop. |
| Generic/AI risk | 4 | No default glow, no even staggers (`react` offsets and distance-based `dur()`), no fade-on-everything. A blue-haloed point in the dark is a familiar "moon" image. |

**Fixes made after looking at stills:**
1. The halo had a visible disc edge. Changed to a gaussian falloff.
2. A portrait ember sat behind "yes". Re-laid the constellation and lowered the thesis.
3. Motes read as dotted lines, which looked like a diagram. Gave them 8-sample trails and wider bends.
4. The light-theme halo looked like smoke or a burn. Tightened the bleed.
5. A "lit paper" pool banded. Removed it.
6. A landscape ember sat under the thesis. Moved it.
7. Light-theme motes had heavy heads. Evened out the streak and cut the bloom.

Stills checked (10): portrait-dark f10/56/120/270, landscape-light f10/56/120/270, portrait-light f120, landscape-dark f270, plus a frame strip of the light transfer.

## Not verified
- **Audio:** no VO, music or cues were built.
- **Full piece:** full-length timing, and S1, S2 and S5 (split, pull-back, loop seam), which exist in the storyboard only.
- **QC:** `qc_render.py`, contrast measured on renders, and the critic subagent were not run.
- **Banding at full resolution:** everything was checked at 0.5 scale.
- **Other variants in motion:** only portrait-dark was rendered as a clip; landscape and the light theme are untested in motion.

## Library gaps and bugs
- **No word-timed dim-to-ink text component** for the signature pattern `U-TXT-DIM-TO-INK-WORD-BUILD`. Built locally as `v8/InkLine.tsx`; a good library candidate.
- **No emissive-light primitive** (halo, bloom, defocus, ink fallback for light themes) and no flow-along-path helper. Built locally in `v8/LightField.tsx` and `v8/field.ts`.
- **`Environment` grain sits under the content.** Subtle gradients drawn on top aren't dithered and can band. An optional grain layer above the content would fix it.
- **The mixer can't mix without a VO.** `mix.py` requires `--vo`, so music- or SFX-only pieces have no supported path.
- **Tooling.** Parallel `remotion still` runs panic on rspack's shared cache ("State lock mismatch"). Worked around with retries.
- No bugs found in `Environment`, `CameraRig` or `lib/motion`.
- `npx tsc --noEmit` passes.
- *(Lead-session note: the agent also flagged `UNIVERSAL_MOTION_DESIGN_DNA.md` as missing. It was still being written when this validation ran and exists now.)*

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
