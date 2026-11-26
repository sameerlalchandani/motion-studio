/**
 * Validation 01 (passkeys): the metaphor objects. Local to this test. They are candidates for the
 * library only if the full piece proves them (see report.md).
 *
 * Private key = a solid SEAL with a seeded, toothed edge. Public key = the outline STENCIL of the exact
 * same edge. Signing = the seal's IMPRINT on the challenge card. All three come from one sealGeometry()
 * so the fit is exact by construction, not by eye.
 *
 * Everything reads useStage(): no colour, font or size literals beyond geometry ratios.
 */
import React, { useId } from "react";
import { useStage } from "../../style/theme";
import { shadow } from "../../components/v2/Environment";
import { alpha, labelPx } from "../../components/library/data";
import { rand } from "../../lib/motion";

// ---------------------------------------------------------------- geometry
export type SealGeometry = { d: string; ring: number };

/**
 * Wax-seal outline of diameter D centred on (D/2, D/2): an uneven, lobed edge (three seeded harmonics),
 * unique like a key's bitting. Seeded, so the seal, its imprint and its stencil match exactly.
 */
export const sealGeometry = (D: number, seed = 11): SealGeometry => {
  const R = D / 2;
  const ph = [0, 1, 2].map((k) => rand(seed * 7 + k) * Math.PI * 2);
  const raw = (a: number) => 0.06 * Math.sin(9 * a + ph[0]) + 0.035 * Math.sin(4 * a + ph[1]) + 0.02 * Math.sin(15 * a + ph[2]);
  const n = 144;
  const vals = Array.from({ length: n }, (_, i) => raw((i / n) * Math.PI * 2));
  const peak = Math.max(...vals);
  const pts = vals.map((v, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = R * (1 - (peak - v)); // the highest lobe touches D/2
    return `${(R + Math.cos(a) * r).toFixed(2)},${(R + Math.sin(a) * r).toFixed(2)}`;
  });
  return { d: `M${pts.join("L")}Z`, ring: R * 0.52 };
};

// ---------------------------------------------------------------- seal (private key)
/** The solid seal, seen from above. `lift` 0..1 raises its shadow; `tone` is a theme colour. */
export const Seal: React.FC<{ D: number; lift: number; tone: string; seed?: number }> = ({ D, lift, tone, seed }) => {
  const { theme } = useStage();
  const g = sealGeometry(D, seed);
  const id = useId().replace(/:/g, "");
  const elev = 6 + lift * 40;
  const dark = theme.name === "dark";
  return (
    <div style={{ width: D, height: D, borderRadius: "50%", boxShadow: shadow(theme, elev), position: "relative" }}>
      <svg width={D} height={D} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <linearGradient id={`hl${id}`} x1="0.15" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor={theme.keyLight} stopOpacity={dark ? 0.42 : 0.5} />
            <stop offset="0.55" stopColor={theme.keyLight} stopOpacity={0} />
            <stop offset="1" stopColor={`rgb(${theme.shadowRgb})`} stopOpacity={dark ? 0.35 : 0.18} />
          </linearGradient>
        </defs>
        <path d={g.d} fill={tone} />
        <path d={g.d} fill={`url(#hl${id})`} />
        <path d={g.d} fill="none" stroke={`rgba(${theme.shadowRgb},${dark ? 0.45 : 0.22})`} strokeWidth={1.5} />
        {/* raised boss with an engraved ring */}
        <circle cx={D / 2} cy={D / 2} r={g.ring} fill={tone} stroke={alpha(theme.keyLight, dark ? 0.35 : 0.6)} strokeWidth={D * 0.02} />
        <circle cx={D / 2} cy={D / 2} r={g.ring} fill={`url(#hl${id})`} />
      </svg>
    </div>
  );
};

/** The seal's imprint on paper: flat ink of the same outline, marks knocked out. */
export const Imprint: React.FC<{ D: number; ink: string; paper: string; seed?: number }> = ({ D, ink, paper, seed }) => {
  const g = sealGeometry(D, seed);
  return (
    <svg width={D} height={D} style={{ overflow: "visible", display: "block" }}>
      <path d={g.d} fill={ink} />
      <circle cx={D / 2} cy={D / 2} r={g.ring} fill="none" stroke={paper} strokeWidth={D * 0.02} />
    </svg>
  );
};

/** The public key: an outline stencil of the same edge. Lifted, it casts a thin shadow of its own line. */
export const Stencil: React.FC<{ D: number; tone: string; lift: number; seed?: number }> = ({ D, tone, lift, seed }) => {
  const { theme } = useStage();
  const g = sealGeometry(D, seed);
  const sw = Math.max(3, D * 0.035);
  const sh = lift > 0.01 ? `drop-shadow(0px ${(2 + lift * 10).toFixed(1)}px ${(2 + lift * 6).toFixed(1)}px rgba(${theme.shadowRgb},${(theme.contactShadowOpacity * 0.7).toFixed(2)}))` : undefined;
  return (
    <svg width={D} height={D} style={{ overflow: "visible", display: "block", filter: sh }}>
      <path d={g.d} fill="none" stroke={tone} strokeWidth={sw} strokeLinejoin="round" />
      <circle cx={D / 2} cy={D / 2} r={g.ring} fill="none" stroke={tone} strokeWidth={sw * 0.6} />
    </svg>
  );
};

// ---------------------------------------------------------------- set pieces
/** Recessed well the seal lives in (on the phone screen). */
export const SealWell: React.FC<{ D: number }> = ({ D }) => {
  const { theme } = useStage();
  const dark = theme.name === "dark";
  return (
    <div style={{
      width: D, height: D, borderRadius: "50%", background: dark ? theme.groundDeep : theme.groundDeep,
      boxShadow: `inset 0 ${D * 0.04}px ${D * 0.1}px rgba(${theme.shadowRgb},${dark ? 0.8 : 0.22}), inset 0 0 0 1px ${theme.hairline}`,
    }} />
  );
};

/** The tray in the website that stores the public key. */
export const KeyTray: React.FC<{ W: number; H: number }> = ({ W, H }) => {
  const { theme } = useStage();
  return (
    <div style={{
      width: W, height: H, borderRadius: W * 0.14, background: theme.ground,
      boxShadow: `inset 0 ${H * 0.02}px ${H * 0.07}px rgba(${theme.shadowRgb},${theme.name === "dark" ? 0.55 : 0.14}), inset 0 0 0 1px ${theme.hairline}`,
    }} />
  );
};

/** Stage label (sentence case, 26–34 px rule via labelPx). */
export const StageLabel: React.FC<{ text: string; width: number; align?: "left" | "center"; k?: number; style?: React.CSSProperties }> = ({ text, width, align = "center", k = 0.9, style }) => {
  const { theme, type, aspect } = useStage();
  return (
    <div style={{ width, textAlign: align, fontFamily: type.text, fontWeight: 600, fontSize: Math.max(26, labelPx(aspect, k)), color: theme.textMuted, whiteSpace: "nowrap", ...style }}>
      {text}
    </div>
  );
};

/** The challenge card: label, random code, and (once signed) the imprint. */
export const ChallengeCard: React.FC<{
  W: number; H: number; D: number; code: string; codeColor: string; elevation: number;
  imprint: number; imprintInk: string; imprintAt: { x: number; y: number };
}> = ({ W, H, D, code, codeColor, elevation, imprint, imprintInk, imprintAt }) => {
  const { theme, type } = useStage();
  const pad = W * 0.075;
  return (
    <div style={{ position: "relative", width: W, height: H, borderRadius: W * 0.07, background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, boxShadow: shadow(theme, elevation), overflow: "hidden" }}>
      <div style={{ position: "absolute", left: pad, top: pad * 0.8, fontFamily: type.text, fontWeight: 600, fontSize: Math.max(24, W * 0.088), color: theme.textMuted }}>Challenge</div>
      <div style={{ position: "absolute", left: pad, top: pad * 0.8 + W * 0.12, fontFamily: type.mono, fontWeight: 600, fontSize: W * 0.135, letterSpacing: "0.02em", color: codeColor, fontVariantNumeric: "tabular-nums", whiteSpace: "pre" }}>{code}</div>
      {imprint > 0 ? (
        <div style={{ position: "absolute", left: imprintAt.x - D / 2, top: imprintAt.y - D / 2, opacity: imprint }}>
          <Imprint D={D} ink={imprintInk} paper={theme.surfaceRaised} />
        </div>
      ) : null}
    </div>
  );
};

/** The site's sign-in control. `done` 0..1 morphs it into the signed-in pill (width, fill, label). */
export const SignInButton: React.FC<{ W: number; H: number; done: number; okColor: string }> = ({ W, H, done, okColor }) => {
  const { theme, type } = useStage();
  const w = W * (1 + 0.16 * done);
  const signed = done >= 0.5; // label cuts at the midpoint, while the shape is still moving slowly
  const fs = Math.max(26, H * 0.4);
  return (
    <div style={{
      width: w, height: H, borderRadius: H / 2, display: "flex", alignItems: "center", justifyContent: "center", gap: H * 0.16,
      background: signed ? alpha(okColor, theme.name === "dark" ? 0.16 : 0.12) : theme.surfaceRaised,
      border: `${signed ? 2 : 1}px solid ${signed ? okColor : theme.hairline}`, boxShadow: shadow(theme, signed ? 6 : 10),
      fontFamily: type.text, fontWeight: 700, fontSize: fs, color: signed ? okColor : theme.text, whiteSpace: "nowrap",
    }}>
      {signed ? (
        <svg width={fs * 0.9} height={fs * 0.9} viewBox="0 0 24 24" style={{ flex: "none" }}>
          <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={okColor} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      {signed ? "Signed in" : "Sign in"}
    </div>
  );
};
