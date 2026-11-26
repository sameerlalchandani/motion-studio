/**
 * UICard: a feature / info card. Icon tile tinted by meaning (meaningBox), title, body, and an
 * optional metric that counts up (UI-STAT-PILL-COUNTUP). The card rises; its contents answer on
 * uneven react() offsets with hard cuts (supporting text), the metric counts last.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { react } from "../../../lib/motion";
import { countAt, formatNumber } from "../type/StatBlock";
import { panelMotion, type EnterMode } from "./enter";

export type UICardMetric = { value: number; from?: number; decimals?: number; unit?: string; /** count frames */ durFrames?: number };

export type UICardProps = {
  /** frame the card rises */
  at: number;
  /** frame it leaves; omit to hold */
  outAt?: number;
  /** icon element; inherits the meaning colour via currentColor (size it to ~60% of the tile) */
  icon?: React.ReactNode;
  title: string;
  body?: string;
  metric?: UICardMetric;
  /** icon tile + metric colour; default brand */
  meaning?: Meaning;
  /** card width px (default 640 × unit) */
  width?: number;
  enter?: EnterMode;
  style?: React.CSSProperties;
};

/** Card with icon slot, title, body and an optional counting metric. */
export const UICard: React.FC<UICardProps> = ({ at, outAt, icon, title, body, metric, meaning = "brand", width, enter = "rise", style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const motion = panelMotion(f, at, outAt, 56 * u, fps, enter);
  if (!motion) return null;
  const box = theme.meaningBox(meaning);
  const color = theme.meaning[meaning];
  const tile = 76 * u;
  const tTitle = at + react(1, 1, fps);
  const tBody = at + react(2, 1, fps);
  const tMetric = at + react(3, 1, fps);
  return (
    <div style={{ width: width ?? 640 * u, boxSizing: "border-box", padding: 40 * u, background: theme.surface, border: `1px solid ${theme.hairline}`, borderRadius: 32 * u, boxShadow: shadow(theme, 26), ...motion, ...style }}>
      <div style={{ width: tile, height: tile, borderRadius: 22 * u, background: box.fill, border: `${1.5 * u}px solid ${box.stroke}55`, color, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {icon}
      </div>
      <div style={{ marginTop: 28 * u, minHeight: 36 * u * 1.2, fontFamily: type.text, fontWeight: 600, fontSize: 36 * u, lineHeight: 1.2, color: theme.text, opacity: f >= tTitle ? 1 : 0 }}>{title}</div>
      {body ? <div style={{ marginTop: 10 * u, fontFamily: type.text, fontWeight: 400, fontSize: 28 * u, lineHeight: 1.4, color: theme.textMuted, opacity: f >= tBody ? 1 : 0 }}>{body}</div> : null}
      {metric ? (
        <div style={{ marginTop: 30 * u, paddingTop: 26 * u, borderTop: `1px solid ${theme.hairline}`, display: "flex", alignItems: "baseline", gap: 10 * u, opacity: f >= tMetric ? 1 : 0 }}>
          <span style={{ fontFamily: type.mono, fontWeight: 500, fontSize: 64 * u, lineHeight: 1, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", color }}>
            {formatNumber(countAt(f, tMetric, metric.durFrames ?? 30, metric.from ?? 0, metric.value), metric.decimals ?? 0)}
          </span>
          {metric.unit ? <span style={{ fontFamily: type.text, fontWeight: 500, fontSize: 26 * u, color: theme.textMuted }}>{metric.unit}</span> : null}
        </div>
      ) : null}
    </div>
  );
};
