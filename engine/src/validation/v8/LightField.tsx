/**
 * The field of lights. Every light drawn here is part of the budget: no ambient particles,
 * no decorative glow (a light that isn't counted would break the piece's one rule).
 *
 * Dark: emissive points (core = text token, halo = the room's key-light token).
 * Light: the same quantity read as ink presence on paper (core = text token, a tight bleed in the
 * theme's warm shadow tint). Light-on-paper can't glow (U-FX-LIGHT-MASK-REVEAL lists bright
 * grounds as unsuitable), so the light theme is art-directed as ink, not inverted. A white
 * "lit paper" pool was tried and dropped: it banded on the paper.
 */
import React from "react";
import { useStage } from "../../style/theme";
import { CHOSEN, N, motePos, type Pt, type Schedule } from "./field";
import { rgba } from "./color";

const look = (dark: boolean) =>
  dark
    ? { coreR: 7, haloR: 78, haloA: 0.17, haloMax: 0.6, bloomR: 250, bloomA: 0.036, bloomMax: 0.19 }
    : { coreR: 7, haloR: 44, haloA: 0.1, haloMax: 0.3, bloomR: 140, bloomA: 0.005, bloomMax: 0.02 };

/** Gaussian-like falloff (no visible disc edge): light, not a sticker. */
const soft = (token: string, a: number) =>
  `radial-gradient(closest-side, ${rgba(token, a)} 0%, ${rgba(token, a * 0.62)} 18%, ${rgba(token, a * 0.3)} 38%, ${rgba(token, a * 0.11)} 60%, ${rgba(token, a * 0.03)} 80%, ${rgba(token, 0)} 100%)`;

const Orb: React.FC<{ p: Pt; e: number; blur: number; breathe: number }> = ({ p, e, blur, breathe }) => {
  const { theme, aspect } = useStage();
  if (e <= 0.002) return null;
  const dark = theme.name === "dark";
  const L = look(dark);
  const u = aspect.name === "portrait" ? 1 : 1.12;
  const r = Math.sqrt(e) * breathe; // area ∝ light
  const halo = dark ? theme.keyLight : theme.shadowRgb;
  const coreA = e >= 1 ? 1 : 0.3 + 0.7 * Math.pow(e, 0.7);
  const rc = Math.max(1.6, L.coreR * u * r);
  const rh = L.haloR * u * r;
  const rb = L.bloomR * u * r;
  const disc = (rad: number, bg: string): React.CSSProperties => ({
    position: "absolute", left: -rad, top: -rad, width: rad * 2, height: rad * 2, borderRadius: "50%", background: bg,
  });
  return (
    <div style={{ position: "absolute", left: p.x, top: p.y, width: 0, height: 0, filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
      <div style={disc(rb, soft(halo, Math.min(L.bloomMax, L.bloomA * e)))} />
      <div style={disc(rh, soft(halo, Math.min(L.haloMax, L.haloA * e)))} />
      <div style={disc(rc * 1.9, `radial-gradient(closest-side, ${rgba(theme.text, coreA)} 0%, ${rgba(theme.text, coreA)} 46%, ${rgba(theme.text, coreA * 0.35)} 70%, ${rgba(theme.text, 0)} 100%)`)} />
    </div>
  );
};

export const LightField: React.FC<{
  f: number; pts: Pt[]; shares: number[]; sch: Schedule; defocus: number; breathe: number;
}> = ({ f, pts, shares, sch, defocus, breathe }) => {
  const { theme, aspect } = useStage();
  const u = aspect.name === "portrait" ? 1 : 1.12;
  const dark = theme.name === "dark";
  return (
    <>
      {pts.map((p, i) => (
        <Orb key={i} p={p} e={shares[i] * N} blur={i === CHOSEN ? 0 : defocus} breathe={i === CHOSEN ? breathe : 1} />
      ))}
      {sch.motes.map((m, k) =>
        // a mote plus a dense trail of earlier samples on the same path: they merge into one soft
        // streak (a thread of light), never a dotted line
        Array.from({ length: 8 }, (_, g) => {
          const q = motePos(f - g * 0.45, m, pts);
          if (!q) return null;
          const head = Math.pow(Math.sin(Math.PI * Math.min(1, q.life * 1.1)), 1.2);
          // on paper a heavy head reads as an ink tadpole, so the light theme draws an even streak
          const a = head * (g === 0 ? (dark ? 0.8 : 0.4) : (dark ? 0.42 : 0.3) * (1 - g / 10));
          const rad = (4.2 + 1.2 * (1 - q.life)) * u * (1 - g * 0.07);
          return (
            <div key={`m${k}-${g}`} style={{
              position: "absolute", left: q.x - rad * 2, top: q.y - rad * 2, width: rad * 4, height: rad * 4, borderRadius: "50%",
              background: `radial-gradient(closest-side, ${rgba(theme.text, a)} 0%, ${rgba(theme.text, a * 0.45)} 40%, ${rgba(theme.text, 0)} 100%)`,
            }} />
          );
        }),
      )}
    </>
  );
};
