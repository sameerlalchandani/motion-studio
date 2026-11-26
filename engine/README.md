# Motion engine (Remotion 4.0.545)

Renders explainer and product videos from code in **four variants per project**: portrait 1080×1920 and landscape 1920×1080, each in dark and light. Studio rules: `../docs/STUDIO_DIRECTION.md`. Full workflow: `../skills/motion-design-studio/SKILL.md`.

## Layout
```
src/
  style/theme.ts        v2 contract: THEMES (dark/light, art-directed separately), ASPECTS (portrait/landscape:
                        safe areas, caption, stage), FONT_FAMILIES (vetted OFL shortlist incl. Instrument Serif +
                        italic and Barlow Condensed), StageProvider/useStage, per()
  style/tokens.ts       v1 reference tokens read from ../knowledge-base/style.json
  style/fonts.ts        loads every bundled font (public/fonts); style/useFontsGate.ts holds renders until loaded
  lib/motion.ts         frame-pure motion maths (ported from motion-kit, MIT): bezier curve library (C.land, C.heavy,
                        C.whip, C.reveal, C.leave, C.drift + easings/M3/Carbon), dur(px, weight), react(i) uneven offsets,
                        spring/springTo, withBounce, anticipate, arc, drag, wiggle/noise1, ramp, rand
  lib/anim.ts           v1 easing helpers (still used by Caption)
  lib/timeline.ts       words.json → t.at("word", occurrence); caption PhraseSpec
  lib/cues.ts           sound-cue contract (Cue, CueKind, CueSheet)
  components/
    Caption.tsx         house caption (+ StageCaption: theme/aspect-aware)
    v2/Environment.tsx  key light, depth gradient, meaning-colour tint pools, grain, vignette; shadow(); ContactShadow
    v2/TextFx.tsx       Cut, MaskRise, TrackIn, TypeOn, Sweep, Scramble, Wipe
    Camera.tsx          Camera keyframes, Scene (4 f blur dissolve)
    Motion.tsx, Text.tsx, Ground.tsx   v1 primitives (FlyIn, Counter, Label, Stamp…)
    library/            Training 02 reusable components (type, ui, transitions, data, diagram, geo, space). See library/README.md
  gallery/              GalleryA/B: read-only showcase compositions gallery-<a|b>-<demo>-<aspect>-<theme>
  validation/           V1–V8: representative tests for the 8 validation briefs (docs/validation/)
  three/
    Studio.tsx          transparent R3F canvas: per-theme CC0 HDRI, key/rim, floor light, contact + ambient shadows
    Phone3D.tsx         procedural flagship-style phone (metal frame, glass, camera bump), canvas screen via ScreenDraw, frost
    Lab.tsx             3D lab compositions
  projects/<slug>/      beats.ts (frames from words) → Video.tsx (VariantProps) → cues.ts → index.tsx (4 compositions)
  Root.tsx              registers every project
scripts/export-cues.ts  npx tsx scripts/export-cues.ts <slug> → ../projects/<slug>/cues.json
public/                 fonts/, hdri/ (CC0, Poly Haven), projects/<slug>/ (staged voiceover)
licenses/               third-party licence texts (motion-kit MIT)
```

## Make a video
Follow `../skills/motion-design-studio/SKILL.md`. Mechanics:
1. `python -P ../scripts/align_voiceover.py ../projects/<slug>` (approved script + ElevenLabs take → words.json)
2. Build `src/projects/<slug>/` on the battery-cold-v2 template and register it in `Root.tsx`.
3. Check stills in all 4 variants: `npx remotion still <slug>-portrait-dark out.png --frame=N --scale=0.4 --gl=angle`
4. Cues: `npx tsx scripts/export-cues.ts <slug>`
5. Render, mix and QC: copy `../projects/battery-cold-v2/render_all.sh`. It renders `--muted --gl=angle`, then `../scripts/audio/mix.py` (−14 LUFS / −1 dBTP), then `../scripts/qc_render.py`.

Notes
- PNG frame capture is set in `remotion.config.ts`. JPEG gives full-range yuvj420p, which fails delivery.
- 3D needs `--gl=angle`. ~3–4 min per 21 s variant on an RTX 3050 laptop.
- Typecheck with `npx tsc --noEmit` before rendering.
- Remotion licence: free for individuals and teams of up to 3.
