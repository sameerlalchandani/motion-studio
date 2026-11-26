# AI Motion Design Studio

A Claude Code skill plus a Remotion engine that plans and produces premium motion-design videos of almost any kind: explainers, product ads, SaaS/UI demos, data stories, kinetic typography, documentary and cinematic segments, maps and timelines, and abstract pieces. Every video comes in 9:16 and 16:9, dark and light.

- **Skill:** `skills/motion-design-studio/SKILL.md`. Two workflows (topic → video, script → video), a semantic script pass, five creative modes, approval gates at script and storyboard, ElevenLabs alignment, cue-synced sound, QC with a critic pass.
- **Engine:** `engine/` (Remotion 4, React Three Fiber). Theme × aspect system, motion maths, and 36 library components with a gallery.
- **Knowledge:** `knowledge-base/INDEX.md`.
  - **Layer A:** one creator's reel house style (44 reels, Training 01).
  - **Layer B:** universal: 1,085 analysed clips → 395 canonical patterns, guides, indexes and recipes (Training 02).
- **Rules:** `docs/STUDIO_DIRECTION.md` (what we make) and `docs/FEEDBACK.md` (every note the user has given, as a rule). No narrator, presenter or avatar, ever.

## Quick start
See `INSTALL.md`. The lightweight install is enough to make videos; the full install adds the source collections for re-analysis.
```powershell
cd engine; npm ci; npx remotion studio      # browse gallery-a-*, gallery-b-*, battery-cold-v2-*, val*-*
```
Then, in Claude Code from the repo root: *"Use the motion-design-studio skill: make a 30 s explainer about …"*

## Layout
```
skills/motion-design-studio/   SKILL.md + workflows (scriptwriting, voiceover, semantic-script, visual-strategy, storyboarding, production, audio, quality-control)
engine/                        Remotion engine: src/style, src/lib, src/components/{v2,library}, src/three, src/gallery, src/projects, src/validation
knowledge-base/                INDEX.md · Layer A files · universal/ (Layer B)
reference-library/             speedy_devv/ and autoae/: manifests, checksums, analyses (source media not in git)
scripts/                       analysis, alignment, audio mix, QC, knowledge-base builders, fetchers
projects/<slug>/               scripts, storyboards, words.json, cues, QC reports (renders not in git)
docs/                          direction, feedback, Training 01/02 plans and progress, inventory, validation/, gallery/
assets/                        Earshot SFX (MIT), asset ledger
```

## Status
- Training 01: `docs/V2_AUDIT_AND_PLAN.md`
- Training 02: `docs/TRAINING_02_AUDIT_AND_PLAN.md`, `docs/TRAINING_02_PROGRESS.md`
- Validation of 8 genres: `docs/validation/README.md`

## Licences
Studio code is private to the owner. Third-party: fonts are OFL, HDRIs are CC0 (Poly Haven), Earshot SFX are MIT (generated), and `engine/src/lib/motion.ts` is ported from motion-kit (MIT, `engine/licenses/`). Remotion has its own licence (free for individuals and teams of up to 3). The reference media are third-party works used for analysis only and are not distributed (`reference-library/*/SOURCE.md`). Full list: `knowledge-base/universal/ASSET_MANIFEST.json`.
