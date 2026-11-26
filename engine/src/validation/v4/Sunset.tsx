/**
 * Validation 04, scenes 7–8: "At sunset, the light crosses much more air. The blue is scattered out along the
 * way. Reds and oranges make it through."
 *
 * One persistent cross-section world (carried from scene 6): curved Earth, atmosphere shell, molecules as dots,
 * the sun, and the sun→you light path drawn as a bundle of five waves whose spacing is the wavelength.
 *  S7  the sun arcs from noon to the horizon; the sun→you ray swings with it and its in-air stretch lengthens
 *      (a ghost bracket keeps the noon length for comparison); the camera leans with the sun.
 *  S8  signature move, part 2: a sweep runs the in-air path and each strand fades by its own 1/λ⁴ rate,
 *      flashing out as scatter rays at molecules; yellow and red reach "you"; the low sky recasts warm;
 *      the camera trails the sweep, then pushes gently toward "you".
 * Frame-pure; every colour comes from the theme (meaning colours carry the spectrum, see world.ts).
 */
import React, { useId, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Theme } from "../../style/theme";
import { C, LIB, clamp01, mix, noise1, progress, rand } from "../../lib/motion";
import { Environment } from "../../components/v2/Environment";
import { MaskRise } from "../../components/v2/TextFx";
import { KineticHeadline } from "../../components/library/type";
import { CameraRig, type RigKey } from "../../components/library/space";
import { labelPx } from "../../components/library/data";
import { F } from "./beats";
import {
  STRANDS, WORLDS, makeMolecules, pickStrand, shellTop, strandColor, sunOnArc, transmission,
  type Burst, type P, type World,
} from "./world";

// ---------------------------------------------------------------- small pure helpers
const hexRgb = (h: string) => {
  if (!/^#[0-9a-fA-F]{6}$/.test(h)) throw new Error(`v4: expected #rrggbb token, got ${h}`);
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
};
/** Blend two token colours (derived values only; never a new hue). */
const mixHex = (a: string, b: string, p: number) => {
  const A = hexRgb(a), B = hexRgb(b);
  return `#${A.map((v, i) => Math.round(mix(v, B[i], clamp01(p))).toString(16).padStart(2, "0")).join("")}`;
};
const sub = (a: P, b: P): P => ({ x: a.x - b.x, y: a.y - b.y });
const len = (v: P) => Math.hypot(v.x, v.y);
const lerpP = (a: P, b: P, p: number): P => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) });

/** Where the ray from the observer toward `toward` crosses the top of the atmosphere. */
const entryPoint = (w: World, toward: P): P => {
  const d0 = sub(toward, w.O), L = len(d0);
  const d = { x: d0.x / L, y: d0.y / L };
  const oc = sub(w.O, w.C);
  const b = oc.x * d.x + oc.y * d.y;
  const c = oc.x * oc.x + oc.y * oc.y - (w.R + w.h) ** 2;
  const t = -b + Math.sqrt(Math.max(0, b * b - c));
  return { x: w.O.x + d.x * t, y: w.O.y + d.y * t };
};

// ---------------------------------------------------------------- timing (state curves, pure)
const SUN_DUR = 46; // heavy object, long arc
const sunP = (f: number) => progress(f, F.sunset + 2, SUN_DUR, C.heavy);
const SWEEP_AT = F.blue + 6;
const SWEEP_DUR = 72;
const frontAt = (f: number) => progress(f, SWEEP_AT, SWEEP_DUR, LIB["inOut.sine"]);
const BRACKETS_OUT = F.s8 + 8;

// ---------------------------------------------------------------- the light bundle
/**
 * Points of one strand: a sine along local x with the given drawn wavelength, travelling toward +x. The lanes
 * converge over the last stretch so every strand ends in the observer's eye (and none dips into the ground).
 */
const strandD = (length: number, lambda: number, laneY: number, amp: number, phase: number) => {
  const k = (2 * Math.PI) / lambda;
  const conv = Math.min(160, length * 0.3);
  const taper = (x: number) => {
    const q = clamp01((length - x) / conv);
    return q * q * (3 - 2 * q);
  };
  const y = (x: number) => (laneY * taper(x) + amp * Math.sin(k * (x - phase)) * (0.35 + 0.65 * taper(x))).toFixed(2);
  let d = `M0 ${y(0)}`;
  for (let x = 3; x < length; x += 3) d += ` L${x.toFixed(1)} ${y(x)}`;
  return `${d} L${length.toFixed(1)} ${y(length)}`;
};

type BeamProps = {
  from: P; to: P; w: World; theme: Theme; frame: number;
  /** local distance from `from` where the path enters the air, and the sweep front (0..1 of the in-air part) */
  airStart?: number; front?: number; opacity?: number;
};
const Beam: React.FC<BeamProps> = ({ from, to, w, theme, frame, airStart = 0, front = 0, opacity = 1 }) => {
  const id = useId().replace(/:/g, "");
  const v = sub(to, from), L = len(v);
  const ang = (Math.atan2(v.y, v.x) * 180) / Math.PI;
  const phase = frame * 2.4; // all colours travel at the same speed
  const STOPS = 28;
  return (
    <g transform={`translate(${from.x} ${from.y}) rotate(${ang})`} opacity={opacity}>
      <defs>
        {STRANDS.map((st, i) => (
          <linearGradient key={i} id={`${id}s${i}`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={L} y2={0}>
            <stop offset={0} stopColor={strandColor(theme, st.meaning)} stopOpacity={1} />
            {Array.from({ length: STOPS + 1 }, (_, j) => {
              const s = j / STOPS;
              const x = airStart + (L - airStart) * s;
              // ahead of the sweep the strand still shows full strength (a soft 5 % edge, no hard seam)
              const op = mix(transmission(st.nm, s), 1, clamp01((s - front) / 0.05));
              return <stop key={j} offset={clamp01(x / L)} stopColor={strandColor(theme, st.meaning)} stopOpacity={op} />;
            })}
          </linearGradient>
        ))}
      </defs>
      {STRANDS.map((st, i) => (
        <path key={i} d={strandD(L, st.nm * w.pxPerNm, (i - 2) * w.lane, w.amp, phase)} fill="none"
          stroke={`url(#${id}s${i})`} strokeWidth={w.stroke} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- scatter bursts (first principles)
/** A molecule re-radiates: a flash plus short rays in all directions, forward/back ~2× sideways (1 + cos²θ). */
const BurstG: React.FC<{ b: Burst; f: number; theme: Theme; u: number; k?: number }> = ({ b, f, theme, u, k = 1 }) => {
  const t = f - b.fire;
  if (t < 0 || t > 28) return null;
  const grow = progress(f, b.fire, 14, C.reveal);
  const fade = 1 - progress(f, b.fire + 6, 20, LIB["out.quad"]);
  const col = strandColor(theme, STRANDS[b.strand].meaning);
  const base = rand(b.seed * 13 + 1) * Math.PI;
  return (
    <g opacity={fade * b.amp * k}>
      <circle cx={b.x} cy={b.y} r={4.6 * u} fill={col} />
      {Array.from({ length: 6 }, (_, j) => {
        const th = base + (j * Math.PI) / 3 + (rand(b.seed * 7 + j) - 0.5) * 0.4;
        const rel = th - b.beamAngle;
        const L = (20 + 16 * Math.cos(rel) ** 2) * u * grow;
        const r0 = 7 * u;
        return (
          <line key={j} x1={b.x + Math.cos(th) * r0} y1={b.y + Math.sin(th) * r0} x2={b.x + Math.cos(th) * (r0 + L)} y2={b.y + Math.sin(th) * (r0 + L)}
            stroke={col} strokeWidth={2.2 * u} strokeLinecap="round" />
        );
      })}
    </g>
  );
};

/** Scatter events along the in-air sunset path: fired as the sweep passes, then a calmer steady state. */
const sunsetBursts = (w: World, E: P): Burst[] => {
  const N = 24;
  const fireFor = (s: number) => {
    for (let f = SWEEP_AT; f <= SWEEP_AT + SWEEP_DUR; f++) if (frontAt(f) >= s) return f;
    return SWEEP_AT + SWEEP_DUR;
  };
  const out: Burst[] = [];
  for (let k = 0; k < N; k++) {
    const s = (k + 0.15 + 0.7 * rand(k * 7 + 3)) / N;
    const pos = lerpP(E, w.O, s);
    // molecules sit in the air, never in the ground: mostly above the bundle, a few inside it
    const off = mix(-(2 * w.lane + 34), 2 * w.lane, rand(k * 5 + 11));
    const fire = fireFor(s) + 1;
    const period = 38 + Math.round(30 * rand(k * 17 + 1));
    for (let n = 0; n < 9; n++) {
      out.push({ x: pos.x, y: pos.y + off, fire: fire + n * period, strand: pickStrand(s, rand(k * 31 + n * 7 + 2)), amp: n === 0 ? 1 : 0.5, seed: k * 10 + n, beamAngle: Math.PI });
    }
  }
  return out;
};

/** Carried from scene 6: noon sky, blue scattering all around the short noon path; dies away as the sun leaves. */
const noonBursts = (w: World): Burst[] => {
  const top = shellTop(w);
  const out: Burst[] = [];
  for (let k = 0; k < 16; k++) {
    const s = rand(k * 3 + 7);
    const side = k % 2 === 0 ? -1 : 1;
    const pos = lerpP(top, w.O, 0.08 + 0.84 * s);
    const off = side * (24 + 150 * rand(k * 9 + 4));
    for (let n = 0; n < 3; n++) out.push({ x: pos.x + off, y: pos.y, fire: -26 + k * 3 + n * 30, strand: pickStrand(0, rand(k * 19 + n * 5 + 1)), amp: 0.85, seed: 500 + k * 10 + n, beamAngle: Math.PI / 2 });
  }
  return out;
};

// ---------------------------------------------------------------- bracket (measures a path through the air)
const Bracket: React.FC<{ a: P; b: P; offset: number; draw: number; color: string; width: number; opacity?: number }> = ({ a, b, offset, draw, color, width, opacity = 1 }) => {
  const v = sub(b, a), L = len(v);
  if (L < 1 || draw <= 0) return null;
  const d = { x: v.x / L, y: v.y / L };
  const n = { x: -d.y, y: d.x }; // left of a→b
  const A = { x: a.x + n.x * offset, y: a.y + n.y * offset };
  const B = { x: b.x + n.x * offset, y: b.y + n.y * offset };
  const tick = 9;
  const Bd = lerpP(A, B, draw);
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} fill="none">
      <line x1={A.x - n.x * tick} y1={A.y - n.y * tick} x2={A.x + n.x * tick} y2={A.y + n.y * tick} />
      <line x1={A.x} y1={A.y} x2={Bd.x} y2={Bd.y} />
      {draw >= 1 ? <line x1={B.x - n.x * tick} y1={B.y - n.y * tick} x2={B.x + n.x * tick} y2={B.y + n.y * tick} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the scene
export const SunsetScene: React.FC = () => {
  const f = useCurrentFrame();
  const { width: W, height: H, fps } = useVideoConfig();
  const { theme, aspect, type, isPortrait } = useStage();
  const w = WORLDS[aspect.name];
  const u = isPortrait ? 1 : 0.9;
  const gid = useId().replace(/:/g, "");

  const molecules = useMemo(() => makeMolecules(w, W, H), [w, W, H]);
  const E = entryPoint(w, w.sunSet); // final (sunset) entry into the air
  const bursts = useMemo(() => [...noonBursts(w), ...sunsetBursts(w, entryPoint(w, w.sunSet))], [w]);

  // sun and its ray to you
  const sp = sunP(f);
  const sun = sunOnArc(w, sp);
  const toSun = sub(sun, w.O), dSun = len(toSun);
  const rayFrom = { x: w.O.x + (toSun.x / dSun) * (dSun - w.sunR - 6), y: w.O.y + (toSun.y / dSun) * (dSun - w.sunR - 6) };
  const entryNow = entryPoint(w, sun);
  const airStart = len(sub(entryNow, rayFrom));
  const front = frontAt(f);

  // colour states
  const hot = strandColor(theme, "danger"), warm = strandColor(theme, "energy"), cold = theme.meaning.cold;
  const sunCore0 = theme.name === "dark" ? theme.text : theme.surface;
  const sunCol = mixHex(mixHex(sunCore0, warm, progress(f, F.sunset + 8, 60, C.drift)), hot, 0.45 * progress(f, F.reds, 40, C.drift));
  const warmSky = 0.35 * front + 0.65 * progress(f, F.reds, 50, LIB["inOut.sine"]);
  const coldSky = 1 - 0.35 * warmSky;
  const youWarm = progress(f, F.reds + 2, 18, LIB["inOut.sine"]);
  const youCol = mixHex(theme.text, warm, youWarm);
  const earthFill = theme.name === "dark" ? theme.surfaceRaised : theme.groundDeep;
  const shellA = theme.name === "dark" ? 0.2 : 0.16;

  // brackets: draw the noon length, leave a ghost, then measure the live path as the sun sets
  const top = shellTop(w);
  const bracketsOut = progress(f, BRACKETS_OUT, 12, C.leave);
  const noonDraw = progress(f, 0, 12, C.land);
  const liveOn = f >= F.sunset + 2;
  const ghostOpacity = mix(0.55, 0.35, progress(f, F.sunset + 2, 10, C.linear));
  const bracketColor = theme.textMuted;
  const lbl = labelPx(aspect);
  const t = f / fps;

  // camera: lean with the sun, trail the sweep toward you, then a gentle push to you
  const keys: RigKey[] = [
    { at: F.sunset, dur: 52, x: w.cam.lean.x, z: w.cam.lean.z, ease: C.heavy },
    { at: SWEEP_AT, dur: SWEEP_DUR, x: w.cam.push.x * 0.5, ease: C.drift },
    { at: F.reds, dur: 84, x: w.cam.push.x, y: w.cam.push.y, z: w.cam.push.z, ease: C.heavy },
  ];

  const sunsetMid = lerpP(E, w.O, 0.5);
  const R2 = w.R + w.h;

  return (
    <AbsoluteFill>
      <Environment tints={[{ color: cold, strength: 0.55 * coldSky }, { color: theme.meaning.energy, strength: 0.5 * warmSky }, { color: theme.meaning.danger, strength: 0.22 * warmSky }]} keyX={0.3} keyY={-0.1} seed={4} />
      <CameraRig keys={keys} breath={2.5} seed={7}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <radialGradient id={`${gid}air`} gradientUnits="userSpaceOnUse" cx={w.C.x} cy={w.C.y} r={R2}>
              <stop offset={w.R / R2} stopColor={cold} stopOpacity={shellA * coldSky} />
              <stop offset={(w.R + w.h * 0.55) / R2} stopColor={cold} stopOpacity={shellA * 0.55 * coldSky} />
              <stop offset={1} stopColor={cold} stopOpacity={0} />
            </radialGradient>
            {/* low sky warmth hugs the horizon path: an ellipse along it, not a blob */}
            <radialGradient id={`${gid}warm`} gradientUnits="userSpaceOnUse" cx={sunsetMid.x} cy={sunsetMid.y} r={(E.x - w.O.x) * 0.75}
              gradientTransform={`translate(${sunsetMid.x} ${sunsetMid.y}) scale(1 0.42) translate(${-sunsetMid.x} ${-sunsetMid.y})`}>
              <stop offset={0} stopColor={hot} stopOpacity={(theme.name === "dark" ? 0.32 : 0.24) * warmSky} />
              <stop offset={0.55} stopColor={warm} stopOpacity={0.16 * warmSky} />
              <stop offset={1} stopColor={warm} stopOpacity={0} />
            </radialGradient>
            <radialGradient id={`${gid}sun`}>
              <stop offset={0} stopColor={sunCol} stopOpacity={0.55} />
              <stop offset={1} stopColor={sunCol} stopOpacity={0} />
            </radialGradient>
            <radialGradient id={`${gid}you`}>
              <stop offset={0} stopColor={warm} stopOpacity={0.5 * youWarm} />
              <stop offset={1} stopColor={warm} stopOpacity={0} />
            </radialGradient>
            <clipPath id={`${gid}shell`}>
              <circle cx={w.C.x} cy={w.C.y} r={R2} />
            </clipPath>
          </defs>

          {/* atmosphere: density (and tint) thins with height */}
          <circle cx={w.C.x} cy={w.C.y} r={R2} fill={`url(#${gid}air)`} />
          <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${gid}warm)`} clipPath={`url(#${gid}shell)`} />

          {/* molecules: dots with a slow seeded drift */}
          {molecules.map((m) => (
            <circle key={m.seed} cx={m.x + 2.5 * noise1(t * 0.5, m.seed)} cy={m.y + 2.5 * noise1(t * 0.45, m.seed + 50)} r={m.r * u} fill={theme.textMuted} opacity={m.o} />
          ))}


          {/* scatter happens in the air: bursts sit under the ground and the beam */}
          {bursts.map((b, i) => (
            <BurstG key={i} b={b} f={f} theme={theme} u={u} k={b.seed >= 500 ? 1 - sp : 1} />
          ))}
          {/* Earth */}
          <circle cx={w.C.x} cy={w.C.y} r={w.R} fill={earthFill} stroke={theme.hairline} strokeWidth={2} />

          {/* noon ghost path + brackets */}
          <line x1={top.x} y1={top.y} x2={w.O.x} y2={w.O.y} stroke={theme.textMuted} strokeWidth={2} strokeDasharray="2 9" strokeLinecap="round" opacity={liveOn ? ghostOpacity : 0} />
          <Bracket a={top} b={w.O} offset={-w.noonBracketDx} draw={noonDraw} color={bracketColor} width={2} opacity={(liveOn ? ghostOpacity / 0.55 : 1) * (1 - bracketsOut)} />
          {liveOn ? <Bracket a={entryNow} b={w.O} offset={-w.setBracketDy} draw={1} color={theme.text} width={2.4} opacity={0.85 * (1 - bracketsOut)} /> : null}

          {/* the sun→you light bundle */}
          <Beam from={rayFrom} to={w.O} w={w} theme={theme} frame={f} airStart={airStart} front={front} />

          {/* sweep front: a thin glint across the bundle while it travels */}
          {front > 0 && front < 1 ? (() => {
            const p = lerpP(E, w.O, front);
            const half = 3 * w.lane + 8;
            return <line x1={p.x} y1={p.y - half} x2={p.x} y2={p.y + half} stroke={theme.text} strokeWidth={2} strokeLinecap="round" opacity={0.7 * Math.sin(Math.PI * front)} />;
          })() : null}


          {/* you */}
          <circle cx={w.O.x} cy={w.O.y} r={64 * u} fill={`url(#${gid}you)`} />
          {(() => {
            const rp = progress(f, F.reds + 2, 26, LIB["out.expo"]);
            return rp > 0 && rp < 1 ? <circle cx={w.O.x} cy={w.O.y} r={mix(16, 72, rp) * u} fill="none" stroke={warm} strokeWidth={2} opacity={0.7 * (1 - rp)} /> : null;
          })()}
          <circle cx={w.O.x} cy={w.O.y} r={15 * u} fill={earthFill} stroke={youCol} strokeWidth={2.5} />
          <circle cx={w.O.x} cy={w.O.y} r={6 * u} fill={youCol} />

          {/* the sun's path so far: a faint trace of the arc it has travelled (stays as context, dimmer, after S7) */}
          {sp > 0.01 ? (
            <path d={Array.from({ length: 41 }, (_, j) => sunOnArc(w, (j / 40) * sp)).map((q, j) => `${j ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ")}
              fill="none" stroke={theme.textFaint} strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" opacity={0.8 - 0.4 * bracketsOut} />
          ) : null}
          {/* the sun (outside the atmosphere) */}
          <circle cx={sun.x} cy={sun.y} r={w.sunR * 3} fill={`url(#${gid}sun)`} />
          <circle cx={sun.x} cy={sun.y} r={w.sunR} fill={sunCol} stroke={theme.name === "light" ? theme.hairline : "none"} strokeWidth={2} />
        </svg>

        {/* world labels (hard cut / mask rise on their word) */}
        <div style={{ position: "absolute", left: w.O.x - 200, width: 400, top: w.O.y + 30 * u, display: "flex", justifyContent: "center", fontFamily: type.text, fontWeight: 600, fontSize: lbl, color: theme.text }}>you</div>
        {bracketsOut < 1 ? (
          <div style={{ position: "absolute", left: w.O.x + w.noonBracketDx - 150, width: 300, top: top.y - 20 * u - lbl, display: "flex", justifyContent: "center", opacity: 1 - bracketsOut }}>
            <MaskRise at={4} text="noon" durFrames={12} style={{ fontFamily: type.mono, fontWeight: 500, fontSize: lbl, color: theme.textMuted }} />
          </div>
        ) : null}
        {bracketsOut < 1 ? (
          <div style={{ position: "absolute", left: sunsetMid.x - 200, width: 400, top: sunsetMid.y + w.setBracketDy - 24 * u - lbl, display: "flex", justifyContent: "center", opacity: 1 - bracketsOut }}>
            <MaskRise at={F.more} text="sunset" durFrames={12} style={{ fontFamily: type.mono, fontWeight: 500, fontSize: lbl, color: theme.text }} />
          </div>
        ) : null}
      </CameraRig>

      {/* screen-space headline: the muted-viewing line, replaced in place */}
      <div style={{ position: "absolute", left: w.headline.x, top: w.headline.y, width: w.headline.w }}>
        {f < F.s8 + 16 ? (
          <KineticHeadline at={4} outAt={F.s8 - 6} text={isPortrait ? "At sunset, light\ncrosses much more air" : "At sunset, light crosses\nmuch more air"}
            emphasis={["more", "air"]} fontSize={w.headline.size} weight={600} emphasisWeight={800} maxWidth={w.headline.w} />
        ) : null}
      </div>
      <div style={{ position: "absolute", left: w.headline.x, top: w.headline.y, width: w.headline.w, display: "flex", flexDirection: "column", gap: w.headline.size * 0.08 }}>
        <KineticHeadline at={F.blue - 4} text="Blue scatters out." emphasis={["Blue"]} emphasisMeaning="cold" fontSize={w.headline.size} weight={600} emphasisWeight={800} maxWidth={w.headline.w} />
        <KineticHeadline at={F.reds - 2} text={isPortrait ? "Reds and oranges\nmake it through." : "Reds and oranges make it through."} emphasis={["Reds", "oranges"]} emphasisMeaning="danger"
          fontSize={w.headline.size} weight={600} emphasisWeight={800} maxWidth={w.headline.w} />
      </div>
    </AbsoluteFill>
  );
};
