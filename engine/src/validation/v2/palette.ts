/**
 * Colours for the lighthouse world, derived only from theme tokens (theme.ts). Nothing here holds a
 * colour of its own: every value is a mix of ground / groundDeep / text / keyLight / shadowRgb and the
 * two meaning colours this piece uses (energy = the lamp's light, cold = the sea and rest).
 *
 * Dark: a cold night; the warm-white beam is added light. Light: an ink-wash night on paper; the beam
 * is the paper showing through the wash. Both are art-directed here, not inverted.
 */
import type { Theme } from "../../style/theme";
import { clamp01, mix } from "../../lib/motion";

type RGB = [number, number, number];

const parse = (c: string): RGB => {
  const h = c.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(h)) return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
  const m = h.match(/(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)/);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  throw new Error(`palette: cannot parse colour "${c}"`);
};

const hex = (rgb: RGB) => `#${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;

/** Linear mix of two token colours (p = 0 → a, 1 → b). */
export const mixC = (a: string, b: string, p: number) => {
  const A = parse(a), B = parse(b), k = clamp01(p);
  return hex([mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k)]);
};

/** Token colour with alpha. */
export const rgba = (c: string, a: number) => {
  const [r, g, b] = parse(c);
  return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${clamp01(a).toFixed(4)})`;
};

export type Pal = {
  skyTop: string; skyMid: string; skyHorizon: string; haze: string;
  seaFar: string; seaNear: string;
  silhouette: string; window: string; rim: string; rimAlpha: number;
  beam: string; beamCore: number; beamFlank: number; beamBlend: "screen" | "normal";
  lampOff: string;
  wave: string; dawnGlow: string;
  text: string; textBase: number; textHeld: number;
  /** the machine clock: muted, but readable on this theme's night */
  stamp: string;
};

/** World colours at a given dawn amount (0 night … 1 morning). */
export const palette = (theme: Theme, dawn: number): Pal => {
  const { ground, groundDeep, text, keyLight } = theme;
  const { energy, cold } = theme.meaning;
  const shade = mixC(groundDeep, `rgb(${theme.shadowRgb})`, 0.45);
  const d = clamp01(dawn);
  if (theme.name === "dark") {
    const skyHorizon = mixC(mixC(groundDeep, cold, mix(0.14, 0.5, d)), energy, 0.1 * d);
    const silhouette = mixC(shade, cold, 0.05 * d);
    return {
      skyTop: mixC(groundDeep, cold, mix(0.025, 0.2, d)),
      skyMid: mixC(groundDeep, cold, mix(0.06, 0.32, d)),
      skyHorizon,
      haze: mixC(groundDeep, cold, mix(0.22, 0.55, d)),
      seaFar: mixC(groundDeep, cold, mix(0.09, 0.34, d)),
      seaNear: mixC(groundDeep, cold, mix(0.025, 0.2, d)),
      silhouette,
      window: mixC(silhouette, skyHorizon, 0.35),
      rim: mixC(keyLight, mixC(cold, text, 0.5), d),
      rimAlpha: mix(0.12, 0.2, d),
      beam: mixC(energy, text, 0.55),
      beamCore: 0.3,
      beamFlank: 0.09,
      beamBlend: "screen",
      lampOff: mixC(shade, cold, 0.12),
      wave: text,
      dawnGlow: mixC(mixC(cold, text, 0.55), energy, 0.28),
      text,
      textBase: 0.1,
      textHeld: 0.72,
      stamp: theme.textMuted,
    };
  }
  // light: cold-tinted ink washes on warm paper
  const ink = mixC(text, cold, 0.35);
  const dawnSea = mixC(cold, text, 0.28);
  const skyHorizon = mixC(mixC(ground, ink, mix(0.34, 0, d)), energy, 0.07 * d);
  const silhouette = mixC(text, ink, 0.25);
  return {
    skyTop: mixC(ground, ink, mix(0.6, 0.06, d)),
    skyMid: mixC(ground, ink, mix(0.5, 0.03, d)),
    skyHorizon,
    haze: mixC(ground, ink, mix(0.24, 0, d)),
    seaFar: mixC(mixC(ground, ink, 0.68), mixC(ground, dawnSea, 0.66), d),
    seaNear: mixC(mixC(ground, ink, 0.8), mixC(ground, dawnSea, 0.86), d),
    silhouette,
    window: mixC(silhouette, ground, 0.22),
    rim: ground,
    rimAlpha: mix(0.08, 0.16, d),
    beam: mixC(ground, energy, 0.06),
    beamCore: 0.9,
    beamFlank: 0.34,
    beamBlend: "normal",
    lampOff: mixC(silhouette, ground, 0.3),
    wave: ground,
    dawnGlow: mixC(ground, energy, 0.3),
    text,
    textBase: 0.14,
    textHeld: 0.8,
    stamp: text,
  };
};
