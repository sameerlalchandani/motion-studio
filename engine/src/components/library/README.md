# Component library (Training 02)

Reusable, frame-pure, token-only Remotion components for every genre. 36 components in 7 areas, each with a gallery demo in all 4 variants (portrait/landscape × dark/light).

| Area | Import | Components | Docs |
|---|---|---|---|
| type | `components/library/type` | KineticHeadline, LowerThird, Callout, StatBlock, QuoteCard, TitleCard | `README-A.md` |
| ui | `components/library/ui` | AppWindow, PhoneFrame2D, UICard, SearchBar, Cursor, ToastStack, ChatBubbles | `README-A.md` |
| transitions | `components/library/transitions` | MaskWipe, IrisTransition, PushTransition, ShapeExpandTransition, WhipBlur, ElementCarry (+ `carryRect`) | `README-A.md` |
| data | `components/library/data` | BarChart, LineChart (tip-follow camera), DonutChart, Counter, ProgressRing, ComparisonSplit, KPIRow | `README-B.md` |
| diagram | `components/library/diagram` | FlowDiagram, NetworkGraph, StepList, CycleDiagram | `README-B.md` |
| geo | `components/library/geo` | Timeline, RouteMap | `README-B.md` |
| space | `components/library/space` | CameraRig, ParallaxLayers, Particles, BeatPulse | `README-B.md` |

Existing building blocks stay where they were: `components/v2` (Environment, TextFx, StageCaption), `three/` (Studio, Phone3D), and `lib/motion.ts` (curves, springs, stagger).

## Gallery (visual previews)
- Live: `cd engine; npx remotion studio`, then open `gallery-a-*` / `gallery-b-*`. Ids are `gallery-<a|b>-<demo>-<portrait|landscape>-<dark|light>`.
- Overview sheets: `docs/gallery/library_A_type_ui_transitions.jpg`, `docs/gallery/library_B_data_diagram_geo_space.jpg`.
- One still: `npx remotion still gallery-b-bar-chart-landscape-dark out.png --frame=60 --scale=0.5`.
- The gallery is a read-only showcase. Never put project work or experiments in it.

## Adding a component or a pattern
1. Find the pattern in `knowledge-base/universal/PATTERN_INDEX.json` and read its `recipe` (in `patterns/<FAMILY>.json`). Build an **original** implementation of the principle.
2. Put it in the right area folder, export it from that folder's `index.ts`, and follow `LIBRARY_BRIEF.md`: frame-pure, `useStage()` tokens only, timing as props (`at`, durations), works in all 4 variants.
3. Add a demo to `src/gallery/GalleryA.tsx` or `GalleryB.tsx` (3–6 s, 4 variants). Check stills in both themes and both aspects.
4. Add a row to the area's README with the pattern IDs it serves. Add the component name to the pattern's `recipe.component` if it now implements it.
5. `npx tsc --noEmit` must pass.

## Known limits
FlowDiagram doesn't route connectors around nodes. Timeline labels are one line. RouteMap uses an equirectangular projection (regional maps, not world maps). ChatBubbles needs fonts loaded (`useFontsGate`). StatBlock's roll mode is non-negative only. Toasts are a fixed height. There's no depth of field (use per-layer CSS blur in 2.5D) and no beat tracker (set BPM and downbeat by hand for BeatPulse).
