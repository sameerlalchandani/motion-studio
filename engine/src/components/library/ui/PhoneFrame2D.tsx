/**
 * PhoneFrame2D: a flat device frame for 2D UI (the 3D phone lives in src/three/Phone3D).
 * Bezel, screen, island and an optional status bar; children render inside the screen.
 * Bezel tone comes from the theme: raised surface with a hairline ring on dark, near-black ink on light.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { panelMotion, type EnterMode } from "./enter";

export type PhoneFrame2DProps = {
  /** frame the device rises in */
  at: number;
  /** frame it leaves; omit to hold */
  outAt?: number;
  /** device width px (default 440 × unit); height follows a 19.5:9 screen */
  width?: number;
  statusBar?: boolean;
  /** status bar clock text */
  time?: string;
  enter?: EnterMode;
  /** screen content (position: relative, overflow hidden, screen-sized) */
  children?: React.ReactNode;
  style?: React.CSSProperties;
  screenStyle?: React.CSSProperties;
};

/** Phone height for a given PhoneFrame2D width (layout helper). */
export const phoneHeight = (width: number) => Math.round(width * 2.07);

/** Flat 2D phone frame; children = screen content. */
export const PhoneFrame2D: React.FC<PhoneFrame2DProps> = ({ at, outAt, width, statusBar = true, time = "9:41", enter = "rise", children, style, screenStyle }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const w = width ?? 440 * aspect.unit;
  const motion = panelMotion(f, at, outAt, 80 * aspect.unit, fps, enter);
  if (!motion) return null;
  const h = phoneHeight(w);
  const bezel = w * 0.034;
  const r = w * 0.155;
  const dark = theme.name === "dark";
  const body = dark ? theme.surfaceRaised : theme.text;
  const sb = w * 0.04; // status text size
  return (
    <div style={{ width: w, height: h, borderRadius: r, background: body, padding: bezel, boxSizing: "border-box", boxShadow: `${shadow(theme, 46)}${dark ? `, inset 0 0 0 1.5px ${theme.hairline}` : ""}`, position: "relative", ...motion, ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: r - bezel, overflow: "hidden", background: theme.ground, ...screenStyle }}>
        {children}
        {statusBar ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: w * 0.12, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${w * 0.085}px`, fontFamily: type.text, fontWeight: 600, fontSize: sb, color: theme.text }}>
            <span>{time}</span>
            <div style={{ display: "flex", alignItems: "center", gap: sb * 0.15 }}>
              <div style={{ width: sb * 1.55, height: sb * 0.78, borderRadius: sb * 0.22, border: `${Math.max(1, sb * 0.08)}px solid ${theme.textMuted}`, padding: sb * 0.1, boxSizing: "border-box" }}>
                <div style={{ width: "72%", height: "100%", borderRadius: sb * 0.1, background: theme.text }} />
              </div>
            </div>
          </div>
        ) : null}
        <div style={{ position: "absolute", top: w * 0.03, left: "50%", transform: "translateX(-50%)", width: w * 0.28, height: w * 0.075, borderRadius: w * 0.04, background: dark ? theme.groundDeep : theme.text }} />
      </div>
    </div>
  );
};
