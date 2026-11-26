/**
 * Camera and scene transitions.
 * - Camera (CAM-ZOOM-DIVE / pull-out): keyframed scale + translate around a focus point.
 *   Dive = accelerating 'dive' easing; pull-out = decelerating. Content stays one continuous world.
 * - Scene (TRN-BLUR-DISSOLVE): a scene that blur-dissolves in and/or out over 4 f
 *   (outgoing blur 0→20 px, scale 1→1.12; incoming blur 12→0).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BLUR, TRANSITION } from "../style/tokens";
import { type EaseName, lerp, prog } from "../lib/anim";

export type CamKey = { at: number; dur: number; scale: number; x?: number; y?: number; ease?: EaseName };

/** Camera state at a frame. Each key moves from the previous state to (scale, x, y) over dur. */
export const camAt = (frame: number, keys: CamKey[]) => {
  let s = 1, x = 0, y = 0;
  for (const k of keys) {
    if (frame < k.at) break;
    const p = prog(frame, k.at, k.dur, k.ease ?? "dive");
    s = lerp(p, s, k.scale);
    x = lerp(p, x, k.x ?? 0);
    y = lerp(p, y, k.y ?? 0);
  }
  return { s, x, y };
};

/** (x, y) is the point of the world that ends up centred (offset from frame centre, px). */
export const Camera: React.FC<{ keys: CamKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const frame = useCurrentFrame();
  const { s, x, y } = camAt(frame, keys);
  return (
    <AbsoluteFill style={{ transform: `scale(${s}) translate(${-x}px, ${-y}px)`, transformOrigin: "50% 50%" }}>
      {children}
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{ from: number; to: number; dissolveIn?: boolean; dissolveOut?: boolean; children: React.ReactNode }> = ({
  from, to, dissolveIn = false, dissolveOut = false, children,
}) => {
  const frame = useCurrentFrame();
  const d = TRANSITION.blurDissolve;
  const inStart = dissolveIn ? from - d : from;
  if (frame < inStart || frame >= to) return null;
  let blur = 0, scale = 1, opacity = 1;
  if (dissolveIn && frame < from) {
    const p = prog(frame, from - d, d, "linear");
    blur = lerp(p, BLUR.dissolve.incoming_px[0], 0);
    opacity = p;
  }
  if (dissolveOut && frame >= to - d) {
    const p = prog(frame, to - d, d, "linear");
    blur = lerp(p, 0, BLUR.dissolve.outgoing_px[1]);
    scale = lerp(p, 1, BLUR.dissolve.outgoing_scale[1]);
    opacity = 1 - p;
  }
  return (
    <AbsoluteFill style={{ opacity, transform: `scale(${scale})`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};
