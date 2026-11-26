# knowledge-base

Reference-derived style knowledge from the 44 @speedy_devv reels, for building vertical explainer videos in Remotion. No narrator, presenter or character, ever.

**Start with `PRIMARY_MOTION_STYLE_DNA.md`.** Its §11 has the retrieval recipe.

## Read and build from

| File | What it's for |
|---|---|
| `PRIMARY_MOTION_STYLE_DNA.md` | Master style doc: hard rules, formats, ten laws, token summary, conflicts. Read first |
| `style.json` | Machine tokens the engine imports (colours, type, zones, easing, durations, sync). Every value has `basis` and `source_videos` |
| `style-index.json` | Search index over 234 canonical patterns: `by_keyword`, `by_format`, `by_tier`, `by_family`, `alias_to_id` → `file` |
| `reusable-patterns.md` | All 234 pattern specs as readable prose, grouped by family |
| `typography-system.md` | Caption system, keyword box, stage type, footnotes, colour and legends |
| `composition-rules.md` | Frame zones, freed bottom zone, Instagram safe zone, layering, per-format layouts |
| `motion-principles.md` | Easing by role, entrances and exits, blur, durations, stagger, continuity, camera, pacing |
| `transition-system.md` | Transition vocabulary with frame counts, hard-cut rules, chooser, editing rhythm, loop ending |
| `audio-synchronization.md` | VO pace, caption and stage timing against words, pauses, montage cuts, music reels, story structure |
| `2d-animation-guide.md` | Redrawn UI, diagrams, counters, leaders, legends, grids, timelines, mono builds, stamps, end cards |
| `3d-animation-guide.md` | Clean renders vs photoreal sets, cutaways, iso sets, camera journeys, materials, particles, pipeline tiers |

## patterns/

Canonical pattern specs, one JSON array per family. Each pattern has `animation_sequence`, `measurements`, `variants`, `reproduction` and `parameters`.

| File | Family |
|---|---|
| `captions.json` | CAP: caption mechanics |
| `typography.json` | TXT: stage text, counters, footnotes, end cards |
| `audio-sync.json` | AUD: cut-on-phrase, beat grid |
| `ui.json` | UI: redrawn interfaces and their moves |
| `objects.json` | OBJ: object entrances, exits, docks |
| `camera.json` | CAM: dives, cranes, orbits, pull-backs |
| `diagrams.json` | DIA: diagrams, charts, metaphor sets |
| `effects.json` | FX: focus dim, sheen, x-ray, particles |
| `transitions.json` | TRN: scene-to-scene moves |
| `*_merge_log.md` (5 files) | How the per-reel IDs were merged into canonicals, the alias lists, the kept-apart calls and each family's most valuable patterns. `effects-transitions_merge_log.md` also has a transition chooser |

## _build/ (inputs and intermediates, don't build from these)

| File | What it is |
|---|---|
| `GUIDE_BRIEF.md`, `MERGE_BRIEF.md` | Briefs used to write the topic guides and merge the patterns |
| `formats.json` | The six reel formats (F6 excluded) with reel lists and signatures |
| `stats.json` | Measured aggregate stats: durations, shots, wpm, luma, fps, motion bursts, per-reel detail |
| `summaries.md` | One summary and difference list per reel |
| `family_<PREFIX>.md` / `.json` | Pre-merge pattern tables and full specs per family (AUD, CAM, CAP, DIA, FX, OBJ, TRN, TXT, UI) |
| `patterns_all.json` | All 463 per-reel pattern specs before merging |
| `usage.json` | Pattern ID → every shot that used it (video, shot, start, end) |
| `tokens_type_comp.json`, `tokens_motion.json`, `tokens_audio_2d_3d.json` | Token fragments from the topic guides, merged into `style.json` |

## Elsewhere

- Source digests and measurement method: `../reference-library/speedy_devv/analysis/` (`video_NNN_analysis.md`, `shotlog/`, `ANALYSIS_GUIDE.md`).
- `PROFESSIONAL_MOTION_TECHNIQUES.md` arrives in Phase 4. It holds independently researched technique, kept separate from the reference-derived files here.
