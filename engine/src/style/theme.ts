/**
 * v2 art direction: theme × aspect are first-class. Every v2 component reads its look from
 * useStage() — never from hardcoded values. Dark and light are art-directed separately
 * (light is a warm paper world with soft tinted shadows, not an inversion of dark).
 *
 * Studio direction (docs/STUDIO_DIRECTION.md) overrides the reference DNA where they conflict:
 * no on-frame citations, fonts chosen per piece from FONT_FAMILIES, colour per meaning, not
 * a fixed accent.
 */
import React, { createContext, useContext } from "react";

export type ThemeName = "dark" | "light";
export type AspectName = "portrait" | "landscape";

export type Meaning = "energy" | "danger" | "ok" | "cold" | "brand";

export type Theme = {
  name: ThemeName;
  ground: string; // base background
  groundDeep: string; // gradient far stop
  surface: string; // cards / panels
  surfaceRaised: string;
  hairline: string; // 1 px strokes
  text: string;
  textMuted: string;
  textFaint: string;
  keyLight: string; // colour of the top key light wash
  keyLightStrength: number; // 0..1
  shadowRgb: string; // "r,g,b" of shadows (tinted, never pure black on light)
  ambientShadowOpacity: number;
  contactShadowOpacity: number;
  grainOpacity: number;
  meaning: Record<Meaning, string>;
  box: { stroke: string; fill: string; handle: string }; // caption keyword selection box
  meaningBox: (m: Meaning) => { stroke: string; fill: string };
};

const mkBox = (stroke: string, fill: string) => ({ stroke, fill });

export const THEMES: Record<ThemeName, Theme> = {
  dark: {
    name: "dark",
    ground: "#0B0C0F",
    groundDeep: "#050608",
    surface: "#14161A",
    surfaceRaised: "#1C1F24",
    hairline: "rgba(255,255,255,0.09)",
    text: "#F3F4F6",
    textMuted: "#8D929B",
    textFaint: "#5A5F68",
    keyLight: "#9DB4FF",
    keyLightStrength: 0.14,
    shadowRgb: "0,0,0",
    ambientShadowOpacity: 0.55,
    contactShadowOpacity: 0.7,
    grainOpacity: 0.05,
    meaning: { energy: "#F5B841", danger: "#FF5A5F", ok: "#3DD68C", cold: "#7CC4FF", brand: "#8B7CFF" },
    box: { stroke: "#5B8DEF", fill: "#0F1A2E", handle: "#FFFFFF" },
    meaningBox: (m) =>
      ({
        energy: mkBox("#F5B841", "#2A1E06"),
        danger: mkBox("#FF5A5F", "#2C0B0D"),
        ok: mkBox("#3DD68C", "#0A2416"),
        cold: mkBox("#7CC4FF", "#0B1C2C"),
        brand: mkBox("#8B7CFF", "#17132E"),
      })[m],
  },
  light: {
    name: "light",
    ground: "#F2F0EB",
    groundDeep: "#E4E0D8",
    surface: "#FFFFFF",
    surfaceRaised: "#FFFFFF",
    hairline: "rgba(28,24,18,0.10)",
    text: "#15171B",
    textMuted: "#6A6F78",
    textFaint: "#A3A6AC",
    keyLight: "#FFFFFF",
    keyLightStrength: 0.65,
    shadowRgb: "58,48,34",
    ambientShadowOpacity: 0.16,
    contactShadowOpacity: 0.32,
    grainOpacity: 0.035,
    meaning: { energy: "#8C5800", danger: "#C42A30", ok: "#0E7F4E", cold: "#2367BF", brand: "#5B4BE0" }, // ≥4.5:1 on #F2F0EB for small text
    box: { stroke: "#3B6FE0", fill: "#E5EDFF", handle: "#FFFFFF" },
    meaningBox: (m) =>
      ({
        energy: mkBox("#C98A12", "#FCEFD3"),
        danger: mkBox("#D2363C", "#FBE3E3"),
        ok: mkBox("#13905A", "#DDF3E8"),
        cold: mkBox("#2E78D2", "#E1EEFB"),
        brand: mkBox("#5B4BE0", "#E9E6FD"),
      })[m],
  },
};

export type AspectSpec = {
  name: AspectName;
  W: number;
  H: number;
  /** text-safe rectangle (platform UI overlays avoided) */
  safe: { x0: number; y0: number; x1: number; y1: number };
  caption: { centerY: number; fontSize: number; lineHeight: number; maxWidth: number };
  /** main stage rectangle for the hero */
  stage: { x0: number; y0: number; x1: number; y1: number };
  /** px per "unit" — scale factor for objects designed at portrait width 1080 */
  unit: number;
};

export const ASPECTS: Record<AspectName, AspectSpec> = {
  portrait: {
    name: "portrait",
    W: 1080,
    H: 1920,
    safe: { x0: 60, y0: 200, x1: 940, y1: 1540 }, // IG right button column + bottom bar
    caption: { centerY: 330, fontSize: 64, lineHeight: 80, maxWidth: 900 },
    stage: { x0: 60, y0: 520, x1: 1020, y1: 1500 },
    unit: 1,
  },
  landscape: {
    name: "landscape",
    W: 1920,
    H: 1080,
    safe: { x0: 120, y0: 70, x1: 1800, y1: 990 },
    caption: { centerY: 960, fontSize: 50, lineHeight: 64, maxWidth: 1400 },
    stage: { x0: 160, y0: 90, x1: 1760, y1: 880 },
    unit: 0.82,
  },
};

/** Fonts are chosen per piece from this vetted OFL shortlist (bundled in public/fonts). */
export const FONT_FAMILIES = {
  "Instrument Sans": { weights: [400, 500, 600, 700], file: "instrument-sans", feel: "calm, precise, editorial product" },
  Geist: { weights: [400, 500, 600, 700, 800], file: "geist", feel: "technical, neutral, developer tools" },
  Manrope: { weights: [400, 500, 600, 700, 800], file: "manrope", feel: "friendly geometric, consumer apps" },
  "Schibsted Grotesk": { weights: [400, 500, 600, 700, 800], file: "schibsted-grotesk", feel: "newsy, confident, explainers" },
  "Bricolage Grotesque": { weights: [400, 500, 600, 700, 800], file: "bricolage-grotesque", feel: "characterful, playful headlines" },
  "Funnel Display": { weights: [400, 500, 600, 700, 800], file: "funnel-display", feel: "bold display, hooks and numbers" },
  "Geist Mono": { weights: [400, 500, 600, 700, 800], file: "geist-mono", feel: "machine-true readouts, code, specs" },
  "Instrument Serif": { weights: [400], file: "instrument-serif", feel: "editorial serif (also italic): documentary, cinematic, premium titles, quotes" },
  "Barlow Condensed": { weights: [400, 500, 600, 700, 800], file: "barlow-condensed", feel: "condensed: sport, news, data-dense labels, tall impact headlines" },
} as const;
export type FontFamily = keyof typeof FONT_FAMILIES;

export type TypeSet = { display: FontFamily; text: FontFamily; mono: FontFamily };

export type Stage = { theme: Theme; aspect: AspectSpec; type: TypeSet; isPortrait: boolean };

const StageCtx = createContext<Stage | null>(null);

export const StageProvider: React.FC<{ theme: ThemeName; aspect: AspectName; type: TypeSet; children: React.ReactNode }> = ({ theme, aspect, type, children }) =>
  React.createElement(
    StageCtx.Provider,
    { value: { theme: THEMES[theme], aspect: ASPECTS[aspect], type, isPortrait: aspect === "portrait" } },
    children,
  );

export const useStage = (): Stage => {
  const s = useContext(StageCtx);
  if (!s) throw new Error("useStage() used outside <StageProvider>");
  return s;
};

/** Pick a value per aspect: pa({portrait: x, landscape: y}) */
export const per = <T,>(aspect: AspectName, v: Record<AspectName, T>) => v[aspect];

/** Standard props every v2 composition takes, so one project renders 4 variants. */
export type VariantProps = { theme: ThemeName; aspect: AspectName };
