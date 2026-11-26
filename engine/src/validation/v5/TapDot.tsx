/**
 * TapDot: a fingertip touch indicator for phone UI (the library Cursor is a desktop pointer arrow).
 * Reuses the library's cursorPosition() so the travel arcs and arrival timing match the Cursor
 * exactly; adds a pad that lands (scale settles), presses (dip + spring back) and rings in brand.
 * Bodiless by design (studio hard rule 1): a touch, never a hand.
 * Candidate for the library: `Cursor variant="touch"`.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../style/theme";
import { cursorPosition, type CursorWaypoint } from "../../components/library/ui";
import { alpha } from "../../components/library/data";
import { LIB, mix, progress, springTo } from "../../lib/motion";

export const TapDot: React.FC<{ path: CursorWaypoint[]; clicks: number[]; at: number; size: number }> = ({ path, clicks, at, size }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useStage();
  if (f < at) return null;
  const pos = cursorPosition(f, path, 1, fps);
  const appear = progress(f, at, 6);
  let press = springTo(f, at, 1.25, 1, { response: 0.35, damping: 0.85 }, fps);
  for (const c of clicks) {
    if (f >= c && f < c + 3) press = Math.min(press, mix(1, 0.8, (f - c) / 3));
    else if (f >= c + 3 && f < c + 24) press = Math.min(press, springTo(f, c + 3, 0.8, 1, { response: 0.28, damping: 0.65 }, fps));
  }
  const brand = theme.meaning.brand;
  const r = size / 2;
  return (
    <>
      {clicks.map((c) => {
        if (f < c || f >= c + 18) return null;
        const p = progress(f, c, 18, LIB["out.cubic"]);
        const cp = cursorPosition(c, path, 1, fps);
        const rr = mix(r * 0.6, r * 1.9, p);
        return <div key={c} style={{ position: "absolute", left: cp.x - rr, top: cp.y - rr, width: rr * 2, height: rr * 2, borderRadius: "50%", border: `${Math.max(2, size * 0.05)}px solid ${brand}`, opacity: (1 - p) * 0.9 }} />;
      })}
      <div
        style={{
          position: "absolute", left: pos.x - r, top: pos.y - r, width: size, height: size, borderRadius: "50%",
          transform: `scale(${press})`, opacity: appear,
          background: alpha(theme.text, theme.name === "dark" ? 0.22 : 0.16),
          border: `${Math.max(1.5, size * 0.035)}px solid ${alpha(theme.text, theme.name === "dark" ? 0.75 : 0.55)}`,
          boxShadow: `0 ${size * 0.08}px ${size * 0.3}px rgba(${theme.shadowRgb},${theme.name === "dark" ? 0.45 : 0.18})`,
        }}
      />
    </>
  );
};
