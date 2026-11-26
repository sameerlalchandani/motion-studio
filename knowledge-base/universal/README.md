# Layer B: universal motion-design knowledge

Built in Training 02 from **1,085 individually analysed motion-design clips** (After Effects template previews across ~20 genres; 9:16 and 16:9). It is genre-neutral. Layer A (`../PRIMARY_MOTION_STYLE_DNA.md`) is one creator's house style; see `../INDEX.md` for when to use which.

## Start here
1. `UNIVERSAL_MOTION_DESIGN_DNA.md`: the principles, what separates premium from stock, per-genre visual languages.
2. `PATTERN_INDEX.json`: all **395 canonical patterns**, searchable by `use_cases`, `tags`, `genre_affinity`, `tier`, `complexity`, `aspects_seen`. Each entry points to its full spec.
3. `patterns/<FAMILY>.json`: full specs. Each has a sequence, timing, easing, suitable/unsuitable uses, a Remotion recipe, variations, combinations, source clips with timestamps, and `aliases` (every raw instance merged into it).
4. `IMPLEMENTATION_RECIPES/<FAMILY>.md`: the same patterns as readable build cards.

## Families
| Family | Patterns | What |
|---|---|---|
| TXT | 45 | kinetic and stage typography |
| UI | 41 | interfaces, app screens, cards, cursors |
| COMP | 45 | composition and layout systems |
| CAM | 34 | camera moves, 2.5D/3D camera |
| TRN | 28 | transitions |
| DATA | 38 | charts, counters, data stories |
| LOGO | 37 | logo reveals, brand idents |
| DIA | 32 | diagrams, flows, visual metaphors |
| OBJ | 34 | object motion, props, 3D objects |
| FX | 29 | light, particles, texture, stepped looks (strictly curated) |
| STORY | 23 | narrative and pacing devices |
| MAP | 9 | maps, routes, geographic storytelling (thin coverage) |

**Tiers** are recomputed from evidence by `scripts/normalize_pattern_tiers.py`, not taken from the analysts:
- `signature` (75): max craft ≥ 4, or ≥ 5 clips with craft ≥ 3. Premium, or proven and good.
- `common` (149): seen in ≥ 3 clips. A recurring stock technique.
- `occasional` (171): the rest worth keeping.
Prefer signature patterns. Common ones are competent defaults; make them better than their sources.

## Guides
`TYPOGRAPHY_MOTION_GUIDE.md` · `TRANSITION_LIBRARY.md` · `CAMERA_AND_3D_MOTION_GUIDE.md` · `AUDIO_AND_SYNC_GUIDE.md` · `STORYTELLING_AND_PACING_GUIDE.md` · `MOTION_DESIGN_TAXONOMY.md` · `GENRE_INDEX.md` · `TECHNIQUE_INDEX.md` · `CROSS_FAMILY_LINKS.json` (related or near-duplicate patterns across families, and which to reach for first) · `ASSET_MANIFEST.json` (fonts, HDRIs, SFX, music candidates, licences).

## How it was built (traceable)
`reference-library/autoae/`: Drive listing → download (SHA-256) → measurement of every frame (`data/`) → adaptive contact sheets → **one analyst record per clip** (`analysis/records/`, validated) → 1,179 pattern instances → per-family consolidation into canonical patterns (`patterns/_map_<FAMILY>.json` maps every instance: 1,167 merged, 12 rejected with reasons) → evidence-based tiers → generated indexes. Method and limits: `docs/VIDEO_COLLECTION_INVENTORY.md`, `docs/TRAINING_02_PROGRESS.md`.

## Regenerate
```powershell
python -P scripts/export_autoae_patterns.py      # instances by family (after records change)
python -P scripts/normalize_pattern_tiers.py      # tiers + frequency from evidence
python -P scripts/check_universal_patterns.py     # every instance mapped, schema, ids
python -P scripts/build_universal_index.py        # PATTERN_INDEX, GENRE_INDEX, TECHNIQUE_INDEX, taxonomy counts
python -P scripts/build_recipes.py                # IMPLEMENTATION_RECIPES
```

## Limits
- Sources are 720p, mostly silent previews of stock templates (median craft 2–3 of 5). Timing is marked measured or estimated per pattern.
- Audio guidance is craft knowledge, not learned from the clips.
- Thin coverage: science (2 clips), abstract (13), maps (23 clips, 9 patterns).
- Patterns are principles. Never reproduce a source clip's exact sequence or look.
