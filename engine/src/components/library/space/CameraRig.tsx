/**
 * CameraRig: a 2.5D camera for flat content. Keyframes push/pull (z), pan (x, y), tilt (rotateX),
 * orbit (rotateY) and roll, each key easing from the previous state. Children live in a preserve-3d
 * world, so anything inside with its own translateZ gets real perspective parallax (ParallaxLayers is
 * the cheaper 2D alternative). An optional seeded breath keeps holds alive.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, mix, progress, wiggle, type Ease } from "../../../lib/motion";

export type RigState = { x: number; y: number; z: number; tilt: number; orbit: number; roll: number };

/** One camera move: from the previous state to these values (unset values hold). */
export type RigKey = Partial<RigState> & { at: number; dur: number; ease?: Ease };

const REST: RigState = { x: 0, y: 0, z: 0, tilt: 0, orbit: 0, roll: 0 };

/**
 * Camera state at `frame` (pure). x/y = world point that moves to frame centre (px), z = push toward
 * the viewer in px (positive = closer), tilt/orbit/roll in degrees.
 */
export const rigAt = (frame: number, keys: RigKey[], start: Partial<RigState> = {}): RigState => {
  let s: RigState = { ...REST, ...start };
  for (const k of [...keys].sort((a, b) => a.at - b.at)) {
    if (frame < k.at) break;
    const p = progress(frame, k.at, k.dur, k.ease ?? C.heavy);
    s = {
      x: mix(s.x, k.x ?? s.x, p), y: mix(s.y, k.y ?? s.y, p), z: mix(s.z, k.z ?? s.z, p),
      tilt: mix(s.tilt, k.tilt ?? s.tilt, p), orbit: mix(s.orbit, k.orbit ?? s.orbit, p), roll: mix(s.roll, k.roll ?? s.roll, p),
    };
  }
  return s;
};

/** CSS transform for a rig state (apply to a preserve-3d world inside a perspective parent). */
export const rigTransform = (s: RigState) =>
  `translate3d(${(-s.x).toFixed(2)}px, ${(-s.y).toFixed(2)}px, ${s.z.toFixed(2)}px) rotateX(${s.tilt.toFixed(3)}deg) rotateY(${s.orbit.toFixed(3)}deg) rotateZ(${s.roll.toFixed(3)}deg)`;

export type CameraRigProps = {
  keys: RigKey[];
  /** initial state before the first key */
  start?: Partial<RigState>;
  /** perspective distance px (default 1.6 × frame width; smaller = stronger depth) */
  perspective?: number;
  /** seeded camera breath amplitude in px (0 = off) */
  breath?: number;
  seed?: number;
  children: React.ReactNode;
};

/** Wrap a scene in a keyframed 2.5D camera. */
export const CameraRig: React.FC<CameraRigProps> = ({ keys, start, perspective, breath = 0, seed = 2, children }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = rigAt(frame, keys, start);
  const b = breath > 0 ? wiggle(frame, { x: breath, y: breath * 0.7, r: 0.15 }, { seed, fps, fadeInFrames: 20 }) : { x: 0, y: 0, r: 0 };
  const st = { ...s, x: s.x + b.x, y: s.y + b.y, roll: s.roll + b.r };
  return (
    <AbsoluteFill style={{ perspective: perspective ?? width * 1.6, perspectiveOrigin: "50% 50%", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformStyle: "preserve-3d", transform: rigTransform(st), transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
