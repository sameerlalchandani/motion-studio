# Training 02: audit and plan

Status: **waiting for approval.** Nothing has been downloaded or changed. The only thing written so far is this file. A metadata-only Drive listing sits in the session scratchpad.

## 1. Training 01: what actually exists (audited 26 Nov 2026)

| Area | State | Notes |
|---|---|---|
| Reference library | Done | `reference-library/speedy_devv/`: 44 reels, manifest, checksums, 1 fps sheets. 868 MB, local only |
| Per-video analysis | Done | 44 `video_NNN_analysis.md` + shot logs (802 shots), method in `analysis/ANALYSIS_GUIDE.md` |
| Knowledge base | Done | `knowledge-base/`: Style DNA, 7 topic guides, `style.json` tokens, `style-index.json` (234 patterns, 190 aliases) |
| Engine | Done | Remotion 4.0.545, React Three Fiber, theme × aspect (4 variants), Motion Kit port, word-timed timeline |
| Audio | Done | Earshot SFX (32 takes), cue sheets, `mix.py` to −14 LUFS, Openverse fetcher. No acceptable music bed yet |
| QC | Done | `qc_render.py` (spec, loudness, black, freeze, holds, IG safe zone) + critic-agent rubric |
| Skill | Written, **not installed** | `skills/motion-design-studio/` (SKILL.md + 5 workflows). Not in `~/.claude/skills` |
| Example | Rev 2 rendered | `battery-cold-v2`, 4 variants. Placeholder SAPI voice. Awaiting your notes on portrait dark |
| Git / GitHub | **Not done** | `motion-studio` is not a git repo. the GitHub repo does not exist |
| Portable install | **Not done** | No lightweight/full install docs, no `.env.example`, no tests beyond the QC scripts |
| CLAUDE.md | None | Rules live in the skill, `docs/STUDIO_DIRECTION.md` and `docs/FEEDBACK.md` |

The brief assumes an existing repo. There isn't one, so step 12 needs a decision (see §7).

## 2. The Drive collection (verified, metadata only)

- Access: public link, readable without sign-in. Listed recursively through Drive's folder view. 24 files probed remotely with ffprobe (header only, no full downloads).
- **1,085 MP4s** in 11 folders `autoae-templates-01..11` (100 each, last has 85). Nothing else in the folder.
- What they are: **preview renders of After Effects templates** (filenames like "3D Word Wheel Promo 10-Card Carousel & Logo Reveal [olj6ytsc]"). The bracket code looks like a stable template ID.
- Sample of 24: 3–17 s each (about 7 s typical), 1280×720 or 720×1280 (a few 1276/1284 wide), 24–30 fps, H.264, **mostly silent** (2 of 24 had audio), about 0.5 MB each.
- Estimates: **~0.55 GB in total, ~2 hours of footage.** That is small enough to analyse every clip; no sampling needed.
- Duplicates: 98 files repeat an exact title, and colour/version variants ("… Purple", "… Teal") collapse the set to about **973 families**. Visual near-duplicates still need hashing after download.
- Filename keyword counts (rough, overlapping): text/typography 363, footage/photo 219, logo 164, explainer/process 143, chart/data 138, UI/SaaS/app 120, 3D 100, character 83, social 75, product 75, transitions 66, hand-drawn 19, map 15, timeline 13, particles 3.

### What this collection can and can't teach

It's strong on kinetic type, logo reveals, UI/SaaS cards, charts, 2.5D/3D promos, transitions and layout systems. It's **thin on** cinematic narrative, documentary/history, science, maps and abstract work, and has **almost no audio**. So:
- the audio guide grows from Training 01 and general practice, not from these clips;
- the 8 validation briefs for cinematic, documentary, science and abstract work will lean on general craft knowledge, labelled as such and not claimed as learned from the collection;
- if you want those genres learned properly, a second, smaller set of references (documentary, cinematic, science explainers with sound) would fix it.

### Licensing

These are previews of commercial templates. Plan: analyse them privately, extract principles, and write original implementations. Never copy a template's exact sequence, never ship the clips or frames in the repo, and keep the source clips local only, like the speedy_devv reels. Pattern records cite the clip ID and timestamp for traceability.

## 3. How Training 02 plugs in (no moves, no renames)

```
reference-library/
  speedy_devv/                 Layer A (unchanged)
  autoae/                      NEW: videos/<folder>/<original name>, manifest.csv, checksums.sha256,
                               frames/, analysis/ (per-clip JSON + short notes), data/
knowledge-base/                Layer A files stay exactly where they are
  universal/                   NEW Layer B:
    UNIVERSAL_MOTION_DESIGN_DNA.md, MOTION_DESIGN_TAXONOMY.md, GENRE_INDEX.md, TECHNIQUE_INDEX.md,
    TYPOGRAPHY_MOTION_GUIDE.md, TRANSITION_LIBRARY.md, CAMERA_AND_3D_MOTION_GUIDE.md,
    AUDIO_AND_SYNC_GUIDE.md, STORYTELLING_AND_PACING_GUIDE.md,
    patterns/ (one JSON per pattern), PATTERN_INDEX.json, recipes/ (implementation recipes)
  INDEX.md                     NEW: one entry point that says when to use Layer A, B or both
engine/src/components/library/ NEW reusable components + a gallery composition (Remotion)
skills/motion-design-studio/   EXTENDED: creative modes, semantic script pass, pattern selection, two workflows
docs/VIDEO_COLLECTION_INVENTORY.md
```

Layer A stays the "speedy" house style. Layer B is genre-neutral. The skill picks A, B or both per brief and never applies speedy_devv by default to unrelated genres.

## 4. Analysis method (all 1,085, individually)

1. **Download** with gdown by file ID into `reference-library/autoae/videos/` with original names. Verify with ffprobe, then SHA-256 and the manifest. Retry failures; log any that stay blocked.
2. **Automated pass per clip** (scripts, no model cost): ffprobe spec, PySceneDetect shot boundaries (already installed), adaptive keyframes (shot starts + midpoints, about 6–12 per clip), frame-difference and optical-flow motion curves, dominant palette and background, light/dark, perceptual hashes for near-duplicates, audio stats where present. OCR for on-screen text: add RapidOCR (MIT, pip, Windows-friendly), or skip it and let the vision pass read text.
3. **Vision pass per clip**: a contact sheet with timestamps plus the metrics go to an analyst agent, which writes one structured JSON record per clip (genre tags, visual language, type, motion and easing, transitions, camera/3D, graphic system, storytelling, likely AE technique → Remotion approach, pattern candidates with timestamps). It separates observed from inferred and records the sampling used. Compact records, not essays.
4. **Checks**: a validator (like `check_analyses.py`) rejects records with missing fields or timestamps past the clip length. Spot-audit 5% by hand against the frames.
5. **Consolidation**: cluster pattern candidates, merge near-duplicates into canonical patterns with aliases (same approach as `build_style_index.py`), then build the indexes and guides.

Cost and time, honestly: download ~10–20 min. Automated pass ~1–2 h on this laptop. The vision pass is the big one: about 2–3M tokens, run as ~10 batch agents of ~110 clips each over a few hours. Colour variants share one family record plus a variant note, which cuts work by ~10%.

## 5. Build, validate, ship

- **Phase 6, skill:** add the five creative modes, a semantic script pass (per passage: idea, role, type of content, best visual form, motion purpose), pattern selection with reasons, both workflows (topic → video, script → video), and a storyboard schema with every field from the brief. Approval gates unchanged.
- **Phase 7, library:** only components that earn it. Likely: kinetic type set, lower thirds/labels, bar/line/pie/counter charts, timeline, simple map (static SVG first), UI card/app screen kit, transitions (mask, wipe, match cut, push), parallax/camera rig, restrained particles. Each gets a gallery entry in a `library-gallery` composition with stills.
- **Phase 8, validation:** 8 briefs as listed, each with its own storyboard and, where feasible, a short rendered test, each labelled concept / storyboard / partial render / full render. No shared template.
- **Phase 9, GitHub + portability:** see §7.

## 6. Risks

- **Licensing** of the template previews (handled above: local only, principles only).
- **Low resolution (720p) and compression**: fine type detail and exact easing curves are approximate. Recorded as a limitation per clip.
- **Silent clips**: no audio learning from this set.
- **Genre gaps**: see §2.
- **Token cost** of the vision pass (~2–3M). It runs in batches you can stop at any time.
- **Disk**: 42 GB free. Need about 0.6 GB for the clips plus 1–2 GB for frames and data. Fine.
- **Repo size**: clips and frames stay out of git. The repo holds scripts, knowledge base, skill and engine (well under 100 MB). A `fetch_references` script re-downloads from your Drive for the full install.

## 7. Decisions needed

1. **Go ahead** with downloading and analysing all 1,085 (about 2–3M tokens for the vision pass)?
2. **GitHub:** the repo doesn't exist yet. Create `ai-motion-design-studio` as **private**, with Training 01 as the first commit and Training 02 on top? (No Claude attribution in commits.)
3. **OCR:** add RapidOCR, or let the vision pass read on-screen text?
4. **Genre gaps:** proceed with this set only, or will you add references for cinematic, documentary, science and abstract work later?
