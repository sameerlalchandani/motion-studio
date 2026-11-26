/**
 * Toast / Notification stack (UI-LOCKSCREEN-NOTIF-STACK, UI-DM-LINK-DELIVERY). Each toast springs in
 * from the stack's edge; when a newer one arrives the older ones are pushed along one slot, and when
 * one leaves the ones behind it close the gap. Past `maxVisible` older toasts recede and fade.
 * Fixed toast height keeps the stack frame-pure (body is one line, ellipsised).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { C, clamp01, mix, progress, spring } from "../../../lib/motion";

export type ToastItem = {
  /** frame this toast arrives */
  at: number;
  /** frame it leaves (slides back out); omit to stay */
  outAt?: number;
  title: string;
  body?: string;
  /** small right-aligned meta text, e.g. "now" */
  meta?: string;
  /** icon element (inherits the meaning colour via currentColor); default a dot */
  icon?: React.ReactNode;
  meaning?: Meaning;
};

export type ToastStackProps = {
  items: ToastItem[];
  /** "top": newest at the top, stack grows down; "bottom": newest at the bottom, stack grows up */
  edge?: "top" | "bottom";
  /** toast width px (default 880 × unit) */
  width?: number;
  /** centre x px (default frame centre) */
  x?: number;
  /** stack anchor y px: top edge for "top", bottom edge for "bottom" (default: safe area edge) */
  y?: number;
  maxVisible?: number;
};

/** Stacked notifications that slide in and push each other. */
export const ToastStack: React.FC<ToastStackProps> = ({ items, edge = "top", width, x, y, maxVisible = 3 }) => {
  const f = useCurrentFrame();
  const { fps, width: W } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const w = width ?? 880 * u;
  const h = 124 * u;
  const gap = 16 * u;
  const cx = x ?? W / 2;
  const anchor = y ?? (edge === "top" ? aspect.safe.y0 + 20 * u : aspect.safe.y1 - 20 * u);
  const sp = spring({ response: 0.42, damping: 0.86 }, fps);
  const enterP = (it: ToastItem) => sp.ease(clamp01((f - it.at) / sp.frames));
  const exitP = (it: ToastItem) => (it.outAt === undefined ? 0 : progress(f, it.outAt, 10, C.leave));
  const order = items.map((it, i) => ({ it, i })).sort((a, b) => a.it.at - b.it.at);
  return (
    <>
      {order.map(({ it, i }, z) => {
        if (f < it.at) return null;
        const xOut = exitP(it);
        if (xOut >= 1) return null;
        const slot = items.reduce((acc, o) => (o !== it && o.at > it.at && f >= o.at ? acc + enterP(o) - exitP(o) : acc), 0);
        const e = enterP(it);
        const depth = Math.max(0, slot - (maxVisible - 1));
        const offset = slot * (h + gap) - (1 - e) * (h + 40 * u) - xOut * (h + 40 * u);
        const top = edge === "top" ? anchor + offset : anchor - h - offset;
        const color = it.meaning ? theme.meaning[it.meaning] : theme.textMuted;
        const box = it.meaning ? theme.meaningBox(it.meaning) : { fill: theme.ground, stroke: theme.textFaint };
        return (
          <div key={i}
            style={{
              position: "absolute", left: cx - w / 2, top, width: w, height: h, boxSizing: "border-box", zIndex: z,
              display: "flex", alignItems: "center", gap: 22 * u, padding: `0 ${28 * u}px`,
              background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, borderRadius: 30 * u, boxShadow: shadow(theme, 24),
              opacity: clamp01((f - it.at) / 4) * (1 - xOut) * (1 - clamp01(depth)), transform: `scale(${mix(1, 0.94, clamp01(depth))})`, transformOrigin: edge === "top" ? "50% 0%" : "50% 100%",
            }}
          >
            <div style={{ width: 64 * u, height: 64 * u, flex: "none", borderRadius: 18 * u, background: box.fill, border: `${1.5 * u}px solid ${box.stroke}55`, color, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {it.icon ?? <div style={{ width: 18 * u, height: 18 * u, borderRadius: "50%", background: color }} />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 * u }}>
                <div style={{ flex: 1, fontFamily: type.text, fontWeight: 600, fontSize: 30 * u, lineHeight: 1.25, color: theme.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.title}</div>
                {it.meta ? <div style={{ flex: "none", fontFamily: type.text, fontSize: 24 * u, color: theme.textFaint }}>{it.meta}</div> : null}
              </div>
              {it.body ? <div style={{ marginTop: 4 * u, fontFamily: type.text, fontWeight: 400, fontSize: 26 * u, lineHeight: 1.3, color: theme.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.body}</div> : null}
            </div>
          </div>
        );
      })}
    </>
  );
};
