/**
 * Environment: the world every scene lives in. Replaces the flat v1 ground.
 * Layers (back → front): ground → depth gradient → drifting tint pools (scene colour, slow seeded
 * noise, never a visible loop) → key light from above → film grain (dithers gradients, kills banding)
 * → vignette. Colour comes from the theme plus an optional per-scene `tint` (a meaning colour with a
 * reason), never a default orange.
 */
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../style/theme";
import { noise1 } from "../../lib/motion";

type Props = {
  /** scene colour pool (e.g. theme.meaning.cold for a cold scene). Omit for neutral. */
  tint?: string;
  tintStrength?: number; // 0..1
  /** extra pools for cross-fading between scene colours (each has its own strength) */
  tints?: { color: string; strength: number }[];
  /** key light centre as fraction of the frame */
  keyX?: number;
  keyY?: number;
  seed?: number;
  grain?: boolean;
};

export const Environment: React.FC<Props> = ({ tint, tintStrength = 0.5, tints, keyX = 0.5, keyY = -0.05, seed = 3, grain = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { theme } = useStage();
  const id = useId().replace(/:/g, "");
  const t = frame / fps;
  // two slow tint pools drifting on seeded noise (period ≫ reel length → no visible loop)
  const p1 = { x: 0.3 + 0.12 * noise1(t * 0.07, seed), y: 0.42 + 0.1 * noise1(t * 0.06, seed + 5) };
  const p2 = { x: 0.72 + 0.12 * noise1(t * 0.05, seed + 9), y: 0.66 + 0.1 * noise1(t * 0.08, seed + 14) };
  const hex = (s: number, k: number) => Math.round(Math.max(0, Math.min(1, s)) * k * 255).toString(16).padStart(2, "0");
  const kA = theme.name === "dark" ? 0.22 : 0.16;
  const kB = theme.name === "dark" ? 0.12 : 0.1;
  const pools = [...(tint ? [{ color: tint, strength: tintStrength }] : []), ...(tints ?? [])].filter((p) => p.strength > 0.005);
  const key = theme.keyLight;
  const keyA = Math.round(theme.keyLightStrength * 255).toString(16).padStart(2, "0");
  return (
    <AbsoluteFill style={{ background: theme.ground, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(130% 90% at 50% 38%, ${theme.ground} 30%, ${theme.groundDeep} 100%)` }} />
      {pools.map((pl, i) => (
        <React.Fragment key={i}>
          <AbsoluteFill style={{ background: `radial-gradient(55% 40% at ${p1.x * 100}% ${p1.y * 100}%, ${pl.color}${hex(pl.strength, kA)}, transparent 70%)` }} />
          <AbsoluteFill style={{ background: `radial-gradient(45% 35% at ${p2.x * 100}% ${p2.y * 100}%, ${pl.color}${hex(pl.strength, kB)}, transparent 70%)` }} />
        </React.Fragment>
      ))}
      <AbsoluteFill style={{ background: `radial-gradient(70% 45% at ${keyX * 100}% ${keyY * 100}%, ${key}${keyA}, transparent 75%)` }} />
      {grain ? (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: theme.grainOpacity, mixBlendMode: theme.name === "dark" ? "screen" : "multiply" }}>
          <filter id={`g${id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 997} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#g${id})`} />
        </svg>
      ) : null}
      <AbsoluteFill style={{ background: `radial-gradient(120% 85% at 50% 45%, transparent 62%, rgba(${theme.shadowRgb},${theme.name === "dark" ? 0.55 : 0.1}) 100%)` }} />
    </AbsoluteFill>
  );
};

/**
 * Two-layer physical shadow for a raised object lit from `lightDir` (radians, 0 = from above).
 * Ambient: wide, soft, low. Contact: tight, darker, close to the object.
 * `elevation` in px of apparent lift (0–80).
 */
export const shadow = (theme: { shadowRgb: string; ambientShadowOpacity: number; contactShadowOpacity: number }, elevation = 24, lightDir = 0) => {
  const dx = Math.sin(lightDir) * elevation * 0.35;
  const dy = Math.cos(lightDir) * elevation * 0.6;
  const amb = `${dx.toFixed(1)}px ${(dy * 1.6).toFixed(1)}px ${(elevation * 2.6).toFixed(1)}px rgba(${theme.shadowRgb},${(theme.ambientShadowOpacity * 0.55).toFixed(3)})`;
  const contact = `${(dx * 0.25).toFixed(1)}px ${(dy * 0.25 + 2).toFixed(1)}px ${(elevation * 0.35 + 4).toFixed(1)}px rgba(${theme.shadowRgb},${(theme.contactShadowOpacity * 0.6).toFixed(3)})`;
  return `${contact}, ${amb}`;
};

/** Elliptical floor shadow under a floating object; shrinks and fades as the object lifts. */
export const ContactShadow: React.FC<{ x: number; y: number; width: number; lift?: number }> = ({ x, y, width, lift = 0 }) => {
  const { theme } = useStage();
  const k = 1 / (1 + lift / 120);
  return (
    <div
      style={{
        position: "absolute", left: x - (width * k) / 2, top: y - width * 0.06 * k, width: width * k, height: width * 0.12 * k,
        borderRadius: "50%", filter: `blur(${10 + lift * 0.15}px)`,
        background: `radial-gradient(closest-side, rgba(${theme.shadowRgb},${theme.contactShadowOpacity * k}), transparent)`,
      }}
    />
  );
};
