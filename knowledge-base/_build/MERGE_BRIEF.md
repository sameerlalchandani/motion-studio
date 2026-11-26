# Pattern merge brief

The 44 reference reels produced 463 pattern specs under 410 IDs, logged by 44 analysts working in parallel. Many overlap: the same move got different names in different reels. Your job is to merge one family into a clean **canonical pattern library** that a motion engine (Remotion/React) and a Claude Code skill will use to pick and rebuild animations.

## Inputs (in `knowledge-base/_build/`)
- `family_<PREFIX>.md`: a compact table (id, the reel whose spec it is, name, which reels use it with use count, duration, easing, description), plus IDs registered without a full spec.
- `family_<PREFIX>.json`: the full specs. Read a spec here when the table isn't enough to judge a merge or write the reproduction.
- `usage.json`: pattern ID → every shot that used it (video, shot, start, end).
- `formats.json`: the six reel formats. F6 (character skits) is excluded. Never produce a character, avatar or narrator pattern.
- Per-reel digests in `reference-library/speedy_devv/analysis/video_NNN_analysis.md`, if you need context.

## Merge rules
- Merge when two IDs describe the **same reusable move with the same parameters shape**, even if the subject differs. For example, "number counter expo-out" on RAM and on views is one pattern with a parameter.
- Keep them separate when the motion mechanics differ (spring vs linear, mask vs scale, camera vs object).
- Domain-specific metaphors (DIA-METAPHOR-KITCHEN, DIA-CLAW-GRAB…) should become **generalised patterns**. For example, "Physical metaphor set: abstract system drawn as a persistent physical scene", with the specific reels as examples. Only keep a narrow one if its mechanics are genuinely unique and reusable.
- Prefer an existing ID as the canonical ID (the clearest, most-used one). List every merged ID in `aliases`. **Every one of the family's IDs must end up either canonical or an alias of exactly one canonical**, so nothing is lost.
- Conflicting measurements across reels (for example expo-out vs easeOutQuad) should be recorded as a range or as variants in `measurements`/`variants`, not averaged away.

## Output
Write `knowledge-base/patterns/<family_slug>.json`, a JSON array of canonical patterns:

```json
{
  "id": "TXT-COUNTER-ROLL",
  "name": "Number counter that rolls to a value",
  "family": "TXT",
  "aliases": ["TXT-LIVE-COUNTER", "UI-STAT-PILL-COUNTUP"],
  "tier": "core | common | signature | rare",
  "frequency": {"videos": 14, "uses": 37},
  "formats": ["F1-DARK-STAGE-EXPLAINER", "F2-CHAPTER-FLIP-SYSTEM"],
  "references": [{"video": "001", "time_range": "0.0–3.0", "note": "race counters, linear"}, {"video": "035", "time_range": "…", "note": "expo-out, starts on the spoken number"}],
  "description": "what it is and what job it does in the story",
  "when_to_use": "narrative trigger: e.g. 'any spoken number that matters'",
  "animation_sequence": ["frame 0: …", "…"],
  "duration_s": "0.5–1.7",
  "easing": "expo-out (default); variants: linear for work-in-progress, easeInOutCubic in skits",
  "visual_requirements": "…",
  "reproduction": "Concrete Remotion recipe: interpolate/spring configs, blur px, sizes at 1080 width, colours",
  "parameters": {"from": 0, "to": "number", "durationFrames": 30, "easing": "expoOut", "format": "{n}%"},
  "measurements": {"…": "…"},
  "variants": ["…"],
  "basis": "measured | estimated | mixed",
  "notes": ""
}
```

Tiers: **core** = in ≥8 reels or part of the house grammar; **common** = 3–7 reels; **signature** = in 1–2 reels but distinctive, high-value and reusable; **rare** = narrow or one-off (keep it, but say so).

Also write `knowledge-base/patterns/<family_slug>_merge_log.md`: canonical count, and each canonical with its aliases on one line. Plus a short list of the 5–10 most valuable patterns in the family and why.

Validate your JSON parses (`python -P -c "import json;json.load(open(...,encoding='utf-8'))"`) and that every family ID appears exactly once across ids+aliases. Write a tiny check script in your scratch folder if useful.
