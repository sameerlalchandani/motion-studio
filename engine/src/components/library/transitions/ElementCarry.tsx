/**
 * ElementCarry: match-cut carry-over helper (TRN-SHARED-OBJECT-MATCH, TRN-HERO-PROMOTE,
 * UI-CHAT-SEND-FLIGHT). Interpolates one element's rect from its place in layout A to its place in
 * layout B while the scenes swap around it. `carryRect` is the pure maths; `<ElementCarry>` positions
 * a box (or calls a render prop with the live rect).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { C, mix, progress, type Ease } from "../../../lib/motion";

export type Rect = { x: number; y: number; w: number; h: number };
export type CarriedRect = Rect & { radius: number; p: number };

export type CarryOptions = {
  ease?: Ease;
  /** bend the path: centre x and y use different curves (C.land / C.heavy) so the element travels on an arc */
  arc?: boolean;
  /** corner radius at A and at B */
  radius?: [number, number];
};

/** Rect (top-left x,y + size) of a carried element at `frame`. */
export const carryRect = (frame: number, at: number, durFrames: number, a: Rect, b: Rect, opts: CarryOptions = {}): CarriedRect => {
  const ease = opts.ease ?? C.heavy;
  const p = progress(frame, at, durFrames, ease);
  const px = opts.arc ? progress(frame, at, durFrames, C.land) : p;
  const py = opts.arc ? progress(frame, at, durFrames, C.heavy) : p;
  const w = mix(a.w, b.w, p), h = mix(a.h, b.h, p);
  const cx = mix(a.x + a.w / 2, b.x + b.w / 2, px);
  const cy = mix(a.y + a.h / 2, b.y + b.h / 2, py);
  const [ra, rb] = opts.radius ?? [0, 0];
  return { x: cx - w / 2, y: cy - h / 2, w, h, radius: mix(ra, rb, p), p };
};

export type ElementCarryProps = CarryOptions & {
  /** first frame of the carry */
  at: number;
  durFrames: number;
  /** rect in layout A (composition px) */
  from: Rect;
  /** rect in layout B (composition px) */
  to: Rect;
  /** "layout": the box itself resizes (content reflows); "scale": content is laid out at B's size and scaled */
  mode?: "layout" | "scale";
  children?: React.ReactNode | ((r: CarriedRect) => React.ReactNode);
  style?: React.CSSProperties;
};

/** Absolutely positioned box carried from rect A to rect B. */
export const ElementCarry: React.FC<ElementCarryProps> = ({ at, durFrames, from, to, mode = "layout", children, style, ...opts }) => {
  const f = useCurrentFrame();
  const r = carryRect(f, at, durFrames, from, to, opts);
  const content = typeof children === "function" ? (children as (r: CarriedRect) => React.ReactNode)(r) : children;
  if (mode === "scale") {
    const sx = r.w / to.w, sy = r.h / to.h;
    return (
      <div style={{ position: "absolute", left: r.x, top: r.y, width: to.w, height: to.h, transform: `scale(${sx}, ${sy})`, transformOrigin: "0 0", borderRadius: r.radius / Math.min(sx, sy), overflow: "hidden", ...style }}>
        {content}
      </div>
    );
  }
  return <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: r.radius, overflow: "hidden", ...style }}>{content}</div>;
};
