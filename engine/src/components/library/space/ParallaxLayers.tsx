/**
 * ParallaxLayers: flat depth layers that move at speed ∝ 1/depth under one camera move. Depth 1 is
 * the focal plane (moves 1:1 with the camera); depth 3 moves a third as far; depth 0.5 (foreground)
 * moves twice as far. Pushes scale each layer by 1 + (zoom − 1)/depth. Pure 2D transforms (cheap),
 * driven by the same RigKey keyframes as CameraRig (x, y pan; z used as zoom %: z 20 → 1.2×).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { rigAt, type RigKey, type RigState } from "./CameraRig";

export type ParallaxLayer = {
  /** distance from camera; 1 = focal plane, >1 farther (slower), <1 nearer (faster) */
  depth: number;
  children: React.ReactNode;
  /** optional dim for far layers (0..1 opacity multiplier) */
  opacity?: number;
};

export type ParallaxLayersProps = {
  layers: ParallaxLayer[];
  /** camera keys (x, y in px; z as zoom percent) */
  keys: RigKey[];
  start?: Partial<RigState>;
};

/** Offset and scale of one layer for a camera state (pure). */
export const parallaxFor = (s: RigState, depth: number) => {
  const d = Math.max(0.05, depth);
  const zoom = 1 + s.z / 100;
  return { x: -s.x / d, y: -s.y / d, scale: 1 + (zoom - 1) / d };
};

/** Stack of depth layers, far to near, moving with one camera. */
export const ParallaxLayers: React.FC<ParallaxLayersProps> = ({ layers, keys, start }) => {
  const frame = useCurrentFrame();
  const s = rigAt(frame, keys, start);
  const sorted = layers.map((l, i) => ({ l, i })).sort((a, b) => b.l.depth - a.l.depth);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {sorted.map(({ l, i }) => {
        const p = parallaxFor(s, l.depth);
        return (
          <AbsoluteFill key={i} style={{ transform: `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) scale(${p.scale.toFixed(4)})`, transformOrigin: "50% 50%", opacity: l.opacity }}>
            {l.children}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
