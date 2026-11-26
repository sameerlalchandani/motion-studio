# Validation brief (Training 02, phase 8)

You test the upgraded studio on **one** brief, end to end through the storyboard, plus a representative partial render. Work from `C:\Users\Sameer\Downloads\motion-studio`. You act as the studio: follow `skills/motion-design-studio/SKILL.md` and its workflows. The user has pre-approved the script and storyboard **for this test only**, so don't stop at the gates. Record in the report that the gates were waived for validation.

## Read first
`skills/motion-design-studio/SKILL.md` and `workflows/semantic-script.md`, `visual-strategy.md`, `storyboarding.md`, `production.md`; `docs/STUDIO_DIRECTION.md`; `docs/FEEDBACK.md`; `knowledge-base/INDEX.md`, `knowledge-base/universal/README.md`, `PATTERN_INDEX.json` (query it with python), the relevant guides; `engine/src/components/library/README-A.md` and `README-B.md`.

## Produce, in `docs/validation/<NN>-<slug>/`
1. `brief.md`: the brief as given + mode + layer choice (A, B or both) and why.
2. `script.md`: the VO script (approved-for-test), word count, estimated duration (no VO → reading-speed timing, labelled estimated).
3. `semantic.md`: the semantic pass table, every field, every passage.
4. `storyboard.md`: the direction block + every scene with **all** fields from `workflows/storyboarding.md`, including pattern IDs (real IDs from `PATTERN_INDEX.json`) with the reason each fits *this meaning*.
5. **Representative test:** build the 1–2 scenes that best prove the strategy (6–12 s total) as real Remotion code.
   - Code goes in `engine/src/validation/v<N>/` (your folder) and `engine/src/validation/V<N>.tsx` (replace the placeholder; register compositions `val<N>-<scene>-<aspect>-<theme>` for all 4 variants). Use library components; write new code only where needed, and keep it frame-pure and token-only.
   - `npx tsc --noEmit` must pass. **Don't touch other files.** In particular, never edit `Root.tsx`, the library, or other validations. If the library has a bug, work around it locally and report it.
   - Render stills with `npx remotion still <id> <out>.png --frame=N --scale=0.5 --concurrency=1` (add `--gl=angle` only if you use 3D): 3–4 key frames in portrait-dark and in landscape-light, plus one frame in each of the other two variants. Save them to `docs/validation/<NN>-<slug>/stills/`. **Look at every still** and fix problems before you finish.
   - Optional, CPU-gentle: one muted MP4 of the test scene in portrait-dark, `npx remotion render <id> docs/validation/<NN>-<slug>/test.mp4 --muted --concurrency=1 --scale=0.5`. Only if the stills are good.
6. `report.md`:
   - **Label: concept / storyboard / partial render (stills) / partial render (clip) / full production.** Be exact.
   - Visual strategy in 3–5 lines. Why this differs from the other genres (no shared template).
   - Self-critique against `workflows/quality-control.md` (readability, timing, hierarchy, variety, safe areas, both themes), with scores you actually justify.
   - What was **not** verified (audio sync without a VO, full-length timing, etc.).
   - Library gaps and bugs found.

Reply in **under 120 words**: label achieved, files, the stills you checked, tsc result, gaps.
