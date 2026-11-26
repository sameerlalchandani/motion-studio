/**
 * Small shared helpers for library B (data, diagram, geo, space). Everything reads the stage; nothing
 * here holds a colour or a font of its own.
 */
import type { AspectSpec, Meaning, Theme } from "../../../style/theme";

/** A series colour: a theme meaning, or "neutral" (theme.textMuted). */
export type SeriesTone = Meaning | "neutral";

/** Resolve a series tone to a theme colour. */
export const toneColor = (theme: Theme, tone: SeriesTone | undefined): string =>
  !tone || tone === "neutral" ? theme.textMuted : theme.meaning[tone];

/** Stage label size (studio rule: 26–34 px), scaled by the aspect unit. */
export const labelPx = (aspect: AspectSpec, k = 1) => Math.max(26, Math.round(32 * aspect.unit * k)); // 26 px floor = studio minimum label size

/** Size of the safe area. */
export const safeSize = (aspect: AspectSpec) => ({ w: aspect.safe.x1 - aspect.safe.x0, h: aspect.safe.y1 - aspect.safe.y0 });

/** Number formatting used by every readout: fixed decimals, optional thousands grouping. */
export type NumberFormat = { decimals?: number; prefix?: string; suffix?: string; group?: boolean };

export const formatNumber = (v: number, { decimals = 0, group = true }: NumberFormat = {}) => {
  const neg = v < 0;
  const fixed = Math.abs(v).toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const grouped = group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : int;
  return `${neg ? "-" : ""}${grouped}${dec ? `.${dec}` : ""}`;
};

/** Hex colour (#rrggbb) + alpha (0..1) → #rrggbbaa. Pass-through for non-hex colours. */
export const alpha = (hex: string, a: number) => {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return hex;
  return `${hex}${Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, "0")}`;
};

/** Point at distance `t` (0..1) along a polyline, plus the tangent angle (radians). */
export const alongPolyline = (pts: { x: number; y: number }[], t: number) => {
  if (pts.length === 1) return { x: pts[0].x, y: pts[0].y, angle: 0 };
  const segs = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
  const total = segs.reduce((a, b) => a + b, 0) || 1;
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? Math.min(1, d / segs[i]) : 0;
      const a = pts[i], b = pts[i + 1];
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, angle: Math.atan2(b.y - a.y, b.x - a.x) };
    }
    d -= segs[i];
  }
  const l = pts[pts.length - 1];
  return { x: l.x, y: l.y, angle: 0 };
};

/** Sample a quadratic bezier into points (for paths that need a travelling head). */
export const sampleQuad = (a: { x: number; y: number }, c: { x: number; y: number }, b: { x: number; y: number }, n = 48) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
  });

/** Polyline → SVG path d. */
export const polyD = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
