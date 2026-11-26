# Component library brief (Training 02)

Build **reusable, original, production-quality** Remotion components for the universal studio. Two builders work in parallel on separate areas; each owns only its own folders and files.

## Read first
- `engine/README.md`: layout, render notes (PNG frames, `--gl=angle` only for 3D)
- `engine/src/style/theme.ts`: **the only source of colour, type and layout.** Every component reads `useStage()` (`theme`, `aspect`, `type`, `isPortrait`). Meanings: `theme.meaning.energy|danger|ok|cold|brand`. Surfaces: `theme.surface`, `theme.hairline`. Text: `theme.text|textMuted|textFaint`. Fonts: `type.display|text|mono`. Safe area: `aspect.safe`.
- `engine/src/lib/motion.ts`: curves (`C.land`, `C.heavy`, `C.reveal`, `C.whip`, `C.leave`, `C.drift`), `progress`, `tween`, `dur(px)`, `react(i)` uneven stagger, `spring`/`springTo`, `withBounce`, `anticipate`, `arc`, `drag`, `wiggle`, `noise1`, `rand`.
- `engine/src/components/v2/TextFx.tsx` and `Environment.tsx`: existing text treatments, light, grain and shadows. **Reuse; don't duplicate.**
- `docs/STUDIO_DIRECTION.md`: studio rules (no on-frame citations, colour per meaning, no generic blur/fade-ins, premium restraint).
- When they exist, `knowledge-base/universal/patterns/*.json` hold canonical patterns with `recipe` fields. Use them for ideas, but build original implementations.

## Hard rules
1. **Frame-pure**: all motion from `useCurrentFrame()`. No CSS transitions or animations, no `Math.random()` (use `rand(seed)`), no `Date`.
2. **No hardcoded colours or fonts** outside the theme. Data series colours come from the `theme.meaning` values. A neutral series uses `theme.textMuted`.
3. Every component takes **timing as props** (`at` = start frame, plus durations or curves where useful), so a project's `beats.ts` can drive it from word timings.
4. It works in **all 4 variants** (portrait/landscape × dark/light). Size from `aspect` (e.g. `aspect.unit`, `aspect.safe`), not fixed pixels for one aspect.
5. Restraint: one clear move per element, ease-out arrivals, purposeful overshoot only where it means something, no lens flares or bevels.
6. Typed props with a doc comment on every export. Keep files focused (one area per file).
7. TypeScript must pass: `cd engine && npx tsc --noEmit`.

## Gallery
- Each builder owns one gallery file (`engine/src/gallery/GalleryA.tsx` or `GalleryB.tsx`, already registered in `Root.tsx`). Replace the placeholder so it registers compositions `gallery-<a|b>-<demo>-<aspect>-<theme>` for the 4 variants. A demo is 3–6 s at 30 fps showing one component, with a small label of the component name in `theme.textFaint`, mono, in a safe-area corner. That label is allowed because this is a gallery, not a deliverable.
- Verify with stills, **gently on CPU**: `npx remotion still <id> <scratch>/x.png --frame=N --scale=0.5 --concurrency=1`. At least one still per demo, and check both themes and both aspects for a few demos. Look at the stills (Read the png) and fix anything ugly, clipped or off-safe-area.
- Don't render full videos. Don't touch `Root.tsx`, other projects, or the other builder's files.

## Deliverable
- Components in your folders, plus an `index.ts` barrel per folder.
- Write `engine/src/components/library/README-<A|B>.md` (your own file; they get merged later): component → what it's for → key props → which universal pattern families it serves → gallery composition id.
- Reply in **under 150 words**: components built, gallery ids, tsc result, stills checked, known limits.
