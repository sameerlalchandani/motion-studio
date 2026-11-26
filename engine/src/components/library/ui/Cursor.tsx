/**
 * Cursor: a pointer that travels between waypoints on a bent path (x and y on different curves so it
 * arcs like a hand, not a ruler) and clicks with a press dip and a ripple (UI-CURSOR-WALKTHROUGH,
 * UI-TAP-DEMO). Each waypoint is an ARRIVAL: the move starts dur(distance) frames before it, so the
 * cursor holds still between moves the way a person reads before acting.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, LIB, dur, mix, progress, springTo } from "../../../lib/motion";

export type CursorWaypoint = { x: number; y: number; /** frame the tip arrives here */ frame: number };

export type CursorProps = {
  /** waypoints in composition px; the first is the starting rest position */
  path: CursorWaypoint[];
  /** frames on which the cursor clicks (ripple at the tip position on that frame) */
  clicks?: number[];
  /** ripple colour; default brand */
  meaning?: Meaning;
  /** pointer height px (default 52 × unit) */
  size?: number;
  /** heavier = slower moves (dur weight) */
  weight?: number;
  /** hide before this frame (default: always visible) */
  at?: number;
  /** hide from this frame */
  outAt?: number;
};

/** Tip position at frame f for a waypoint path (exported so other layers can follow the cursor). */
export const cursorPosition = (f: number, path: CursorWaypoint[], weight = 1, fps = 30) => {
  if (path.length === 0) return { x: 0, y: 0 };
  let pos = { x: path[0].x, y: path[0].y };
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i];
    const d = Math.min(dur(Math.hypot(b.x - a.x, b.y - a.y), weight, fps), Math.max(1, b.frame - a.frame));
    const start = b.frame - d;
    if (f < start) break;
    pos = { x: mix(a.x, b.x, progress(f, start, d, C.land)), y: mix(a.y, b.y, progress(f, start, d, C.heavy)) };
  }
  return pos;
};

/** Pointer that follows arrival waypoints on an arc and clicks with a ripple. */
export const Cursor: React.FC<CursorProps> = ({ path, clicks = [], meaning = "brand", size, weight = 1, at, outAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, aspect } = useStage();
  if ((at !== undefined && f < at) || (outAt !== undefined && f >= outAt) || path.length === 0) return null;
  const s = size ?? 52 * aspect.unit;
  const pos = cursorPosition(f, path, weight, fps);
  // press: dip over 3 frames, spring back
  let press = 1;
  for (const c of clicks) {
    if (f >= c && f < c + 3) press = Math.min(press, mix(1, 0.82, (f - c) / 3));
    else if (f >= c + 3 && f < c + 24) press = Math.min(press, springTo(f, c + 3, 0.82, 1, { response: 0.28, damping: 0.65 }, fps));
  }
  const color = theme.meaning[meaning];
  const k = s / 24;
  return (
    <>
      {clicks.map((c) => {
        if (f < c || f >= c + 20) return null;
        const p = progress(f, c, 20, LIB["out.cubic"]);
        const cp = cursorPosition(c, path, weight, fps);
        const r = mix(6, 58, p) * aspect.unit;
        return (
          <div key={c} style={{ position: "absolute", left: cp.x - r, top: cp.y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${2.5 * aspect.unit}px solid ${color}`, background: `${color}22`, opacity: 1 - p }} />
        );
      })}
      <svg width={s} height={s} viewBox="0 0 24 24"
        style={{ position: "absolute", left: pos.x - 4 * k, top: pos.y - 2.5 * k, transform: `scale(${press})`, transformOrigin: `${4 * k}px ${2.5 * k}px`, overflow: "visible", filter: `drop-shadow(0 ${2 * k}px ${3 * k}px rgba(${theme.shadowRgb},${theme.name === "dark" ? 0.5 : 0.28}))` }}>
        <path d="M4 2.5 L4 19.6 L8.6 15.5 L11.5 22 L14.6 20.7 L11.8 14.3 L17.9 14.3 Z" fill={theme.text} stroke={theme.ground} strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
    </>
  );
};
