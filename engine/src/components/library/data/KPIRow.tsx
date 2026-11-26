/**
 * KPIRow: 3–4 metric tiles. Tiles rise into place on uneven reaction offsets (spring on transform
 * only), each value counts up as its tile lands, and an optional delta reads in its meaning colour.
 * Landscape lays tiles in one row; portrait recomposes them into a 2-column grid.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { mix, react, spring, clamp01 } from "../../../lib/motion";
import { shadow } from "../../v2/Environment";
import { Counter } from "./Counter";
import { labelPx, safeSize, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type KPI = NumberFormat & {
  label: string;
  value: number;
  /** colour of the value (default theme.text) */
  tone?: SeriesTone;
  /** small change note under the value, e.g. "+12% vs last year" */
  delta?: { text: string; tone: SeriesTone; direction?: "up" | "down" };
};

export type KPIRowProps = {
  items: KPI[];
  /** frame the first tile lands */
  at: number;
  /** stagger scale for react(i) (default 1.4) */
  stagger?: number;
  width?: number;
  /** columns (default: all in one row on landscape, 2 on portrait) */
  columns?: number;
};

/** A row (or grid) of KPI tiles with counting values. */
export const KPIRow: React.FC<KPIRowProps> = ({ items, at, stagger = 1.4, width, columns }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect, isPortrait } = useStage();
  const W = width ?? safeSize(aspect).w;
  const cols = columns ?? (isPortrait ? Math.min(2, items.length) : items.length);
  const lab = labelPx(aspect);
  const gap = lab * 0.8;
  const tileW = (W - gap * (cols - 1)) / cols;
  const valuePx = Math.round(Math.min(tileW * 0.24, lab * 3));
  const sp = spring({ response: 0.5, damping: 0.86 }, fps);

  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${tileW}px)`, gap, width: W, fontFamily: type.text }}>
      {items.map((k, i) => {
        const start = at + react(i, stagger, fps);
        if (frame < start) return <div key={i} />;
        const p = sp.ease(clamp01((frame - start) / sp.frames));
        const tri = k.delta?.direction ? (
          <svg width={lab * 0.55} height={lab * 0.5} viewBox="0 0 10 9" style={{ transform: k.delta.direction === "down" ? "rotate(180deg)" : undefined }}>
            <path d="M5 0 L10 9 L0 9 Z" fill={toneColor(theme, k.delta.tone)} />
          </svg>
        ) : null;
        return (
          <div
            key={i}
            style={{
              boxSizing: "border-box", padding: `${lab * 0.9}px ${lab}px`, borderRadius: lab * 0.7, background: theme.surface,
              border: `2px solid ${theme.hairline}`, boxShadow: shadow(theme, 14),
              transform: `translateY(${mix(lab * 2, 0, p)}px)`, display: "flex", flexDirection: "column", gap: lab * 0.45,
            }}
          >
            <div style={{ fontSize: lab, color: theme.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{k.label}</div>
            <Counter at={start} to={k.value} dur={34} size={valuePx} tone={k.tone} decimals={k.decimals} prefix={k.prefix} suffix={k.suffix} group={k.group} />
            {k.delta ? (
              <div
                style={{
                  display: "flex", alignItems: "center", gap: lab * 0.3, fontFamily: type.mono, fontSize: lab * 0.85,
                  color: toneColor(theme, k.delta.tone), whiteSpace: "nowrap", opacity: frame >= start + 20 ? 1 : 0,
                }}
              >
                {tri}
                {k.delta.text}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
