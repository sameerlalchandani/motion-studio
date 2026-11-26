/**
 * Per-aspect geometry. Landscape and portrait are composed separately (never a crop): the portrait
 * tower stands farther off (smaller) so its stopped beam can descend to a horizon point inside the
 * narrow frame at a believable angle, and its lines break in two to sit inside the beam's cone.
 */
import type { AspectSpec } from "../../style/theme";

export type TextBlock = { rows: string[]; x: number; cy: number; size: number; lineHeight: number };

export type Geo = {
  W: number; H: number; u: number;
  horizonY: number; waterY: number;
  /** lighthouse base (centre at the waterline) and its height */
  bx: number; Ht: number;
  lamp: { x: number; y: number };
  /** beam: max projected length, base half-angle (deg), base downward tilt and extra tilt when receding */
  Lmax: number; hwBase: number; tiltBase: number; tiltMax: number;
  /** horizon point the beam stops on (the handoff) */
  glow: { x: number; y: number };
  line1: TextBlock; line5: TextBlock;
  stamp: { x: number; y: number; size: number };
  /** anchored close framing for the S3→S4 cut (camera zoom %) */
  anchorZoom: number;
};

/** Height of the lamp above the waterline, in tower heights (matches the SVG in World.tsx). */
export const LAMP_K = 0.79;

export const geometry = (a: AspectSpec): Geo => {
  const { W, H, unit: u } = a;
  const portrait = a.name === "portrait";
  const horizonY = H * (portrait ? 0.62 : 0.62);
  const waterY = horizonY + H * (portrait ? 0.02 : 0.05);
  const bx = W * 0.24;
  const Ht = H * (portrait ? 0.22 : 0.46);
  const lamp = { x: bx, y: waterY - LAMP_K * Ht };
  const glow = { x: W * (portrait ? 0.86 : 0.8), y: horizonY };
  const tiltBase = 1.5;
  const tiltGlow = (Math.atan2(glow.y - lamp.y, glow.x - lamp.x) * 180) / Math.PI;
  const tiltMax = (tiltGlow - tiltBase) / Math.SQRT1_2; // reaches the glow point at φ = 3π/4 (c = −0.707)
  const size = portrait ? 76 : 108 * u;
  const lh = 1.12;
  const x = W * (portrait ? 0.42 : 0.42);
  const cy = lamp.y + (portrait ? 14 : 18) * u;
  return {
    W, H, u, horizonY, waterY, bx, Ht, lamp,
    Lmax: W * (portrait ? 1.2 : 1.25),
    hwBase: portrait ? 8 : 4.5,
    tiltBase, tiltMax, glow,
    line1: { rows: portrait ? ["The light", "still turns."] : ["The light still turns."], x, cy, size, lineHeight: lh },
    line5: { rows: portrait ? ["Now the sea", "is only the sea."] : ["Now the sea is only the sea."], x: portrait ? x : W * 0.38, cy, size, lineHeight: lh },
    stamp: { x: a.safe.x0 + (portrait ? 12 : 0), y: a.safe.y0 + (portrait ? 30 : 20), size: Math.max(26, Math.round(32 * u)) },
    anchorZoom: 70,
  };
};

/** Camera position (ParallaxLayers rig x/y) that puts the lamp at `toward` of the way to frame centre at zoom s. */
export const anchorRig = (g: Geo, toward = 0.6) => {
  const s = 1 + g.anchorZoom / 100;
  const cx = g.W / 2, cy = g.H / 2;
  const tx = g.lamp.x + (cx - g.lamp.x) * toward, ty = g.lamp.y + (cy - g.lamp.y) * toward;
  return { x: cx + s * (g.lamp.x - cx) - tx, y: cy + s * (g.lamp.y - cy) - ty, z: g.anchorZoom };
};
