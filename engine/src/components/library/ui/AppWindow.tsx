/**
 * AppWindow: a browser or desktop window frame redrawn cleanly (UI-REDRAWN-INTERFACE container).
 * Title bar with neutral window controls (not traffic-light colours: colour is reserved for meaning),
 * an address pill (browser) or centred title (desktop), and a content area for children.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { panelMotion, type EnterMode } from "./enter";

export type AppWindowProps = {
  /** frame the window rises in */
  at: number;
  /** frame the window leaves; omit to hold */
  outAt?: number;
  variant?: "browser" | "desktop";
  /** desktop: window title; browser: tab-less, ignored */
  title?: string;
  /** browser: address shown in the pill */
  url?: string;
  /** outer size px (defaults: 880×1100 portrait-ish via unit) */
  width?: number;
  height?: number;
  enter?: EnterMode;
  /** content; laid out inside the body (position: relative, overflow hidden) */
  children?: React.ReactNode;
  style?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
};

/** Browser/desktop window frame with title bar; children render in the body. */
export const AppWindow: React.FC<AppWindowProps> = ({ at, outAt, variant = "browser", title, url, width, height, enter = "rise", children, style, bodyStyle }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const motion = panelMotion(f, at, outAt, 70 * u, fps, enter);
  if (!motion) return null;
  const barH = 60 * u;
  const dot = 14 * u;
  return (
    <div
      style={{
        width: width ?? 880 * u, height: height ?? 1000 * u, display: "flex", flexDirection: "column",
        background: theme.surface, border: `1px solid ${theme.hairline}`, borderRadius: 22 * u, overflow: "hidden",
        boxShadow: shadow(theme, 40), ...motion, ...style,
      }}
    >
      <div style={{ height: barH, flex: "none", position: "relative", display: "flex", alignItems: "center", padding: `0 ${22 * u}px`, background: theme.surfaceRaised, borderBottom: `1px solid ${theme.hairline}` }}>
        <div style={{ display: "flex", gap: 9 * u, flex: "none" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: dot, height: dot, borderRadius: "50%", background: theme.textFaint, opacity: 0.55 }} />
          ))}
        </div>
        {variant === "browser" ? (
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "56%", height: barH * 0.6, borderRadius: barH * 0.3, background: theme.ground, border: `1px solid ${theme.hairline}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.mono, fontSize: 22 * u, color: theme.textMuted, whiteSpace: "nowrap", overflow: "hidden" }}>
            {url ?? ""}
          </div>
        ) : (
          <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: type.text, fontWeight: 600, fontSize: 24 * u, color: theme.textMuted }}>{title ?? ""}</div>
        )}
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden", ...bodyStyle }}>{children}</div>
    </div>
  );
};
