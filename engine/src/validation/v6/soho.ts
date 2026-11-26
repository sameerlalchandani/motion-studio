/**
 * Soho, 1854: an original, simplified street grid (plain y-down map units, 960 × 820).
 * Not traced from Snow's map or any historical plate. Street names are facts; the geometry is ours.
 * - Broad Street runs east-west at y = 420; Cambridge Street joins it from the north at x = 330
 *   (a T-junction, so the pump sits "where Cambridge Street joins Broad Street", Snow 1855).
 * - Golden Square is the open cell to the south-west.
 * - The brewery frontage on Broad Street (north side, east of the pump) records no deaths, as in the record.
 * Death counts per house are illustrative (seeded, falling off with distance), not Snow's data.
 */
import { rand } from "../../lib/motion";

export const MAP_W = 960;
export const MAP_H = 820;
export const PUMP = { x: 330, y: 420 };

type Edge = "B" | "M" | "L"; // boundary (no street), main street, lane
const HALF: Record<Edge, number> = { B: 0, M: 12, L: 6 };

/** gentle warp so the grid reads as an old district, not graph paper (zero at the map edge) */
export const warp = (x: number, y: number) => ({
  x: x + 9 * Math.sin(y / 140 + 0.7) * Math.sin((Math.PI * x) / MAP_W),
  y: y + 7 * Math.sin(x / 160 + 0.3) * Math.sin((Math.PI * y) / MAP_H),
});

// [x0, y0, x1, y1, left, top, right, bottom edge types]
type BlockDef = [number, number, number, number, Edge, Edge, Edge, Edge, string?];
const BLOCKS: BlockDef[] = [
  [0, 0, 150, 160, "B", "B", "M", "M"],
  [150, 0, 330, 160, "M", "B", "M", "M"],
  [330, 0, 545, 160, "M", "B", "M", "M"],
  [545, 0, 760, 160, "M", "B", "M", "M"],
  [760, 0, 960, 160, "M", "B", "B", "M"],
  [0, 160, 150, 420, "B", "M", "M", "M"],
  [150, 160, 330, 420, "M", "M", "M", "M"],
  [330, 160, 545, 290, "M", "M", "M", "L"],
  [330, 290, 545, 420, "M", "L", "M", "M", "brewery"],
  [545, 160, 760, 420, "M", "M", "M", "M"],
  [760, 160, 880, 420, "M", "M", "L", "M"],
  [880, 160, 960, 420, "L", "M", "B", "M"],
  [150, 420, 545, 640, "M", "M", "M", "M"],
  [545, 420, 650, 640, "M", "M", "L", "M"],
  [650, 420, 760, 640, "L", "M", "M", "M"],
  [760, 420, 960, 640, "M", "M", "B", "M"],
  [0, 640, 150, 820, "B", "M", "M", "B"],
  [150, 640, 545, 730, "M", "M", "M", "L"],
  [150, 730, 545, 820, "M", "L", "M", "B"],
  [545, 640, 760, 820, "M", "M", "M", "B"],
  [760, 640, 960, 820, "M", "M", "B", "B"],
];

type P = { x: number; y: number };
const lerp = (a: P, b: P, t: number): P => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
/** subdivide a straight logical edge and warp every point, so warped streets curve */
const edgePts = (a: P, b: P, step = 24) => {
  const n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / step));
  return Array.from({ length: n }, (_, i) => warp(lerp(a, b, i / n).x, lerp(a, b, i / n).y));
};

/** Block outlines as warped rings (for RouteMap `land`). */
export const blockRings: [number, number][][] = BLOCKS.map(([x0, y0, x1, y1, l, t, r, b]) => {
  const a = { x: x0 + HALF[l], y: y0 + HALF[t] }, c = { x: x1 - HALF[r], y: y1 - HALF[b] };
  const corners = [a, { x: c.x, y: a.y }, c, { x: a.x, y: c.y }];
  return corners.flatMap((p, i) => edgePts(p, corners[(i + 1) % 4])).map((p) => [p.x, p.y] as [number, number]);
});

/** Golden Square's garden (open cell 0–150 × 420–640), drawn as an outline. */
export const gardenPath = (() => {
  const pts = edgePts({ x: 34, y: 456 }, { x: 116, y: 456 }, 16)
    .concat(edgePts({ x: 116, y: 456 }, { x: 116, y: 604 }, 16))
    .concat(edgePts({ x: 116, y: 604 }, { x: 34, y: 604 }, 16))
    .concat(edgePts({ x: 34, y: 604 }, { x: 34, y: 456 }, 16));
  return `${pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")} Z`;
})();

export type House = { x: number; y: number; nx: number; ny: number; angle: number; deaths: number; d: number };

/** Houses along every street-facing block edge; marks stack from the frontage into the block. */
export const HOUSES: House[] = (() => {
  const out: House[] = [];
  let seed = 11;
  BLOCKS.forEach(([x0, y0, x1, y1, l, t, r, b, tag]) => {
    const a = { x: x0 + HALF[l], y: y0 + HALF[t] }, c = { x: x1 - HALF[r], y: y1 - HALF[b] };
    const sides: { from: P; to: P; n: P; e: Edge; side: string }[] = [
      { from: a, to: { x: c.x, y: a.y }, n: { x: 0, y: 1 }, e: t, side: "top" },
      { from: { x: c.x, y: a.y }, to: c, n: { x: -1, y: 0 }, e: r, side: "right" },
      { from: c, to: { x: a.x, y: c.y }, n: { x: 0, y: -1 }, e: b, side: "bottom" },
      { from: { x: a.x, y: c.y }, to: a, n: { x: 1, y: 0 }, e: l, side: "left" },
    ];
    sides.forEach(({ from, to, n, e, side }) => {
      if (e === "B") return;
      const len = Math.hypot(to.x - from.x, to.y - from.y);
      const count = Math.floor((len - 16) / 22);
      for (let i = 0; i < count; i++) {
        const t0 = (14 + i * 22 + 4) / len;
        const lp = lerp(from, to, t0);
        const w = warp(lp.x, lp.y);
        const w2 = warp(lp.x + (to.x - from.x) * 0.01, lp.y + (to.y - from.y) * 0.01);
        const angle = Math.atan2(w2.y - w.y, w2.x - w.x);
        const d = Math.hypot(lp.x - PUMP.x, lp.y - PUMP.y);
        seed += 1;
        const lambda = 8.6 * Math.exp(-d / 112) + 0.2;
        let deaths = Math.round(lambda * (0.3 + 1.35 * rand(seed * 3.1)));
        if (tag === "brewery" && side === "bottom") deaths = 0; // the brewery on Broad Street: no deaths recorded
        deaths = Math.min(15, deaths);
        out.push({ x: w.x, y: w.y, nx: n.x, ny: n.y, angle, deaths, d });
      }
    });
  });
  return out;
})();

/** Other public pumps in the district (unnamed; positions illustrative). */
export const OTHER_PUMPS: P[] = [
  { x: 150, y: 160 },
  { x: 760, y: 160 },
  { x: 150, y: 640 },
  { x: 760, y: 640 },
].map((p) => warp(p.x, p.y));

export const PUMP_W = warp(PUMP.x, PUMP.y);
