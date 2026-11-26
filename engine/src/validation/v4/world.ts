/**
 * Validation 04 (science: why the sky is blue), scenes 7–8 world model. Pure data + physics, no React.
 *
 * Geometry is composed per aspect (never a crop): a curved Earth, an atmosphere shell drawn thicker than real
 * (cross-section convention), the observer ("you") on the surface, the noon sun overhead and the sunset sun on
 * the horizon tangent. Light is a bundle of five strands whose drawn spacing is proportional to the real
 * wavelength; attenuation along a path follows Rayleigh's 1/λ⁴ law.
 */
import type { AspectName, Meaning, Theme } from "../../style/theme";
import { rand } from "../../lib/motion";

export type P = { x: number; y: number };

// ---------------------------------------------------------------- spectrum (colour comes from theme tokens)
/** Five representative visible wavelengths (nm), each carried by a theme meaning colour. */
export const STRANDS: { nm: number; meaning: Meaning }[] = [
  { nm: 410, meaning: "brand" }, // violet
  { nm: 450, meaning: "cold" }, // blue
  { nm: 530, meaning: "ok" }, // green
  { nm: 580, meaning: "energy" }, // yellow-orange
  { nm: 680, meaning: "danger" }, // red
];

/** Strand colour. Dark: the meaning colour. Light: the meaning box stroke (the brighter graphic tone of the same token family). */
export const strandColor = (theme: Theme, m: Meaning) => (theme.name === "dark" ? theme.meaning[m] : theme.meaningBox(m).stroke);

/** Rayleigh scattering strength relative to red (680 nm): (680/λ)⁴. 450 nm → 5.2. */
export const rayleigh = (nm: number) => Math.pow(680 / nm, 4);

/**
 * Optical depth of the whole drawn sunset path for red light. Chosen so red keeps ~37 % at the observer;
 * the other colours follow from 1/λ⁴ (yellow ~15 %, green ~7 %, blue ~0.5 %, violet ~0.05 %). The ratios are
 * honest; the absolute dimming is scaled to the drawn (not-to-scale) path.
 */
export const TAU_RED = 1.0;
/** Transmission of strand `nm` after fraction `s` (0..1) of the in-air sunset path. */
export const transmission = (nm: number, s: number) => Math.exp(-TAU_RED * rayleigh(nm) * Math.max(0, s));

/** Sunlight carries less violet than blue (solar spectrum + high absorption), so violet scatter events are rarer. */
const SOURCE_WEIGHT = [0.55, 1, 1, 1, 1];

// ---------------------------------------------------------------- per-aspect layout
export type World = {
  O: P; // observer on the surface
  C: P; // Earth centre
  R: number; // Earth radius px
  h: number; // atmosphere thickness px (exaggerated)
  sunNoon: P;
  sunSet: P;
  sunR: number;
  lane: number; // perpendicular spacing between strands
  amp: number; // wave amplitude
  pxPerNm: number; // drawn wavelength = nm × pxPerNm
  stroke: number;
  molecules: number;
  headline: { x: number; y: number; w: number; size: number };
  noonBracketDx: number; // perpendicular offset of the noon bracket (px, − = left)
  setBracketDy: number; // offset of the sunset bracket (px, − = above)
  cam: { lean: { x: number; z: number }; push: { x: number; y: number; z: number } };
};

export const WORLDS: Record<AspectName, World> = {
  landscape: {
    O: { x: 470, y: 720 }, C: { x: 470, y: 2220 }, R: 1500, h: 240,
    sunNoon: { x: 470, y: 176 }, sunSet: { x: 1650, y: 720 }, sunR: 44,
    lane: 11, amp: 5, pxPerNm: 0.075, stroke: 2.6, molecules: 230,
    headline: { x: 120, y: 836, w: 1000, size: 54 },
    noonBracketDx: -46, setBracketDy: -42,
    cam: { lean: { x: 50, z: 30 }, push: { x: -40, y: 10, z: 120 } },
  },
  portrait: {
    // portrait uses its height: the sun's arc fills the sky, the headline sits on the ground under "you"
    O: { x: 170, y: 1080 }, C: { x: 170, y: 2380 }, R: 1300, h: 170,
    sunNoon: { x: 170, y: 420 }, sunSet: { x: 936, y: 1080 }, sunR: 38,
    lane: 12, amp: 5.5, pxPerNm: 0.075, stroke: 2.8, molecules: 160,
    headline: { x: 60, y: 1300, w: 880, size: 70 },
    noonBracketDx: -42, setBracketDy: -40,
    cam: { lean: { x: 30, z: 30 }, push: { x: 20, y: 20, z: 110 } },
  },
};

/** Where the horizontal (sunset) ray from the observer leaves the atmosphere. */
export const shellExit = (w: World): P => ({ x: w.O.x + Math.sqrt((w.R + w.h) ** 2 - w.R ** 2), y: w.O.y });
/** Top of the atmosphere straight above the observer (where the noon ray enters). */
export const shellTop = (w: World): P => ({ x: w.O.x, y: w.O.y - w.h });

/** The sun's arc from noon to sunset: an eased quarter-ellipse around the observer (p 0..1). */
export const sunOnArc = (w: World, p: number): P => {
  const a = w.sunSet.x - w.O.x, b = w.O.y - w.sunNoon.y;
  const th = (p * Math.PI) / 2;
  return { x: w.O.x + a * Math.sin(th), y: w.O.y - b * Math.cos(th) };
};

// ---------------------------------------------------------------- molecules (seeded, denser near the ground)
export type Molecule = P & { r: number; o: number; seed: number };
export const makeMolecules = (w: World, W: number, H: number): Molecule[] => {
  const out: Molecule[] = [];
  for (let i = 0; out.length < w.molecules && i < w.molecules * 12; i++) {
    const phi = -1.2 + 2.6 * rand(i * 3 + 1);
    // density falls with height: bias the radius toward the surface
    const u = Math.pow(rand(i * 3 + 2), 1.7);
    const r = w.R + 7 + (w.h - 12) * u;
    const x = w.C.x + r * Math.sin(phi), y = w.C.y - r * Math.cos(phi);
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    out.push({ x, y, r: 2 + 2.2 * rand(i * 7 + 5), o: 0.3 + 0.4 * rand(i * 5 + 9), seed: i });
  }
  return out;
};

// ---------------------------------------------------------------- scatter events
export type Burst = P & { fire: number; strand: number; amp: number; seed: number; beamAngle: number };

/** Pick a strand for a scatter event at path fraction s: weight = source × 1/λ⁴ × light still left. */
export const pickStrand = (s: number, u: number) => {
  const w = STRANDS.map((st, i) => SOURCE_WEIGHT[i] * rayleigh(st.nm) * transmission(st.nm, s));
  const sum = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < w.length; i++) {
    acc += w[i] / sum;
    if (u <= acc) return i;
  }
  return w.length - 1;
};
