/**
 * Object motion primitives.
 * - FlyIn (OBJ-FLYIN-BLUR): arrives already at speed (starts 2 f before visible), hard ease-out,
 *   no overshoot, directional blur ∝ speed along the travel axis, sharp when settled.
 * - Pop (OBJ-STAGGER-POP): scale 0.6→1 in 3 f; use `delay` for staggers (1–2 f siblings).
 * - Exit: ease-in, shorter than the entrance.
 * Directional blur uses an SVG gaussian filter with separate x/y deviation.
 */
import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { BLUR, DUR } from "../style/tokens";
import { EASE, lerp, prog } from "../lib/anim";

type Dir = "left" | "right" | "top" | "bottom";
const VEC: Record<Dir, [number, number]> = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };

/** Directional blur wrapper. bx/by in px (stdDeviation). */
export const DirBlur: React.FC<{ bx: number; by: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ bx, by, children, style }) => {
  const id = useId().replace(/:/g, "");
  const on = bx > 0.3 || by > 0.3;
  return (
    <div style={{ ...style, filter: on ? `url(#db${id})` : undefined }}>
      {on ? (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`db${id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`} />
          </filter>
        </svg>
      ) : null}
      {children}
    </div>
  );
};

const speedBlur = (pxPerFrame: number) => Math.min(BLUR.maxPx, Math.abs(pxPerFrame) * BLUR.pxPerSpeed);

type FlyProps = {
  start: number; from?: Dir; distance?: number; dur?: number;
  exitAt?: number; exitTo?: Dir; exitDur?: number;
  style?: React.CSSProperties; children: React.ReactNode;
};

export const FlyIn: React.FC<FlyProps> = ({ start, from = "bottom", distance = DUR.flyInTravel, dur = DUR.flyIn, exitAt, exitTo, exitDur = 6, style, children }) => {
  const frame = useCurrentFrame();
  const lead = 2;
  const pos = (f: number) => {
    const inP = prog(f, start - lead, dur + lead, "enter");
    let [x, y] = VEC[from].map((c) => c * distance * (1 - inP));
    let alpha = f < start - lead ? 0 : 1;
    if (exitAt !== undefined && f >= exitAt) {
      const outP = prog(f, exitAt, exitDur, "exit");
      const [ex, ey] = VEC[exitTo ?? from];
      x += ex * distance * outP;
      y += ey * distance * outP;
      alpha = 1 - outP;
    }
    return { x, y, alpha };
  };
  const now = pos(frame);
  const prev = pos(frame - 1);
  const bx = speedBlur(now.x - prev.x);
  const by = speedBlur(now.y - prev.y);
  if (now.alpha <= 0) return null;
  return (
    <DirBlur bx={bx} by={by} style={{ position: "absolute", ...style, transform: `translate(${now.x}px, ${now.y}px)`, opacity: now.alpha }}>
      {children}
    </DirBlur>
  );
};

export const Pop: React.FC<{ start: number; delay?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ start, delay = 0, style, children }) => {
  const frame = useCurrentFrame();
  const t0 = start + delay;
  if (frame < t0) return null;
  const p = prog(frame, t0, DUR.pop, "enter");
  return <div style={{ position: "absolute", ...style, transform: `${style?.transform ?? ""} scale(${lerp(p, DUR.popScaleFrom, 1)})`, opacity: lerp(p, 0.3, 1) }}>{children}</div>;
};

/** Fade/blur in over `dur` frames (labels, footnotes). */
export const BlurIn: React.FC<{ start: number; dur?: number; px?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ start, dur = 2, px = 5, style, children }) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const p = prog(frame, start, dur, "linear");
  return <div style={{ ...style, opacity: lerp(p, 0.3, 1), filter: p < 1 ? `blur(${lerp(p, px, 0)}px)` : undefined }}>{children}</div>;
};

/** Focus dim (FX-FOCUS-DIM): siblings fade to 0.35 over 3 f when the voice names one part. */
export const dimOpacity = (frame: number, at: number | undefined, until?: number, to = 0.35, dur = 3) => {
  if (at === undefined) return 1;
  const down = lerp(prog(frame, at, dur, "linear"), 1, to);
  if (until === undefined) return down;
  return lerp(prog(frame, until, dur, "linear"), down, 1);
};

export { EASE };
