/**
 * StatBlock: a number that matters. Big mono tabular figure in a meaning colour, the unit smaller and
 * muted, a caption under it. The figure rises out of its mask and counts to its value, either as a
 * mechanical odometer roll (each digit column rolls, higher places carry only on rollover) or as a
 * plain live count. Also exports the counting maths for other components (UICard metric etc.).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, clamp01, exitDur, mix, progress, react, type Ease } from "../../../lib/motion";
import { MaskRise } from "../../v2/TextFx";

/** Value counted from `from` to `to` over [at, at+durFrames]. */
export const countAt = (frame: number, at: number, durFrames: number, from: number, to: number, ease: Ease = C.land) =>
  mix(from, to, progress(frame, at, durFrames, ease));

/** Fixed decimals with optional thousands grouping ("1,250.5"). */
export const formatNumber = (v: number, decimals = 0, group = true) => {
  const s = Math.abs(v).toFixed(decimals);
  const [int, dec] = s.split(".");
  const g = group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : int;
  return `${v < 0 && Number(s) !== 0 ? "−" : ""}${g}${dec ? `.${dec}` : ""}`;
};

/** Continuous odometer position (0..10) of decimal place `p` for a non-negative continuous integer value V. */
const placePos = (V: number, p: number) => {
  if (p === 0) return ((V % 10) + 10) % 10;
  const P = Math.pow(10, p);
  const whole = Math.floor(V / P);
  const lower = V - whole * P;
  return (whole % 10) + clamp01(lower - (P - 1));
};

/** Mono punctuation is a full cell wide; tuck it in so "1,250" and "3.40" read as one figure. */
const PUNCT: React.CSSProperties = { display: "inline-block", margin: "0 -0.17em" };

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const CELL = 1.1; // em

const RollDigit: React.FC<{ pos: number }> = ({ pos }) => (
  <span style={{ display: "inline-block", height: `${CELL}em`, overflow: "hidden" }}>
    <span style={{ display: "flex", flexDirection: "column", transform: `translateY(${-pos * CELL}em)` }}>
      {DIGITS.map((d, i) => (
        <span key={i} style={{ height: `${CELL}em`, lineHeight: `${CELL}em` }}>{d}</span>
      ))}
    </span>
  </span>
);

export type StatBlockProps = {
  /** frame the figure rises and starts counting */
  at: number;
  value: number;
  /** count start value (default 0) */
  from?: number;
  decimals?: number;
  unit?: string;
  prefix?: string;
  caption?: string;
  /** "roll": odometer digit columns (non-negative values); "count": live tabular count */
  mode?: "roll" | "count";
  /** count duration in frames */
  durFrames?: number;
  ease?: Ease;
  /** figure colour; omit for the text colour */
  meaning?: Meaning;
  /** thousands separators */
  group?: boolean;
  /** roll mode: places the value hasn't reached yet show as faint zeros ("meter") or stay blank */
  leading?: "faint" | "hide";
  /** figure size px (default 180 × unit) */
  fontSize?: number;
  /** "mono" (machine-true readout, default) or "display" */
  face?: "mono" | "display";
  align?: "left" | "center" | "right";
  /** frame the block leaves (figure drops back into its mask, caption cuts); omit to hold */
  outAt?: number;
  style?: React.CSSProperties;
};

/** Big number + unit + caption with an odometer roll or live count. */
export const StatBlock: React.FC<StatBlockProps> = ({
  at, value, from = 0, decimals = 0, unit, prefix, caption, mode = "roll", durFrames = 40, ease = C.land, meaning, group = true,
  leading = "faint", fontSize, face = "mono", align = "left", outAt, style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  if (f < at) return null;
  const size = fontSize ?? Math.round(180 * aspect.unit);
  const out = outAt === undefined ? 0 : progress(f, outAt, exitDur(size, 1, fps), C.leave);
  if (out >= 1) return null;
  const v = countAt(f, at, durFrames, from, value, ease);
  const rise = mix(105, 0, progress(f, at, 14, C.reveal)) - 110 * out;
  const color = meaning ? theme.meaning[meaning] : theme.text;
  const justify = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";

  let figure: React.ReactNode;
  if (mode === "roll") {
    const scale = Math.pow(10, decimals);
    const V = Math.round(Math.max(0, v) * scale * 1000) / 1000;
    const places = Math.max(String(Math.round(Math.max(Math.abs(from), Math.abs(value)) * scale)).length, decimals + 1);
    const cols: React.ReactNode[] = [];
    for (let p = places - 1; p >= 0; p--) {
      const reached = p <= decimals || V >= Math.pow(10, p) - 0.5;
      const tone = reached ? color : theme.textFaint;
      const hidden = !reached && leading === "hide";
      cols.push(<span key={`d${p}`} style={{ color: tone, opacity: hidden ? 0 : 1 }}><RollDigit pos={placePos(V, p)} /></span>);
      const intPlace = p - decimals;
      if (decimals > 0 && p === decimals) cols.push(<span key="pt" style={{ ...(face === "mono" ? PUNCT : {}), color }}>.</span>);
      else if (group && intPlace > 0 && intPlace % 3 === 0) cols.push(<span key={`g${p}`} style={{ ...(face === "mono" ? PUNCT : {}), color: tone, opacity: hidden ? 0 : 1 }}>,</span>);
    }
    figure = cols;
  } else {
    figure = (
      <span style={{ color }}>
        {[...formatNumber(v, decimals, group)].map((ch, i) => (ch === "," || ch === "." ? <span key={i} style={face === "mono" ? PUNCT : undefined}>{ch}</span> : ch))}
      </span>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: justify, ...style }}>
      <div style={{ overflow: "hidden", paddingTop: "0.04em" }}>
        <div style={{ display: "flex", alignItems: "flex-end", transform: `translateY(${rise}%)`, fontFamily: face === "mono" ? type.mono : type.display, fontWeight: face === "mono" ? 500 : 700, fontSize: size, lineHeight: CELL, letterSpacing: face === "mono" ? "-0.04em" : "-0.02em", fontVariantNumeric: "tabular-nums", whiteSpace: "pre" }}>
          {prefix ? <span style={{ color: theme.textMuted, fontSize: "0.62em", marginRight: "0.06em", paddingBottom: "0.1em" }}>{prefix}</span> : null}
          {figure}
          {unit ? <span style={{ fontFamily: type.text, fontWeight: 500, fontSize: "0.34em", color: theme.textMuted, marginLeft: "0.28em", paddingBottom: "0.32em", letterSpacing: 0 }}>{unit}</span> : null}
        </div>
      </div>
      {caption && (outAt === undefined || f < outAt) ? (
        <MaskRise at={at + react(3, 1, fps)} text={caption} durFrames={14} style={{ fontFamily: type.text, fontWeight: 400, fontSize: 34 * aspect.unit, lineHeight: 1.3, color: theme.textMuted, marginTop: 14 * aspect.unit, justifyContent: justify }} />
      ) : null}
    </div>
  );
};
