/**
 * Particles: restrained drifting dust. Seeded and frame-pure: each particle's position is a closed
 * form of time (base + velocity·t + seeded noise wobble, wrapped in the box), so any frame renders
 * identically in isolation. Per-particle depth varies size, speed and opacity together. Particles
 * fade near the box edges so wrapping never pops.
 */
import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { clamp01, noise1, progress, rand, C } from "../../../lib/motion";
import { toneColor, type SeriesTone } from "../data/util";

export type ParticlesProps = {
  /** number of particles (default 40) */
  count?: number;
  seed?: number;
  /** radius range px at depth 1 (default [1.5, 4] × unit) */
  size?: [number, number];
  /** drift speed px/s at depth 1 (default 18) */
  speed?: number;
  /** drift direction in degrees (0 = right, -90 = up; default -80) */
  direction?: number;
  /** wobble amplitude px (default 14) */
  wobble?: number;
  /** colour: a meaning or "neutral" (default: theme.textFaint) */
  tone?: SeriesTone;
  /** peak opacity (default 0.55) */
  opacity?: number;
  /** frame the field fades in (default 0) and its fade length */
  at?: number;
  fadeIn?: number;
  /** soft (radial falloff) or crisp dots (default soft) */
  soft?: boolean;
  /** box (default: full frame) */
  width?: number;
  height?: number;
};

/** Seeded ambient particle field. */
export const Particles: React.FC<ParticlesProps> = ({
  count = 40, seed = 1, size, speed = 18, direction = -80, wobble = 14, tone, opacity = 0.55, at = 0, fadeIn = 24, soft = true, width, height,
}) => {
  const frame = useCurrentFrame();
  const { fps, width: cw, height: ch } = useVideoConfig();
  const { theme, aspect } = useStage();
  const id = useId().replace(/:/g, "");
  const W = width ?? cw, H = height ?? ch;
  const [rMin, rMax] = size ?? [1.5 * aspect.unit * 1.4, 4 * aspect.unit * 1.4];
  const color = tone ? toneColor(theme, tone) : theme.textFaint;
  const t = frame / fps;
  const dir = (direction * Math.PI) / 180;
  const field = progress(frame, at, fadeIn, C.drift);
  const edge = Math.min(W, H) * 0.08;

  const dots = Array.from({ length: count }, (_, i) => {
    const s = seed * 1000 + i * 7.31;
    const depth = 0.45 + rand(s + 1) * 0.55; // 0.45 far … 1 near
    const v = speed * depth * (0.7 + rand(s + 2) * 0.6);
    const ox = rand(s + 3) * W, oy = rand(s + 4) * H;
    const wx = noise1(t * 0.25 + i, seed + i) * wobble * depth;
    const wy = noise1(t * 0.22 + i * 1.7, seed + i + 50) * wobble * depth;
    const x = (((ox + Math.cos(dir) * v * t + wx) % W) + W) % W;
    const y = (((oy + Math.sin(dir) * v * t + wy) % H) + H) % H;
    const fadeEdge = clamp01(Math.min(x, W - x, y, H - y) / edge);
    const twinkle = 0.75 + 0.25 * noise1(t * 0.6, s);
    const r = rMin + (rMax - rMin) * depth * rand(s + 5);
    return { x, y, r, o: opacity * depth * fadeEdge * twinkle * field };
  });

  if (field <= 0) return null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      {soft ? (
        <defs>
          <radialGradient id={`p${id}`}>
            <stop offset="0" stopColor={color} stopOpacity={1} />
            <stop offset="0.45" stopColor={color} stopOpacity={0.6} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </radialGradient>
        </defs>
      ) : null}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={soft ? d.r * 2.2 : d.r} fill={soft ? `url(#p${id})` : color} opacity={d.o} />
      ))}
    </svg>
  );
};
