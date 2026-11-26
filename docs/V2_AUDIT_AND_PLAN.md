# Motion Studio v2: audit and implementation plan

23 Nov 2026. Responds to the "Motion Design & SaaS Video Production Master Prompt". Nothing below is built yet. This is the plan for approval.

## 1. Audit of what exists

**Pipeline today:** 44-reel knowledge base (Style DNA, 234 patterns, `style.json`) → Remotion 4.0.545 engine (Caption, FlyIn/Pop/BlurIn, Counter/Label/Footnote/Stamp, Camera/Scene, Ground) → `align_voiceover.py` (faster-whisper + script alignment) → render → `qc_render.py` (spec, black frames, silence, freeze, safe zone, contact sheet). Portrait only, dark only. No sound design, no 3D, no asset sourcing.

**Why the pilot looks artificial (measured on `pilot-cold-battery_v1.mp4`):**

| Area | Problem |
|---|---|
| Objects | The phone is a CSS rectangle with a gradient bezel: no glass, reflections, status bar or real UI. Frost is random dots. The cell is flat rectangles with CSS patterns, and the ions are plain dots. All placeholder-grade. |
| Light and depth | Flat #111 ground plus a vignette. No key light, no contact shadow, nothing tying the object to an environment. The "warm" beat is one radial blob. |
| Motion | Three dead holds (1.87–2.53 s, 3.07–4.00 s, 14.93–15.87 s). No anticipation, follow-through or springs. Labels and footnotes use generic blur-ins. One camera move carries the whole reel. |
| Typography | Figtree was adopted because it matched the reference, not chosen for the piece. Stage labels at 24 px tracked caps are hard to read on a phone. |
| Clutter | Source footnote and disclosure text sit in the frame (the v2 brief removes these). |
| Audio | Robotic SAPI placeholder. No SFX, ambience or music. −17.5 LUFS integrated, −0.2 dBFS true peak (too quiet overall, peaks too hot). |
| System gaps | No theme or aspect abstraction in the tokens, no storyboard or art-direction stage, no aesthetic QC (only mechanical checks), no asset or licence ledger. |

## 2. Tool evaluation (verified, not assumed)

| Tool | What it actually is | Licence | Decision |
|---|---|---|---|
| **Remotion** | Frame-driven React video, already our engine | Free ≤3 people | **Keep as the only renderer** |
| **Motion** (motion.dev) | Animation library. Components use wall-clock time and flicker in renders | MIT | **Borrow only** the pure `spring()` generator and easing functions, wrapped in `lib/anim.ts` |
| **Motion Kit** (hughminhphan) | A Claude skill plus a 361-line GSAP helper for HyperFrames. One commit, 51★ | MIT (keep notice) | **Port the maths:** closed-form spring, ~50 named curves, distance-based duration `dur(px)`, uneven reaction offsets, seeded wiggle/noise for living holds, textRange/scramble/trackIn/typeOn/wipe text effects, speed ramp, plus its light/grain SVG tricks. Its register-based rules go into the skill. |
| **HyperFrames** | HeyGen's HTML-to-video engine (skills already installed) | Apache-2.0 | **Don't switch** (rewrite cost, little gain). Borrow its audio-ducking pattern. The skill will say "Remotion only", because the hyperframes skill claims every video request. |
| **Impeccable** | Design-critique skill (project skill, v4.5) | Apache-2.0 | **QC stage:** a separate critic agent runs `critique`/`typeset`/`colorize`/`layout` on stills and contact sheets, plus a contrast floor (4.5:1 body, 3:1 large) |
| **Earshot** (Leonxlnx) | Code-generated SFX from text (922 designs, 252 film SFX), CLI + MCP + plugin, CPU-only | MIT, outputs free for commercial use, no credit | **Integrate as the primary SFX source** (listening models ~2.2 GB are optional) |
| **Real SFX** (Clipwing) | Skill that finds hit moments in an MP4 and places sounds from your library | Scripts MIT, 78 CC0 UI sounds, but no LICENSE file | **Optional.** Our engine already knows the exact event frames, so the composition exports a `cues.json` and we place sounds deterministically. Real SFX stays a fallback for finished MP4s. |
| **Openverse** | CC-licensed image and audio search API, including `sound_effect` | Per-asset licence, not verified upstream | **Integrate a fetcher** limited to commercial-safe licences (CC0, PDM, BY, BY-SA; reject NC/ND), with an attribution ledger. Anonymous use works; a token needs your email. |
| **FFmpeg** | Installed (9.0.2) | LGPL/GPL build | Mixing: VO + SFX + music, ducking, loudness to **−14 LUFS / −1 dBTP**, final encode |
| **Whisper** | faster-whisper installed and in use | MIT | Keep. Alignment already works. |
| **yt-dlp** | Media downloader, not installed | Unlicense | **Install via pip.** Only for media we have rights to (your own uploads, licensed or CC sources), logged in the ledger. Instagram/YouTube terms forbid scraping. |
| **VideoUse** (browser-use) | Agentic editor for raw talking-head footage. Needs ElevenLabs Scribe credits, and has a Windows encoding bug | MIT | **Skip:** wrong job (we don't edit raw footage) |
| **Null Motion** | Either a now-deleted HyperFrames study viewer repo, or a paid hosted editor with no API yet | MIT / paid | **Skip:** dead, or not automatable |
| **media-use** (HeyGen catalog) | SFX/music/image catalog via the HeyGen CLI | HeyGen terms: free plan is non-commercial | **Skip the catalog.** Its 19 bundled Pixabay SFX are usable. |

## 3. What changes in the system

1. **Theme × aspect as first-class.** Tokens v2 has `theme: dark | light` (independently art-directed palettes, not inverted) and `aspect: portrait 1080×1920 | landscape 1920×1080`. Scenes get a layout function per aspect: focal points, type scale, framing and transition direction are recomposed, never cropped. One project renders all 4 variants.
2. **Art-direction layer.** New `STUDIO_DIRECTION.md` sits above the reference DNA. Where they conflict, it wins: no on-frame citations (sources go to the post caption and `credits.md`), a vetted shortlist of distinctive OFL sans families chosen per piece (not a fixed default), and per-scene colour rationale instead of a fixed accent.
3. **Motion library v2.** Springs, the curve catalogue, distance-based durations, uneven staggers, anticipation/follow-through/arc helpers, seeded wiggle so holds stay alive, text effects (track-in, type-on, wipe, character sweep, scramble) and a speed ramp. The 1-frame caption blur stays (it's the reference signature); generic blur-ins on stage objects are retired.
4. **Light, gradient, shadow system.** A key-light radial and ambient gradient derived from the scene palette, slow seeded noise-driven gradient motion (no visible loop, dithered against banding), film grain, two-layer shadows (soft ambient + tight contact) consistent with the light direction. No orange-by-default glow.
5. **Realistic objects.** `@remotion/three` (React Three Fiber) with PBR materials and CC0 HDRI lighting (Poly Haven) for devices and hero objects. The phone gets a real glass and metal model with a live React-rendered screen. glTF assets only from CC0/CC-BY sources, logged. Render-speed test on your RTX 3050 first; 2.5D fallback if too slow.
6. **Sound design.** The composition exports `cues.json` (every hit, whoosh and UI event frame) → Earshot generates or picks sounds → FFmpeg mixes VO + SFX + licensed music bed with ducking → loudness-normalised master. Every asset goes in `assets/ledger.jsonl` with its licence.
7. **QC v2.** Mechanical checks (spec, loudness, dead holds, contrast per theme, safe zones per aspect) plus a separate critic agent scoring each scene against the brief's §14 questions on contact sheets, frame strips and stills. Weak scenes get fixed and re-rendered before delivery.
8. **Skill.** `motion-design-studio` SKILL.md runs the 12-step workflow with approval gates (script, storyboard), the tool map above, and checklists. Portable setup docs follow in the GitHub phase.

## 4. Build order

| Phase | Work | Proof it's done |
|---|---|---|
| A. Foundations | Tokens v2 (theme × aspect), layout system, motion lib port, text effects, light/shadow/gradient/grain, font shortlist | A test card scene rendered in all 4 variants |
| B. Objects | `@remotion/three` setup, HDRI, PBR phone, contact shadows, render-speed test | A 5 s 3D phone shot in both aspects |
| C. Audio | Earshot install, cue export, mix/duck/loudness script, Openverse fetcher + ledger, yt-dlp | A mixed test clip at −14 LUFS / −1 dBTP with a ledger |
| D. Example | Rebuild the cold-battery story at v2 quality: storyboard → 4 renders → QC → fix loop | 4 MP4s + QC report + critic scores |
| E. Skill and portability | SKILL.md, workflows, checklists, setup docs, then the GitHub repo | Fresh-folder install renders the example |

## 5. Needs your OK

- **Installs and downloads:** Earshot (plugin + pip, optional 2.2 GB models), yt-dlp, `@remotion/three` + three.js, OFL fonts, CC0 HDRIs and models from Poly Haven.
- **Voice:** the example needs a real ElevenLabs take of the approved script (you generate it), or it stays on the placeholder.
- **Openverse token:** registering needs an email. Anonymous mode works for now.
- **Example topic:** rebuilding the cold-battery pilot gives a direct before/after. A SaaS-style product piece is also possible, but needs a product to feature.
