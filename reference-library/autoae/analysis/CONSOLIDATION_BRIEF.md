# Consolidation brief: one pattern family → canonical Layer B patterns

You turn the raw pattern instances of **one family** (from the per-clip records) into a small set of **canonical, reusable patterns** for `knowledge-base/universal/`. Work from `C:\Users\Sameer\Downloads\motion-studio`.

## Inputs
- `reference-library/autoae/analysis/_consolidation/<FAMILY>.jsonl`: one line per pattern instance. `inst` = `<code>#<n>`, plus timestamps, technique tags, what/why/sequence/timing and clip context (genre, use, tone, aspect, depth, craft).
- `reference-library/autoae/analysis/_consolidation/summary.json`: counts for every family.
- The full record for any clip: `reference-library/autoae/analysis/records/<code>.json`. Sheets: `reference-library/autoae/frames/<code>/sheet.jpg`. View sheets for the best sources of each canonical pattern (at least the top source of every signature or common pattern) so the write-up rests on pictures, not just text.
- `reference-library/autoae/analysis/vocab.json` (tags), `engine/README.md` and `engine/src/lib/motion.ts` (what the engine already offers: curves, springs, stagger, TextFx, Phone3D, Studio, Environment). Recipes should use these where they fit.

## Rules
1. **Merge** instances that share the same underlying technique: same motion structure and purpose, even if names, colours or subjects differ. **Split** when the motion structure differs, even if the names are alike.
2. Every instance ends up in **exactly one** place: a canonical pattern (`aliases`), or `rejected` with a reason (too generic, e.g. a plain fade; a clip summary rather than a technique; a template-specific gimmick with no reusable principle).
3. **Never copy a template.** Describe the principle and an original way to build it. No template, product, brand or AutoAE names in IDs or names.
4. Tiers: `signature` = high craft or strongly reusable, and seen ≥2 times or craft ≥4; `common` = seen in ≥5 clips; `occasional` = the rest worth keeping.
5. Honesty: `basis` = measured if any merged source measured the timing, otherwise estimated. Audio suggestions are **recommendations** (the clips were not listened to). Say so.
6. IDs: `U-<FAMILY>-<SHORT-KEBAB>` in upper case, e.g. `U-TRN-OBJECT-CARRY-LAYOUT`. Unique within the family.
7. A typical family yields **15–45 canonical patterns**. Fewer, richer patterns beat many thin ones.

## Output 1: `knowledge-base/universal/patterns/<FAMILY>.json`, an array of:
```json
{
  "id": "U-TRN-OBJECT-CARRY-LAYOUT",
  "name": "Objects carry the layout into the next scene",
  "family": "TRN",
  "tier": "signature | common | occasional",
  "frequency": {"clips": 7, "instances": 8},
  "sources": [{"code": "qjl8k3gr", "t": [2.5, 5.1], "craft": 3, "note": "mirrored entries lock onto a band"}],
  "genres": ["product-ad"], "use_cases": ["comparison"], "tones": ["premium-luxury"], "tags": ["element-carry-over"],
  "communicates": "what it says to the viewer",
  "why_it_works": "the perceptual or storytelling reason",
  "visual_elements": "what is on screen", "layout": "where it sits; portrait vs landscape notes",
  "sequence": ["step 1 ...", "step 2 ..."],
  "timing": {"duration_s": "0.6–1.0", "pacing": "how it sits in a scene"},
  "easing": "curve + reason (map to motion.ts curves where possible, e.g. C.land / C.heavy / spring damping 0.8)",
  "motion_character": "weight, overshoot, follow-through, overlap",
  "typography": "type behaviour if relevant, else null", "camera_3d": "camera/depth if relevant, else null",
  "audio": "recommended sync (recommendation, not observed)",
  "suitable_for": "...", "unsuitable_for": "...",
  "complexity": 2, "requirements": "assets/data needed",
  "tools": ["remotion", "r3f?", "svg"],
  "recipe": {"component": "SuggestedComponentName", "props": {"name": "type/meaning"}, "build": ["Remotion implementation steps, frame-pure"]},
  "variations": ["..."], "combines_with": ["U-TXT-...", "U-CAM-..."],
  "aliases": ["qjl8k3gr#0", "..."],
  "basis": "measured | estimated",
  "notes": "caveats"
}
```
Include the 2–5 best `sources` (highest craft, clearest example). The full set lives in `aliases`.

## Output 2: `knowledge-base/universal/patterns/_map_<FAMILY>.json`
`{"mapped": {"<inst>": "<pattern id>", ...}, "rejected": {"<inst>": "<reason>", ...}}`, covering every instance in the jsonl.

## Finish
Run `python -P scripts/check_universal_patterns.py <FAMILY>` and fix everything it reports. Reply in **under 120 words**: canonical count by tier, rejected count, your 5 strongest patterns (ID + a few words), and any cross-family overlaps you noticed (pattern IDs from other families can't be known yet, so describe them).
