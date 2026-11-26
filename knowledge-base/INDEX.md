# Knowledge base: start here

Two layers that work alone or together. Studio rules in `docs/STUDIO_DIRECTION.md` and `docs/FEEDBACK.md` override both.

| | Layer A: reference house style | Layer B: universal |
|---|---|---|
| Source | 44 @speedy_devv reels (Training 01), 9:16, ~52 min | 1,085 motion-design clips across ~20 genres (Training 02), 9:16 + 16:9, ~125 min |
| What it knows deeply | one creator's tech-explainer reel grammar: caption band, keyword boxes, black stage, fly-ins, counters, VO-locked cuts | broad technique families: kinetic type, UI/SaaS, charts, diagrams, camera, transitions, logos, maps, objects, effects, story structures |
| Start file | `PRIMARY_MOTION_STYLE_DNA.md` | `universal/README.md` → `universal/UNIVERSAL_MOTION_DESIGN_DNA.md` |
| Find a pattern | `style-index.json` (`by_keyword`, `by_format`) → `patterns/*.json` | `universal/PATTERN_INDEX.json` (filter `use_cases`, `tags`, `genre_affinity`, `tier`) → `universal/patterns/<FAMILY>.json` |
| Pattern IDs | `CAP-`, `TXT-`, `OBJ-`, `UI-`, `DIA-`, `TRN-`, `CAM-`, `FX-`, `AUD-` | `U-<FAMILY>-…` (`TXT UI COMP CAM TRN DATA LOGO DIA OBJ FX STORY MAP`) |
| Topic guides | `typography-system.md`, `composition-rules.md`, `motion-principles.md`, `transition-system.md`, `audio-synchronization.md`, `2d-animation-guide.md`, `3d-animation-guide.md` | `universal/TYPOGRAPHY_MOTION_GUIDE.md`, `TRANSITION_LIBRARY.md`, `CAMERA_AND_3D_MOTION_GUIDE.md`, `AUDIO_AND_SYNC_GUIDE.md`, `STORYTELLING_AND_PACING_GUIDE.md`, `MOTION_DESIGN_TAXONOMY.md`, `GENRE_INDEX.md`, `TECHNIQUE_INDEX.md` |
| Raw evidence | `reference-library/speedy_devv/analysis/` | `reference-library/autoae/analysis/records/<code>.json` |

## Which layer?
- **Layer B by default**, for any genre.
- **Layer A** when the brief is a punchy narrated tech/explainer reel for social, or the user asks for "the speedy look".
- **Both** when a Layer A reel needs a technique Layer A lacks (a chart, a map, a UI walkthrough). Take the technique from B, keep A's grammar around it.
- **Never** push Layer A's caption band, black stage or keyword boxes onto documentary, cinematic, product-ad, abstract or data pieces unless asked.

## Honesty notes
- Layer B clips are 720p, mostly silent template previews. Timing marked *measured* came from frame strips or metrics; everything else is *estimated*. Audio and sync guidance in Layer B is general craft, labelled as recommendation.
- Layer B is thin on science (2 clips), abstract (13) and sound. The guides say where they rely on general craft knowledge rather than the collection.
