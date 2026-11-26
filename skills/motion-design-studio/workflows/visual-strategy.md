# Visual strategy and pattern selection

Turns the semantic pass into a direction. Output: the **direction block** at the top of `storyboard.md`.

## 1. Creative mode
State the mode (Intelligent Auto / Reference-inspired / Style-selected / Custom / Hybrid) and what it implies.
- **Reference-inspired:** list the principles taken from each reference (rhythm, palette logic, transition idea). Never copy the execution.
- **Hybrid:** name the families combined and the reason they're compatible (shared rhythm, shared shape language).

## 2. Layer choice
- **Layer B (universal):** the default.
- **Layer A (speedy_devv):** only for punchy tech/explainer reels or when asked. Its caption band, keyword boxes and black stage are a *style*, not a requirement.
- **Both:** say which beats use which, and why.

## 3. Register and look
- **Register:** technical · explainer · premium · expressive · calm · documentary · cinematic · playful. Pick the curves (`lib/motion.ts` registers) and the cut rhythm: documentary = longer holds and slow push-ins; social = 0.4–1.5 s beats; premium = fewer, slower, heavier moves.
- **Type:** display, text and mono from `FONT_FAMILIES`, each with a reason (see `TYPOGRAPHY_MOTION_GUIDE.md`).
- **Meaning colours:** what energy / danger / ok / cold / brand mean in *this* piece.
- **Theme:** dark and light are both delivered. Note anything that must differ between them beyond tokens.
- **Depth:** flat 2D, layered 2.5D or true 3D, with the reason. 3D costs render time; spend it where it explains.

## 4. Pattern selection
For each passage in `semantic.md`:
1. Query `knowledge-base/universal/PATTERN_INDEX.json`. Filter by `use_cases` and `tags`, rank by `genre_affinity` for this genre, then by `tier` (signature > common) and `max_craft`. Read the full spec in its `file`.
2. Check `unsuitable_for`. If it matches this passage, drop the pattern.
3. Prefer patterns that `combines_with` the previous scene's pattern.
4. Record: pattern ID, why it fits *this meaning*, and what changes from the recipe. Patterns are building blocks, not templates.
5. Run the variety check: no repeated move on consecutive scenes unless it's a stated motif.

When nothing fits, design from first principles (`UNIVERSAL_MOTION_DESIGN_DNA.md`) and note it as a candidate new pattern for `docs/FEEDBACK.md`.
