/**
 * The lighthouse world: sky + far sea (far layer), the lighthouse with its lamp, beams, flare and
 * glow (focal layer), wave crests with glitter paths (near layer), and a screen-space grain/vignette.
 * Colours come from palette.ts (theme tokens only); geometry from layout.ts; state from timeline/beam.
 */
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../style/theme";
import { clamp01, mix, noise1, rand } from "../../lib/motion";
import { Particles } from "../../components/library/space";
import type { Geo } from "./layout";
import { palette, rgba, mixC, type Pal } from "./palette";
import { beamsAt, flareAt, SOLID, type Beam } from "./beam";
import { calmAt, dawnAt, glowAt, lampAt } from "./timeline";

/** Paint for one beam: a conic wedge from the lamp × a radial falloff along its length. */
export const beamMasks = (g: Geo, b: Beam, solid: string) => {
  const from = b.angle - 1.6 * b.hw;
  const on = rgba(solid, 1), off = rgba(solid, 0);
  return {
    wedge: `conic-gradient(from ${from.toFixed(3)}deg at ${g.lamp.x.toFixed(1)}px ${g.lamp.y.toFixed(1)}px, ${off} 0deg, ${rgba(solid, 0.35)} ${(0.6 * b.hw).toFixed(3)}deg, ${on} ${(1.6 * b.hw).toFixed(3)}deg, ${rgba(solid, 0.35)} ${(2.6 * b.hw).toFixed(3)}deg, ${off} ${(3.2 * b.hw).toFixed(3)}deg, ${off} 360deg)`,
    reach: `radial-gradient(circle at ${g.lamp.x.toFixed(1)}px ${g.lamp.y.toFixed(1)}px, ${on} 0px, ${on} ${(b.len * SOLID).toFixed(1)}px, ${off} ${b.len.toFixed(1)}px)`,
  };
};

const masked = (img: string): React.CSSProperties => ({ maskImage: img, WebkitMaskImage: img, maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" });

/** Wrap children so they show only where beam `b` falls (used for the beam itself and for lit text). */
export const InBeam: React.FC<{ g: Geo; b: Beam; children: React.ReactNode; style?: React.CSSProperties }> = ({ g, b, children, style }) => {
  const { theme } = useStage();
  if (b.I <= 0.002 || b.len <= 1) return null;
  const m = beamMasks(g, b, theme.text);
  return (
    <AbsoluteFill style={{ ...masked(m.wedge), opacity: b.I, ...style }}>
      <AbsoluteFill style={masked(m.reach)}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ far layer: sky, far sea, stars, dawn
export const FarLayer: React.FC<{ g: Geo }> = ({ g }) => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const dawn = dawnAt(f);
  const p = palette(theme, dawn);
  const glow = glowAt(f);
  const padX = g.W * 0.3, padY = g.H * 0.3;
  const y = (v: number) => `${(padY + v).toFixed(1)}px`;
  const starFade = 1 - clamp01(dawn * 1.7);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -padX, top: -padY, width: g.W + 2 * padX, height: g.H + 2 * padY,
        background: `linear-gradient(to bottom, ${p.skyTop} 0px, ${p.skyTop} ${y(0)}, ${p.skyMid} ${y(g.horizonY * 0.55)}, ${p.skyHorizon} ${y(g.horizonY - 1)}, ${p.seaFar} ${y(g.horizonY)}, ${p.seaNear} ${y(g.H)}, ${p.seaNear} 100%)` }} />
      {/* horizon haze: the sea air holds a little light */}
      <AbsoluteFill style={{ background: `radial-gradient(${(g.W * 0.9).toFixed(0)}px ${(g.H * 0.07).toFixed(0)}px at 50% ${g.horizonY.toFixed(1)}px, ${rgba(p.haze, 0.55)}, ${rgba(p.haze, 0)})` }} />
      {theme.name === "dark" && starFade > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: g.W, height: g.horizonY * 0.9 }}>
          <Particles count={g.W > g.H ? 70 : 60} seed={7} speed={1.2} direction={0} wobble={0} soft={false} tone="neutral"
            size={[0.7 * g.u, 1.6 * g.u]} opacity={0.85 * starFade} width={g.W} height={g.horizonY * 0.9} fadeIn={1} />
        </div>
      ) : null}
      {/* the handoff: dawn brightens where the beam last pointed (sky side) */}
      {glow > 0 ? (
        <div style={{ position: "absolute", left: -padX, top: -padY, width: g.W + 2 * padX, height: padY + g.horizonY, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0,
            background: `radial-gradient(${(g.W * 0.6).toFixed(0)}px ${(g.H * 0.26).toFixed(0)}px at ${(padX + g.glow.x).toFixed(1)}px ${(padY + g.horizonY).toFixed(1)}px, ${rgba(p.dawnGlow, 0.62 * glow)}, ${rgba(p.dawnGlow, 0.18 * glow)} 45%, ${rgba(p.dawnGlow, 0)} 100%)` }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ focal layer: the lighthouse and its light
const Tower: React.FC<{ g: Geo; p: Pal; lamp: number }> = ({ g, p, lamp }) => {
  const sea = mixC(p.seaFar, p.seaNear, 0.3);
  const id = useId().replace(/:/g, "");
  const { theme } = useStage();
  const X = (v: number) => g.bx + v * g.Ht;
  const Y = (v: number) => g.waterY + v * g.Ht;
  const pts = (arr: [number, number][]) => arr.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(" ");
  const rock: [number, number][] = [[-0.4, 0.03], [-0.33, -0.02], [-0.24, -0.055], [-0.15, -0.08], [-0.06, -0.095], [0.05, -0.1], [0.14, -0.088], [0.24, -0.06], [0.33, -0.026], [0.42, 0.03], [0.42, 0.09], [-0.4, 0.09]];
  const glass = mixC(p.lampOff, p.beam, lamp);
  const posts = Array.from({ length: 7 }, (_, i) => -0.078 + i * 0.026);
  return (
    <svg width={g.W} height={g.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={`t${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={p.silhouette} />
          <stop offset="0.72" stopColor={p.silhouette} />
          <stop offset="1" stopColor={mixC(p.silhouette, p.rim, p.rimAlpha)} />
        </linearGradient>
        <linearGradient id={`r${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={p.silhouette} />
          <stop offset="0.5" stopColor={p.silhouette} />
          <stop offset="0.8" stopColor={mixC(p.silhouette, sea, 0.6)} stopOpacity={0.7} />
          <stop offset="1" stopColor={sea} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor={mixC(glass, theme.name === "dark" ? theme.text : theme.ground, 0.6 * lamp)} />
          <stop offset="1" stopColor={glass} />
        </radialGradient>
      </defs>
      <polygon points={pts(rock)} fill={`url(#r${id})`} />
      <polygon points={pts([[-0.085, -0.082], [0.085, -0.082], [0.058, -0.7], [-0.058, -0.7]])} fill={`url(#t${id})`} />
      {[-0.3, -0.48].map((wy) => (
        <rect key={wy} x={X(-0.007)} y={Y(wy)} width={0.014 * g.Ht} height={0.03 * g.Ht} rx={0.007 * g.Ht} fill={p.window} />
      ))}
      <rect x={X(-0.084)} y={Y(-0.716)} width={0.168 * g.Ht} height={0.016 * g.Ht} fill={p.silhouette} />
      <rect x={X(-0.05)} y={Y(-0.748)} width={0.1 * g.Ht} height={0.034 * g.Ht} fill={p.silhouette} />
      <rect x={X(-0.044)} y={Y(-0.832)} width={0.088 * g.Ht} height={0.086 * g.Ht} fill={`url(#g${id})`} />
      {[-0.016, 0.012].map((mx) => (
        <rect key={mx} x={X(mx)} y={Y(-0.832)} width={0.004 * g.Ht} height={0.086 * g.Ht} fill={p.silhouette} />
      ))}
      <rect x={X(-0.079)} y={Y(-0.752)} width={0.158 * g.Ht} height={0.005 * g.Ht} fill={p.silhouette} />
      {posts.map((px) => (
        <rect key={px} x={X(px)} y={Y(-0.75)} width={0.0035 * g.Ht} height={0.036 * g.Ht} fill={p.silhouette} />
      ))}
      <path d={`M ${X(-0.06)} ${Y(-0.83)} Q ${X(0)} ${Y(-0.925)} ${X(0.06)} ${Y(-0.83)} Z`} fill={p.silhouette} />
      <rect x={X(-0.002)} y={Y(-0.95)} width={0.004 * g.Ht} height={0.06 * g.Ht} fill={p.silhouette} />
      <circle cx={X(0)} cy={Y(-0.955)} r={0.008 * g.Ht} fill={p.silhouette} />
    </svg>
  );
};

export const FocalLayer: React.FC<{ g: Geo; children?: React.ReactNode }> = ({ g, children }) => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const p = palette(theme, dawnAt(f));
  const lamp = lampAt(f);
  const flare = flareAt(f);
  const beams = beamsAt(f, g);
  const L = g.lamp;
  const haloR = g.Ht * (g.W > g.H ? 0.16 : 0.24);
  return (
    <AbsoluteFill>
      <Tower g={g} p={p} lamp={lamp} />
      {/* the beams: lamp light in the sea air (dark: added light; light: paper through the wash) */}
      <AbsoluteFill style={{ mixBlendMode: p.beamBlend }}>
        {beams.map((b, i) => (
          <InBeam key={i} g={g} b={b}>
            <AbsoluteFill style={{ background: rgba(p.beam, p.beamCore) }} />
          </InBeam>
        ))}
        {beams.map((b, i) => (
          <InBeam key={`f${i}`} g={g} b={{ ...b, hw: b.hw * 2.2 }}>
            <AbsoluteFill style={{ background: rgba(p.beam, p.beamFlank) }} />
          </InBeam>
        ))}
        {lamp > 0 ? (
          <AbsoluteFill style={{ background: `radial-gradient(circle at ${L.x}px ${L.y}px, ${rgba(p.beam, 0.5 * lamp)} 0px, ${rgba(p.beam, 0.2 * lamp)} ${(haloR * 0.16).toFixed(1)}px, ${rgba(p.beam, 0.06 * lamp)} ${(haloR * 0.45).toFixed(1)}px, ${rgba(p.beam, 0.015 * lamp)} ${(haloR * 0.75).toFixed(1)}px, ${rgba(p.beam, 0)} ${haloR.toFixed(1)}px)` }} />
        ) : null}
        {flare > 0.002 ? (
          <>
            <AbsoluteFill style={{ background: `radial-gradient(circle at ${L.x}px ${L.y}px, ${rgba(p.beam, 0.85 * flare)} 0px, ${rgba(p.beam, 0.28 * flare)} ${(g.W * mix(0.01, 0.035, flare)).toFixed(1)}px, ${rgba(p.beam, 0.08 * flare)} ${(g.W * mix(0.03, 0.1, flare)).toFixed(1)}px, ${rgba(p.beam, 0.02 * flare)} ${(g.W * mix(0.05, 0.17, flare)).toFixed(1)}px, ${rgba(p.beam, 0)} ${(g.W * mix(0.07, 0.24, flare)).toFixed(1)}px)` }} />
            <AbsoluteFill style={{ background: `radial-gradient(${(g.W * 0.7).toFixed(0)}px ${(6 * g.u + 8 * flare).toFixed(1)}px at ${L.x}px ${L.y}px, ${rgba(p.beam, 0.45 * flare)}, ${rgba(p.beam, 0.1 * flare)} 40%, ${rgba(p.beam, 0)})` }} />
          </>
        ) : null}
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ near layer: wave crests + glitter paths
export const NearLayer: React.FC<{ g: Geo }> = ({ g }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useStage();
  const p = palette(theme, dawnAt(f));
  const calm = calmAt(f);
  const lamp = lampAt(f);
  const flare = flareAt(f);
  const glow = glowAt(f);
  const t = f / fps;
  const rows = 18;
  const amp = mix(1, 0.08, calm);
  const crestA = mix(1, 0.35, calm);
  const lampGlint = lamp * (0.28 + 0.72 * flare);
  const margin = g.W * 0.25;
  const els: React.ReactNode[] = [];
  for (let i = 0; i < rows; i++) {
    const k = (i + 1) / rows;
    const y = g.horizonY + (g.H * 1.08 - g.horizonY) * Math.pow(k, 1.7);
    const A = (0.6 + 7 * k * k) * g.u * amp;
    const lambda = (70 + 360 * Math.pow(k, 1.5)) * g.u;
    const speed = (14 + 40 * k) * g.u;
    const ph = rand(i * 3.1 + 1) * 1000 - t * speed;
    const step = Math.max(10, lambda / 8);
    let d = "";
    for (let x = -margin; x <= g.W + margin; x += step) {
      const yy = y + A * Math.sin(((x + ph) / lambda) * Math.PI * 2) + A * 0.4 * noise1((x + ph) / (lambda * 2.3), i + 3);
      d += `${d ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)} `;
    }
    const dash = [lambda * (0.25 + rand(i + 9) * 0.5), lambda * (0.4 + rand(i + 19) * 0.9), lambda * (0.1 + rand(i + 29) * 0.3), lambda * (0.5 + rand(i + 39) * 0.8)];
    els.push(
      <path key={`w${i}`} d={d} fill="none" stroke={p.wave} strokeOpacity={(0.035 + 0.1 * k) * crestA} strokeWidth={(0.8 + 2.2 * k) * g.u}
        strokeDasharray={dash.map((v) => v.toFixed(1)).join(" ")} strokeDashoffset={(-t * speed * 0.6).toFixed(1)} strokeLinecap="round" />,
    );
    // glitter paths: the lamp's (narrow, flickering with the flare) and the dawn's (wide, steady)
    const glints: { x: number; w: number; a: number; c: string }[] = [
      { x: g.lamp.x, w: g.W * (0.012 + 0.05 * k), a: lampGlint * (0.25 + 0.6 * k) * (1 - calm * 0.7), c: p.beam },
      { x: g.glow.x, w: g.W * (0.04 + 0.16 * k), a: glow * (0.18 + 0.3 * (1 - k)) * (1 - 0.5 * calm), c: p.dawnGlow },
    ];
    glints.forEach((gl, j) => {
      if (gl.a < 0.004) return;
      const jx = noise1(t * 0.9 + i * 1.3, 40 + i + j * 7) * gl.w * 0.35;
      const ww = gl.w * (0.55 + 0.45 * (0.5 + 0.5 * noise1(t * 1.4 + i, 60 + i + j)));
      els.push(
        <line key={`g${i}-${j}`} x1={gl.x + jx - ww / 2} x2={gl.x + jx + ww / 2} y1={y} y2={y} stroke={gl.c} strokeOpacity={gl.a}
          strokeWidth={(1 + 3.2 * k) * g.u * mix(1, 0.6, calm)} strokeLinecap="round" />,
      );
    });
  }
  return (
    <AbsoluteFill>
      <svg width={g.W} height={g.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", mixBlendMode: theme.name === "dark" ? "screen" : "normal" }}>
        {els}
      </svg>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ screen space: grain (anti-banding) + vignette
/** Local copy of Environment's grain/vignette: Environment paints an opaque ground, so it can't sit over a custom world (library gap). */
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { theme } = useStage();
  const id = useId().replace(/:/g, "");
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: theme.grainOpacity * 1.3, mixBlendMode: theme.name === "dark" ? "screen" : "multiply" }}>
        <filter id={`n${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 997} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#n${id})`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(120% 90% at 50% 45%, rgba(${theme.shadowRgb},0) 58%, rgba(${theme.shadowRgb},${theme.name === "dark" ? 0.5 : 0.12}) 100%)` }} />
    </AbsoluteFill>
  );
};
