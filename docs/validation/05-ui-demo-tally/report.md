# 05 · Tally (UI demo): report

**Label: partial render (clip).**
- Done: script, semantic pass and full storyboard (6 scenes, about 25 s).
- Built: storyboard scenes 3 + 4 (9.0 s, one continuous shot) as Remotion code in all 4 variants, checked as stills, and rendered once as a muted 540×960 MP4 (portrait-dark, `test.mp4`).
- Paper only: scenes 1, 2, 5 and 6.
- Not done: VO, sound, mix, mechanical QC script, critic subagent.

The approval gates (script, storyboard) were **waived for this validation only**, as the validation brief instructs.

## Visual strategy
- **One continuous product shot.** The phone is the anchor from S2 to S6 and nothing ever cuts. Every new state is born from the last: photo → lines → rows → taps → links → logo.
- **Signature move, used once.** Printed receipt lines lift off the photo and land as app rows. They change face mid-flight (mono Portuguese → sans English) while the price stays mono.
- **Aspect use.** Landscape uses its width for cause → effect: the tap happens in the phone on the left, and the Balances panel answers on the right. Portrait can't, so it dives toward the rows and chips instead.
- **Interaction and colour.** A bodiless fingertip pad drives every interaction. Meaning colour is limited to brand (your selection) and ok (assigned).

**Why this differs from the other genres:**
- There's no caption band, keyword box, chart, diagram or map. The interface *is* the explanation, so the grammar comes from SaaS/UI patterns: single container morph, item absorbed by target, cursor click state flip, dive to detail, fixed anchor swap.
- Timing follows UI pacing: one interaction every 2–3 s, results held about 1 s.
- There's no camera move unless an aspect needs one.
- The headline slot is a quiet, rewritable super, not a kinetic type event.

## Representative test
- **Code:** `engine/src/validation/V5.tsx` and `engine/src/validation/v5/` (`beats.ts`, `layout.ts`, `Scene.tsx`, `ReceiptPhoto.tsx`, `ItemRow.tsx`, `TallyScreen.tsx`, `TapDot.tsx`, `Ledger.tsx`).
- **Compositions:** `val5-itemise-portrait-dark`, `val5-itemise-portrait-light`, `val5-itemise-landscape-dark`, `val5-itemise-landscape-light` (270 f, 30 fps).
- **Library used:** `PhoneFrame2D`, `cursorPosition`, `panelMotion`, `carryRect`, `KineticHeadline`, `CameraRig`, `Environment`, `shadow`, `alpha`, `labelPx`, `lib/motion`. New local code was written only where the library had no equivalent (see gaps).
- **Typecheck:** no errors in any val5 file at the time of the run.
- **Stills** (`stills/`, scale 0.5), all viewed:
  - portrait-dark: f18 (scan), f46 (lines in flight), f62 (photo absorbs), f120 (chips arrive, camera pushing), f176 (two people assigned), f232 (Everyone cascade)
  - landscape-light: f18, f50, f176, f232
  - portrait-light: f176
  - landscape-dark: f50
- **Frame strips** of the clip (1.0–3.0 s at 6 fps, 3.0–4.4 s at 5 fps) were checked for the motion between stills.
- **Fixes made after looking:**
  1. The portrait camera push let the phone's top edge hit the headline, so the push went from y 110 / z 200 to y 70 / z 150. The Send button still ends at y ≈ 1484, inside the 1540 safe line.
  2. "Not assigned" used `textFaint` (about 2.9:1 on the dark surface, estimated). It now uses `textMuted`.
  3. In portrait the photo's arc swung it outside the screen while it shrank to the thumbnail, so the arc is now landscape-only.
  4. The status pill sat empty for 8 frames between states. It's now 5.

## Self-critique (`workflows/quality-control.md` lenses; scored from stills and strips, not by a critic agent)
| Lens | Score /5 | Why |
|---|---|---|
| Readability | 4 portrait · 3.5 landscape | Portrait row text is about 26 px after the push, and amounts are mono and tabular. Landscape in-phone text is only 17–19 px. The Balances panel (26–30 px) carries the readable layer there, but the row sub-lines and chip amounts are small in both aspects (about 13–16 px). |
| Timing | 3.5 (estimated) | Six lines land in about 1.5 s, and the thumbnail absorb follows straight on. It reads in the strip but is dense against a 1.9 s VO line. "6 items found" shows for only about 1 s before the hint replaces it. Not checked against a real voice. |
| Hierarchy | 4 | One hero per beat: the scan, then the flights, then the selected row and the touch. Landscape splits attention between the phone and the panel on purpose (cause → effect). In S3 the half-covered paper behind the landing rows is busy for about 0.5 s. |
| Variety | 4 | Scan, carry, absorb, taps and cascade are all different moves. The headline repeats its animation on purpose (the slot-rewrite motif). The camera moves only in portrait. |
| Safe areas | 4.5 | All portrait text sits inside y 200–1540 at the measured frames. In landscape only the phone bezel (y ≈ 1027) crosses the 990 line, and it holds no text. |
| Both themes | 4 | Light reads as its own warm world (tinted shadows, white rows on a paper ground). In landscape-dark the photo card's dark table nearly merges with the ground, so it reads as paper without a card edge. |
| Generic / AI tells | 4 | No glows except a functional scan line, no even staggers (`react()`), no fade-on-everything (supporting text hard-cuts). The status pill is a common SaaS trope, kept because it is real app behaviour. |

Overall the test lands at "good" (no lens below 3.5). It isn't studio-grade yet: the landscape in-phone type and the S3 density need a pass.

## Not verified
- **VO sync and word timing:** there's no voiceover, so every timing is **estimated (no VO)**.
- **Full length:** the 25 s timing and pacing, and scenes 1, 2, 5 and 6, which weren't built.
- **Sound:** no sound design, mix or loudness check (−14 LUFS / −1 dBTP). `qc_render.py` wasn't run, since there's no final deliverable.
- **Other variants in motion:** landscape and the light variants were checked as stills only. The clip is portrait-dark only.
- **Critic and contrast:** no critic subagent pass. The contrast figures above are estimates from token values, not measurements.
- **Resolution:** everything was rendered at scale 0.5.

## Library gaps and bugs
1. **`Cursor` has no touch mode.** Phone demos need a fingertip pad, not a pointer arrow. I built a local `TapDot` that reuses the library's `cursorPosition()`. Candidate: `Cursor variant="touch"`.
2. **`PhoneFrame2D` doesn't expose its screen rect.** To land carried elements exactly on in-app slots I mirrored its private 3.4% bezel constant in `layout.ts`. That's fragile: if the frame changes, the landings drift. Candidate: export `phoneScreenRect(width)`.
3. **`ElementCarry` / `carryRect` carries a rect only.** There's no helper for content that changes look mid-carry (a cross-over between two renderings), so `ItemRow` does it by hand. Candidate: `MorphCarry` with `from`/`to` render props and a cross-over window.
4. **No status-pill / single-container morph component,** even though `U-UI-SINGLE-CONTAINER-STATE-MORPH` is a signature, craft-4 pattern. Written locally in `TallyScreen`.
5. **`KineticHeadline` has no in-place rewrite.** Two instances with `outAt` / `at` in the same slot work, but a `texts[]` + `at[]` slot mode would be cleaner.
6. **Prop geometry has no home in the tokens.** The receipt photo is drawn at a fixed design size (360 × 480) with its own print sizes, then scaled. Its colours are all tokens, but those print sizes are local numbers by necessity. A place for prop geometry in the tokens would make this explicit.

No library bugs found.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
