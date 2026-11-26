# Training 02: phase reports

## Phases 2–3: Drive inventory and per-clip analysis (done 26 Nov 2026)

**Completed**
- Listed 1,085 files on Drive and downloaded all 1,085 by file ID (0 failures, 722 MB, 125 min of footage). Each file is verified with ffprobe, decoded, and SHA-256 checksummed. Originals are untouched and local only.
- Measured all 1,085 clips (`scripts/preprocess_autoae.py`): every frame decoded for luma, frame difference, optical flow and pan/zoom proxies; PySceneDetect shots; palette; background; adaptive contact sheet with motion strip. 0 errors.
- Analysed all 1,085 clips individually: 22 analyst agents viewed every clip's sheet and wrote 959 full records + 126 short variant records. About 65 clips also got frame-by-frame close-ups. Validator: **1,085 checked, 0 with problems**.
- **1,179 pattern instances** were extracted and exported by family for consolidation. CAM 134, COMP 142, DATA 97, DIA 87, FX 62, LOGO 94, MAP 10, OBJ 77, STORY 37, TRN 103, TXT 194, UI 142.

**Collection facts**
- 747 landscape, 338 portrait. Median 6.0 s, max 30 s. Mostly 1280×720 / 720×1280 at 30 fps.
- Audio: 109 files have an audio track. Most are digital silence; only a handful carry real sound. Nothing was listened to.
- Duplicates: 0 byte-identical. 69 near-duplicates (same duration and matching thumbnails). 933 families. 126 clips confirmed by analysts as true variants; many title-grouped "variants" turned out to be different templates and got full records.
- Craft scores across the 959 full records: 1 → 24, 2 → 570, 3 → 350, 4 → 15. 42 marked notable. Most of this is competent stock, so the library should be curated by craft, not frequency.
- Genres (multi-tag): social 445, kinetic type 304, 2D motion 282, educational 179, logo/brand 156, SaaS 135, data viz 127, UI walkthrough 127, photo montage 88, business 78, **history/documentary 76**, tech/AI 49, 3D product 47, **cinematic 38**, maps/timelines 23, product ad 23, abstract 13, **science 2**.
  - Correction to the plan: documentary and cinematic coverage is better than the filenames suggested. Science, abstract and audio remain thin.

**Fixes made during the run**
- CPU: OpenCV oversubscription. Workers are now pinned to 1 thread each, run at most 4 at a time, and at below-normal priority.
- Shot list: a single-shot clip returned an empty list. Fixed.
- Contact sheets: 9 sheets on cut-heavy clips missed the end of the clip. Fixed by thinning evenly instead of truncating. The 4 records written from the old sheets were re-checked by hand; each analysis was confirmed and noted in `sampling`.
- Near-duplicates: dHash on mostly-black frames matched unrelated clips. Replaced with duration plus 5-thumbnail comparison.

**Files added** (nothing from Training 01 changed)
- `scripts/`: `autoae_list_drive.py`, `fetch_autoae.py`, `preprocess_autoae.py`, `inventory_autoae.py`, `report_autoae_inventory.py`, `make_batches_autoae.py`, `check_autoae_records.py`, `export_autoae_patterns.py`, `check_universal_patterns.py`
- `reference-library/autoae/`: `videos/` (local only), `data/`, `frames/`, `manifest.csv/json`, `checksums.sha256`, `families.json`, `analysis/` (`ANALYSIS_GUIDE.md`, `vocab.json`, `AGENT_BRIEF.md`, `CONSOLIDATION_BRIEF.md`, `records/` ×1,085, `batches/`, `_consolidation/`)
- `docs/VIDEO_COLLECTION_INVENTORY.md`, this file

**Limits**
- Analysts saw ≤18 keyframes per clip plus a motion strip, not every frame. Close-ups were used on about 6% of clips.
- Timings are labelled measured or estimated per claim. Sources are 720p.
- About 245 `other:` tags were coined. They get promoted or merged during taxonomy building.

**Next: phases 4–5** (consolidation and knowledge base)
- 12 family agents merge the 1,179 instances into canonical `U-<FAMILY>-…` patterns with source traceability, using `CONSOLIDATION_BRIEF.md` and checked by `check_universal_patterns.py`.
- Then build the indexes (pattern, genre, technique), the taxonomy, and the topic guides under `knowledge-base/universal/`.

## Phases 4–9: consolidation, knowledge base, skill, library, validation, repo (26–27 Nov 2026)

**Phase 4–5: patterns and knowledge base (done)**
- 1,179 instances were consolidated by 11 family agents into **395 canonical `U-*` patterns**. 1,167 instances were merged and 12 rejected with reasons. Every instance is mapped in `patterns/_map_<FAMILY>.json`, and `check_universal_patterns.py` passes for all 12 families.
- Tiers are recomputed from evidence (`normalize_pattern_tiers.py`), not taken from the agents: 75 signature, 149 common, 171 occasional. The agents had proposed about 50% signature, which was too generous.
- Generated: `PATTERN_INDEX.json`, `GENRE_INDEX.md`, `TECHNIQUE_INDEX.md`, `IMPLEMENTATION_RECIPES/` (12 families), `_taxonomy_counts.json`, `ASSET_MANIFEST.json`.
- Written (by agents, from computed stats): `UNIVERSAL_MOTION_DESIGN_DNA.md`, `MOTION_DESIGN_TAXONOMY.md` (31 proposed vocab terms absorb all 50 frequent `other:` tags), `CROSS_FAMILY_LINKS.json` (91 groups, 375/395 patterns), `TYPOGRAPHY_MOTION_GUIDE.md`, `TRANSITION_LIBRARY.md`, `CAMERA_AND_3D_MOTION_GUIDE.md`, `AUDIO_AND_SYNC_GUIDE.md` (mostly labelled craft guidance), `STORYTELLING_AND_PACING_GUIDE.md`.
- `knowledge-base/INDEX.md` routes between Layer A and Layer B. Layer A files are untouched.

**Phase 6: skill (done)**
- `SKILL.md` was rewritten: universal scope, five creative modes, Layer A/B routing, two workflows (topic → video, script → video), and the hard rules kept plus "never copy a reference" and "never force Layer A".
- New workflows: `semantic-script.md`, `visual-strategy.md`, `voiceover.md`. `storyboarding.md` now carries every per-scene field from the brief. `production.md` points at the library.
- `.env.example` added. Keys are read from the environment only.

**Phase 7: library and gallery (done)**
- 36 components in `engine/src/components/library/{type,ui,transitions,data,diagram,geo,space}`, frame-pure and token-only, in all 4 variants.
- Gallery compositions `gallery-a-*` (76) and `gallery-b-*` (68), with overview sheets in `docs/gallery/`. About 90 stills were checked by the builders.
- `COMPONENT_PATTERNS.json` maps every component to 110 verified pattern IDs.
- Fonts added: Instrument Serif (+ italic) and Barlow Condensed (OFL), which fill the serif and condensed gap the typography analysis found.

**Phase 8: validation (done, partial renders)**
- 8 briefs: tech, cinematic, product ad, science, UI demo, history, business data, abstract. Each has a brief, script, semantic pass, full storyboard and report.
- Representative scenes (8–12 s) are built in all 4 variants. 7 have a muted half-resolution clip and 1 is stills only.
- **None is a full production:** there's no VO (timing estimated), no audio, no QC script and no critic pass. See `docs/validation/README.md` for labels, self-critique and the prioritised library backlog.
- Fixed from validation: the `labelPx` floor raised from 22 to 26 px.

**Phase 9: repo (see below for the push result)**
- Single repo at the `motion-studio` root. The engine's scaffold `.git` (one auto-commit, no remote) was moved to the session scratchpad.
- `.gitignore` excludes source media, frames, per-frame CSVs, renders, music candidates and `.env`. The commit set is about 60 MB.
- `INSTALL.md` covers the lightweight and full installs. Fetch scripts: `fetch_speedy.py`, `fetch_autoae.py`. `requirements.txt`.

**Known gaps, carried forward**
- Validation library backlog: `docs/validation/README.md`.
- No depth of field and no beat tracker in the engine.
- `mix.py` needs a VO.
- Science, abstract and audio coverage in the collection is thin.
- The battery-cold-v2 portrait-dark notes are still pending from the user.
- The ElevenLabs VO for battery-cold-v2 is still a placeholder.

## Phase 9–10 result: GitHub and portability (verified 27 Nov 2026)
- **Pushed:** private GitHub repo `ai-motion-design-studio`, branch `main`. `git ls-remote` showed the remote head equal to the local commit. Visibility: PRIVATE.
- **Fresh-clone check** (lightweight install, Windows 11), run on a new clone from GitHub:
  - 2,987 files
  - `npm ci`: exit 0
  - `npx tsc --noEmit`: exit 0
  - `remotion still gallery-a-kinetic-headline-portrait-dark`: rendered
  - `check_autoae_records.py`: 1,085 checked, 0 problems
  - `check_universal_patterns.py`: all 12 families OK
  - `build_universal_index.py`: reproduced 395 patterns
- **Not tested:** the full install (re-fetching ~1.5 GB of source media from Drive), and macOS/Linux.
