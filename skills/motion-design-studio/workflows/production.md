# Production (engine)

Template: `engine/src/projects/battery-cold-v2/`. Copy its shape:

1. **`beats.ts`**: `makeTimeline(words.json)` → `F = { beat: t.at("word", occurrence) ± frames }` plus `PHRASES` (caption phrases, boxed keyword, meaning colour). It's the single source of timing for picture *and* sound.
2. **State curves**: pure functions of frame (`percentAt(f)`, `frostAt(f)`…) built from `lib/motion.ts`: `tween`, `springTo` (transforms only), `anticipate`, `arc`, `wiggle`, `dur(px, weight)`, `react(i)`, curves `C.land` / `C.heavy` / `C.whip` / `C.reveal` / `C.leave` / `C.drift`.
3. **Scenes**: components reading `useStage()` (theme, aspect, type). Compose per aspect with `per(aspect, {portrait, landscape})`, never by scaling a portrait layout.
   - World: `components/v2/Environment` (key light, depth gradient, meaning-colour tint pools, grain, vignette). Shadows: `shadow(theme, elevation)` + `ContactShadow`.
   - Text: `components/v2/TextFx` (`Cut` by default; `MaskRise`, `TrackIn`, `TypeOn`, `Sweep`, `Scramble`, `Wipe` only where they carry meaning). Captions: `StageCaption`.
   - 3D: `three/Studio` (HDRI, key/rim, floor shadows, transparent) + `three/Phone3D` (a canvas-drawn screen via a `ScreenDraw` function, plus frost). Animate the camera through the `camera` prop. New 3D objects go in `src/three/` with the same frame-pure rules.
   - Transitions: `components/library/transitions` (MaskWipe, Iris, Push, ShapeExpand, WhipBlur, ElementCarry). `components/Camera.Scene` (4 f blur dissolve) is a Layer A look; use it only there. Camera moves inside the 3D studio for continuity.
   - **Library (Training 02):** `components/library/{type,ui,transitions,data,diagram,geo,space}`: kinetic headlines, lower thirds, callouts, stat blocks, app windows, cursors, charts, counters, flow and network diagrams, timelines, route maps, camera rig, parallax, particles, beat pulse. See `components/library/README-A.md` and `README-B.md`, and preview in the `gallery-*` compositions. Reach for these before writing a new component. If a scene needs something new and reusable, add it to the library (with a gallery demo), not to the project.
4. **`Video.tsx`**: `<StageProvider theme aspect type>` → a Stage component that waits on `useFontsGate()` → Environment → Scenes → StageCaption → `<Audio>` (VO for preview; renders are muted and mixed after).
5. **`index.tsx`**: 4 compositions `<slug>-<portrait|landscape>-<dark|light>`. Register them in `src/Root.tsx`.
6. **Check stills** of every beat in all 4 variants: `npx remotion still <id> out.png --frame=N --scale=0.4 --gl=angle`. Look at them. Fix overlaps, crops, unreadable text and dead space *before* a full render.

Gotchas
- 3D needs `--gl=angle` (RTX path). A 637-frame 3D variant takes several minutes; render variants sequentially.
- Canvas-drawn text (phone screens) needs fonts loaded first: always gate with `useFontsGate()`.
- PNG frame capture is set in `remotion.config.ts`. Don't switch to JPEG (it gives full-range yuvj420p).
- Typecheck with `npx tsc --noEmit` before every render.
