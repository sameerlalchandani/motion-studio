/**
 * ComparisonSplit: A vs B as two cards side by side. Titles and rows rise out of their baselines
 * (MaskRise), an optional headline number counts up per side, and timed highlights move emphasis:
 * the chosen side lifts and takes its meaning colour while the other steps back; a row highlight
 * wipes a meaning bar under that row.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { C, mix, progress, react } from "../../../lib/motion";
import { MaskRise } from "../../v2/TextFx";
import { shadow } from "../../v2/Environment";
import { Counter } from "./Counter";
import { labelPx, safeSize, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type ComparisonSide = {
  title: string;
  tone?: SeriesTone;
  /** optional headline number for this side */
  value?: { to: number } & NumberFormat;
  rows?: string[];
};

/** At `at`, move emphasis to `side` (and optionally to one of its rows). */
export type ComparisonHighlight = { at: number; side: "a" | "b"; row?: number };

export type ComparisonSplitProps = {
  a: ComparisonSide;
  b: ComparisonSide;
  /** frame side A arrives; side B answers a beat later */
  at: number;
  /** offset of side B in frames (default 6) */
  bDelay?: number;
  highlights?: ComparisonHighlight[];
  width?: number;
  /** card height px (default: fits the content) */
  height?: number;
  /** centre word between the cards (default "vs"); empty string hides it */
  divider?: string;
};

type Emph = { a: number; b: number; rowA: number[]; rowB: number[] };

/** Sequentially blended emphasis state at `frame` (pure). */
const emphasisAt = (frame: number, hs: ComparisonHighlight[], nA: number, nB: number): Emph => {
  let e: Emph = { a: 0, b: 0, rowA: Array(nA).fill(0), rowB: Array(nB).fill(0) };
  for (const h of [...hs].sort((x, y) => x.at - y.at)) {
    const p = progress(frame, h.at, 10, C.whip);
    if (p <= 0) break;
    const ra = Array(nA).fill(0), rb = Array(nB).fill(0);
    if (h.row !== undefined) (h.side === "a" ? ra : rb)[h.row] = 1;
    e = {
      a: mix(e.a, h.side === "a" ? 1 : -1, p),
      b: mix(e.b, h.side === "b" ? 1 : -1, p),
      rowA: e.rowA.map((v, i) => mix(v, ra[i], p)),
      rowB: e.rowB.map((v, i) => mix(v, rb[i], p)),
    };
  }
  return e;
};

/** Two-column comparison with timed emphasis. */
export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({ a, b, at, bDelay = 6, highlights = [], width, height, divider = "vs" }) => {
  const frame = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const lab = labelPx(aspect);
  const titlePx = Math.round(lab * 1.5);
  const gapX = lab * (divider ? 3.2 : 1.2);
  const colW = (W - gapX) / 2;
  const nA = a.rows?.length ?? 0, nB = b.rows?.length ?? 0;
  const e = emphasisAt(frame, highlights, nA, nB);
  const pad = lab * 1.1;

  const column = (side: ComparisonSide, key: "a" | "b", start: number) => {
    if (frame < start) return null;
    const em = key === "a" ? e.a : e.b; // -1 stepped back … 0 neutral … 1 chosen
    const rowsE = key === "a" ? e.rowA : e.rowB;
    const tone = toneColor(theme, side.tone);
    const lift = Math.max(0, em);
    const enter = progress(frame, start, 16, C.land);
    return (
      <div
        style={{
          position: "relative", width: colW, height, boxSizing: "border-box", padding: pad, borderRadius: lab * 0.8,
          background: theme.surface, border: `2px solid ${theme.hairline}`,
          boxShadow: shadow(theme, mix(10, 30, lift)),
          transform: `translateY(${mix(lab * 1.2, 0, enter) - lift * lab * 0.35}px)`,
          opacity: mix(1, 0.45, Math.max(0, -em)),
          display: "flex", flexDirection: "column", gap: lab * 0.7, overflow: "hidden",
        }}
      >
        {/* meaning edge: a top bar that wipes across as this side is chosen */}
        <div style={{ position: "absolute", left: 0, top: 0, height: lab * 0.22, width: `${lift * 100}%`, background: tone }} />
        <div style={{ display: "flex", alignItems: "center", gap: lab * 0.45 }}>
          <span style={{ width: lab * 0.42, height: lab * 0.42, borderRadius: lab, background: tone, flex: "none" }} />
          <MaskRise at={start} text={side.title} style={{ fontFamily: type.display, fontWeight: 600, fontSize: titlePx, color: theme.text, lineHeight: 1.15 }} />
        </div>
        {side.value ? (
          <Counter at={start + 4} to={side.value.to} decimals={side.value.decimals} prefix={side.value.prefix} suffix={side.value.suffix}
            size={Math.round(lab * 2.6)} tone={lift > 0.5 ? side.tone : undefined} dur={30} />
        ) : null}
        <div style={{ height: 2, background: theme.hairline }} />
        {side.rows?.map((r, i) => {
          const re = rowsE[i] ?? 0;
          return (
            <div key={i} style={{ position: "relative", paddingBottom: lab * 0.25, minHeight: lab * 1.25 }}>
              <MaskRise at={start + 10 + react(i, 1.6)} text={r} durFrames={14}
                style={{ fontSize: lab, lineHeight: 1.25, color: re > 0.5 ? theme.text : theme.textMuted, fontWeight: re > 0.5 ? 600 : 400 }} />
              <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${re * 100}%`, background: tone, borderRadius: 4 }} />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ position: "relative", width: W, display: "flex", alignItems: "stretch", fontFamily: type.text }}>
      {column(a, "a", at) ?? <div style={{ width: colW }} />}
      <div style={{ width: gapX, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.mono, fontSize: lab, color: theme.textFaint }}>
        {divider && frame >= at + bDelay ? divider : null}
      </div>
      {column(b, "b", at + bDelay) ?? <div style={{ width: colW }} />}
    </div>
  );
};
