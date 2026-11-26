/** Diagram geometry helpers: connector routing between node boxes and arrowheads. */
export type P = { x: number; y: number };
export type Box = { x: number; y: number; w: number; h: number }; // centre + size

/** Distance from a box centre to its edge along direction (dx, dy). */
const exitT = (b: Box, dx: number, dy: number, margin: number) => {
  const tx = dx === 0 ? Infinity : (b.w / 2 + margin) / Math.abs(dx);
  const ty = dy === 0 ? Infinity : (b.h / 2 + margin) / Math.abs(dy);
  return Math.min(tx, ty);
};

/** Connector polyline from box a to box b, trimmed to the box edges (+margin). */
export const route = (a: Box, b: Box, kind: "straight" | "elbow" = "straight", margin = 8): P[] => {
  let pts: P[];
  if (kind === "elbow") {
    const horiz = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
    if (horiz) {
      const mx = (a.x + b.x) / 2;
      pts = [{ x: a.x, y: a.y }, { x: mx, y: a.y }, { x: mx, y: b.y }, { x: b.x, y: b.y }];
    } else {
      const my = (a.y + b.y) / 2;
      pts = [{ x: a.x, y: a.y }, { x: a.x, y: my }, { x: b.x, y: my }, { x: b.x, y: b.y }];
    }
    pts = pts.filter((p, i) => i === 0 || Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) > 0.5);
  } else pts = [{ x: a.x, y: a.y }, { x: b.x, y: b.y }];
  // trim the start out of box a
  const s0 = pts[0], s1 = pts[1];
  const l0 = Math.hypot(s1.x - s0.x, s1.y - s0.y) || 1;
  const d0 = { x: (s1.x - s0.x) / l0, y: (s1.y - s0.y) / l0 };
  const t0 = exitT(a, d0.x, d0.y, margin);
  pts[0] = { x: s0.x + d0.x * t0, y: s0.y + d0.y * t0 };
  // trim the end out of box b
  const e1 = pts[pts.length - 1], e0 = pts[pts.length - 2];
  const l1 = Math.hypot(e1.x - e0.x, e1.y - e0.y) || 1;
  const d1 = { x: (e0.x - e1.x) / l1, y: (e0.y - e1.y) / l1 };
  const t1 = exitT(b, d1.x, d1.y, margin);
  pts[pts.length - 1] = { x: e1.x + d1.x * t1, y: e1.y + d1.y * t1 };
  return pts;
};

export const polyLength = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0);

/** Arrowhead (open chevron) path at point p pointing along angle (radians). */
export const arrowD = (p: P, angle: number, size: number) => {
  const a1 = angle + Math.PI - 0.5, a2 = angle + Math.PI + 0.5;
  return `M${p.x + Math.cos(a1) * size} ${p.y + Math.sin(a1) * size} L${p.x} ${p.y} L${p.x + Math.cos(a2) * size} ${p.y + Math.sin(a2) * size}`;
};
