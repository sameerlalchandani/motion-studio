/**
 * SearchBar: a query typed into a field (UI-PROMPT-TYPING), then a submit press. Placeholder until
 * typing starts, the border takes the meaning colour on focus, text types on with a caret (TextFx
 * TypeOn), and the submit button dips and springs back with a ring on the press frame.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { LIB, mix, progress, springTo } from "../../../lib/motion";
import { TypeOn } from "../../v2/TextFx";
import { panelMotion, type EnterMode } from "./enter";

export type SearchBarProps = {
  /** frame the bar rises in */
  at: number;
  query: string;
  placeholder?: string;
  /** frame typing starts (default at + 12) */
  typeAt?: number;
  framesPerChar?: number;
  /** frame of the submit press (default: typing end + 10) */
  submitAt?: number;
  /** focus border + submit button colour; default brand */
  meaning?: Meaning;
  /** bar width px (default 860 × unit) */
  width?: number;
  outAt?: number;
  enter?: EnterMode;
  style?: React.CSSProperties;
};

/** Frame the default submit press lands on, for syncing a Cursor click. */
export const searchSubmitFrame = (at: number, query: string, typeAt?: number, framesPerChar = 1.6) =>
  Math.round((typeAt ?? at + 12) + query.length * framesPerChar + 10);

/** Search field that types a query with a caret, then presses submit. */
export const SearchBar: React.FC<SearchBarProps> = ({ at, query, placeholder = "Search", typeAt, framesPerChar = 1.6, submitAt, meaning = "brand", width, outAt, enter = "rise", style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const motion = panelMotion(f, at, outAt, 40 * u, fps, enter);
  if (!motion) return null;
  const tAt = typeAt ?? at + 12;
  const sAt = submitAt ?? searchSubmitFrame(at, query, typeAt, framesPerChar);
  const h = 100 * u;
  const btn = 72 * u;
  const color = theme.meaning[meaning];
  const focused = f >= tAt;
  const press = f < sAt ? 1 : f < sAt + 3 ? mix(1, 0.86, (f - sAt) / 3) : springTo(f, sAt + 3, 0.86, 1, { response: 0.3, damping: 0.6 }, fps);
  const ring = progress(f, sAt, 16, LIB["out.cubic"]);
  const textStyle: React.CSSProperties = { fontFamily: type.text, fontWeight: 400, fontSize: 34 * u, color: theme.text, whiteSpace: "pre" };
  return (
    <div style={{ width: width ?? 860 * u, height: h, boxSizing: "border-box", borderRadius: h / 2, background: theme.surface, border: `${focused ? 2 * u : 1}px solid ${focused ? color : theme.hairline}`, boxShadow: shadow(theme, 20), display: "flex", alignItems: "center", gap: 22 * u, padding: `0 ${14 * u}px 0 ${34 * u}px`, ...motion, ...style }}>
      <svg width={34 * u} height={34 * u} viewBox="0 0 24 24" style={{ flex: "none" }}>
        <circle cx={10.5} cy={10.5} r={6.5} fill="none" stroke={theme.textMuted} strokeWidth={2.2} />
        <line x1={15.5} y1={15.5} x2={21} y2={21} stroke={theme.textMuted} strokeWidth={2.2} strokeLinecap="round" />
      </svg>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", justifyContent: "flex-start" }}>
        {!focused ? (
          <div style={{ ...textStyle, color: theme.textFaint }}>{placeholder}</div>
        ) : f < sAt ? (
          <TypeOn at={tAt} text={query} framesPerChar={framesPerChar} style={textStyle} />
        ) : (
          <div style={textStyle}>{query}</div>
        )}
      </div>
      <div style={{ position: "relative", flex: "none", width: btn, height: btn }}>
        {f >= sAt && ring < 1 ? (
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `${2 * u}px solid ${color}`, transform: `scale(${mix(1, 1.7, ring)})`, opacity: 1 - ring }} />
        ) : null}
        <div style={{ width: btn, height: btn, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${press})` }}>
          <svg width={btn * 0.42} height={btn * 0.42} viewBox="0 0 24 24">
            <path d="M4 12 H19 M13 6 L19 12 L13 18" fill="none" stroke={theme.ground} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};
