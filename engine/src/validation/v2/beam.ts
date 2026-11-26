/**
 * The rotating lamp seen from the sea, as pure functions of the frame. Two opposed beams turn about a
 * vertical axis; we see their projection. For beam k at angle φ = θ + kπ: sin φ is its sideways
 * component (projected length and side), cos φ its component toward the lens (flare, brightness).
 * A receding beam converges on the horizon, so its projection tilts down as cos φ goes negative.
 */
import { clamp01 } from "../../lib/motion";
import type { Geo } from "./layout";
import { lampAt, thetaAt } from "./timeline";

export type Beam = {
  /** CSS conic angle of the beam axis (0 = up, clockwise), degrees */
  angle: number;
  /** half-angle of the wedge, degrees */
  hw: number;
  /** visible length px */
  len: number;
  /** intensity 0..1 */
  I: number;
};

const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};
const RAD = Math.PI / 180;

export const beamsAt = (f: number, g: Geo): Beam[] => {
  const th = thetaAt(f);
  const lamp = lampAt(f);
  return [0, 1].map((k) => {
    const phi = th + k * Math.PI;
    const s = Math.sin(phi), c = Math.cos(phi);
    const as = Math.abs(s);
    const tilt = g.tiltBase + Math.max(0, -c) * g.tiltMax;
    const angle = s >= 0 ? 90 + tilt : 270 - tilt;
    const hw = Math.min(28, g.hwBase / Math.pow(Math.max(0.3, as), 0.7));
    const toHorizon = (g.horizonY - g.lamp.y) / Math.max(1e-3, Math.sin(tilt * RAD));
    const len = Math.min(g.Lmax * Math.pow(as, 1.3), toHorizon); // glare + haze shorten a beam that points near the lens
    const I = lamp * (0.55 + 0.45 * Math.max(0, c)) * smooth(as / 0.18);
    return { angle, hw, len, I };
  });
};

/** Lens flare 0..1: high only while a beam faces the lens. */
export const flareAt = (f: number) => {
  const th = thetaAt(f);
  const c = Math.max(Math.cos(th), Math.cos(th + Math.PI), 0);
  return lampAt(f) * Math.pow(c, 8);
};

/** Conic angle (deg, 0 = up, clockwise) of a point seen from the lamp. */
export const conicAngle = (g: Geo, x: number, y: number) => {
  const a = (Math.atan2(x - g.lamp.x, -(y - g.lamp.y)) * 180) / Math.PI;
  return (a + 360) % 360;
};

/** Solid share of the beam's length before it fades out (radial falloff). */
export const SOLID = 0.45;

/** How much of beam `b` falls on point (x, y): 0..1. */
export const coverage = (g: Geo, b: Beam, x: number, y: number) => {
  if (b.I <= 0 || b.len <= 1) return 0;
  const dist = Math.hypot(x - g.lamp.x, y - g.lamp.y);
  let diff = Math.abs(conicAngle(g, x, y) - b.angle) % 360;
  if (diff > 180) diff = 360 - diff;
  const across = smooth(1 - diff / (b.hw * 1.6));
  const along = dist <= b.len * SOLID ? 1 : smooth(1 - (dist - b.len * SOLID) / (b.len * (1 - SOLID)));
  return b.I * across * along;
};
