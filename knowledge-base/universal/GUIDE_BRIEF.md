# Guide-writing brief (Layer B)

Write practical craft guides for `knowledge-base/universal/`, grounded in the evidence. Work from `C:\Users\Sameer\Downloads\motion-studio`.

## Evidence (use it; cite pattern IDs and clip codes)
- `knowledge-base/universal/patterns/<FAMILY>.json`: canonical `U-*` patterns (tiers recomputed by evidence; `max_craft`, `frequency`).
- `knowledge-base/universal/PATTERN_INDEX.json`, `GENRE_INDEX.md`, `TECHNIQUE_INDEX.md`, `_taxonomy_counts.json`.
- `reference-library/autoae/analysis/records/<code>.json`: 1,085 per-clip records (use python to aggregate: typography fields, editing.transitions, camera_3d, story, motion.timing). Prefer stats you compute over impressions.
- Layer A for contrast only: `knowledge-base/PRIMARY_MOTION_STYLE_DNA.md` and its topic guides. Don't duplicate them. Say where B differs.
- Engine reality: `engine/lib/motion.ts` curves, `engine/src/components/library/README-*.md`. Every recommendation should be buildable with these, or say what's missing.

## Rules
- **Practical, not essays.** Each guide is about 1,200–2,500 words: decision rules, numbers (durations, offsets, scale ratios) with their basis, do/don't, per-genre adjustments, and pattern IDs as worked examples.
- **Honest sourcing.** Mark each claim as **observed (n clips)**, **measured**, or **craft guidance (not from the collection)**. The collection is 720p, mostly silent template previews: audio advice is craft guidance, and science/abstract coverage is thin.
- **Universal:** cover genres differently (documentary ≠ social ≠ SaaS ≠ cinematic). Never default to one look.
- No template, brand or creator names. No copying sequences.
- Markdown, with headings and short lists or tables. No filler.

Reply in **under 100 words**: files written, word counts, the 3 most useful rules you found.
