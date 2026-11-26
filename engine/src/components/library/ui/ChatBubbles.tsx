/**
 * ChatBubbles: a messenger thread (UI-CHAT-THREAD-STACK). Incoming messages are preceded by a typing
 * bubble with stepping dots that morphs into the message (container morph); outgoing ones pop from
 * their tail. Each new bubble grows its slot from the bottom and pushes the thread up.
 * Bubble sizes come from canvas text metrics (measure.ts), so motion is frame-pure; needs loaded fonts.
 */
import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, clamp01, mix, progress, spring } from "../../../lib/motion";
import { wrapText } from "./measure";

export type ChatMessage = {
  /** frame the message itself appears (incoming: typing dots run before this) */
  at: number;
  text: string;
  from: "me" | "them";
};

export type ChatBubblesProps = {
  messages: ChatMessage[];
  /** thread box size px (defaults 860 × 1100 × unit) */
  width?: number;
  height?: number;
  /** frames of typing dots before each incoming message (clipped so it never starts before the previous message) */
  typingFrames?: number;
  /** text size px (default 32 × unit) */
  fontSize?: number;
  /** outgoing bubble tint; default brand */
  meaning?: Meaning;
  style?: React.CSSProperties;
};

/** Message thread with typing dots and push-up stacking. */
export const ChatBubbles: React.FC<ChatBubblesProps> = ({ messages, width, height, typingFrames = 24, fontSize, meaning = "brand", style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const W = width ?? 860 * u;
  const H = height ?? 1100 * u;
  const fs = fontSize ?? 32 * u;
  const lineH = fs * 1.32;
  const padX = 28 * u, padY = 18 * u, gap = 14 * u;
  const font = `400 ${fs}px "${type.text}"`;
  const sizes = useMemo(
    () => messages.map((m) => {
      const r = wrapText(m.text, font, W * 0.74 - 2 * padX);
      return { lines: r.lines, w: Math.ceil(r.width) + 2 * padX, h: r.lines.length * lineH + 2 * padY };
    }),
    [messages, font, W, padX, padY, lineH],
  );
  const dotsW = 112 * u, dotsH = lineH + 2 * padY;
  const pop = spring({ response: 0.34, damping: 0.78 }, fps);
  const sorted = messages.map((m, i) => ({ m, i })).sort((a, b) => a.m.at - b.m.at);

  // slot state per message at this frame
  const slots = sorted.map(({ m, i }, k) => {
    const prevAt = k > 0 ? sorted[k - 1].m.at : -Infinity;
    const start = m.from === "them" ? Math.max(m.at - typingFrames, prevAt + 4) : m.at;
    const typing = m.from === "them" && start < m.at;
    const morph = typing ? progress(f, m.at, 9, C.land) : 1;
    const grow = progress(f, start, 10, C.land);
    const w = typing ? mix(dotsW, sizes[i].w, morph) : sizes[i].w;
    const h = typing ? mix(dotsH, sizes[i].h, morph) : sizes[i].h;
    return { m, i, start, typing, morph, grow, w, h, visible: f >= start };
  });

  const box = theme.meaningBox(meaning);
  let below = 0;
  const placed: React.ReactNode[] = [];
  for (let k = slots.length - 1; k >= 0; k--) {
    const s = slots[k];
    if (!s.visible) continue;
    const bottom = below;
    below += (s.h + gap) * s.grow;
    const me = s.m.from === "me";
    const sc = mix(0.55, 1, pop.ease(clamp01((f - s.start) / pop.frames)));
    const r = 30 * u, tail = 8 * u;
    const dotsOp = s.typing ? 1 - clamp01(s.morph * 2) : 0;
    const textOp = s.typing ? clamp01((s.morph - 0.35) / 0.5) : 1;
    placed.push(
      <div key={s.i}
        style={{
          position: "absolute", bottom, [me ? "right" : "left"]: 0, width: s.w, height: s.h, boxSizing: "border-box",
          background: me ? box.fill : theme.surfaceRaised, border: `1px solid ${me ? `${box.stroke}66` : theme.hairline}`,
          borderRadius: me ? `${r}px ${r}px ${tail}px ${r}px` : `${r}px ${r}px ${r}px ${tail}px`,
          transform: `scale(${sc})`, transformOrigin: me ? "100% 100%" : "0% 100%", opacity: clamp01((f - s.start) / 3), overflow: "hidden",
        }}
      >
        {dotsOp > 0 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: dotsW, height: dotsH, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 * u, opacity: dotsOp }}>
            {[0, 1, 2].map((d) => {
              const ph = ((f - s.start) / fps) * 2 * Math.PI * 1.5 - d * 0.9;
              const lift = Math.max(0, Math.sin(ph));
              return <div key={d} style={{ width: 13 * u, height: 13 * u, borderRadius: "50%", background: theme.textMuted, opacity: 0.45 + 0.55 * lift, transform: `translateY(${-lift * 6 * u}px)` }} />;
            })}
          </div>
        ) : null}
        <div style={{ position: "absolute", left: padX, top: padY, width: sizes[s.i].w - 2 * padX, fontFamily: type.text, fontWeight: 400, fontSize: fs, lineHeight: `${lineH}px`, color: theme.text, opacity: textOp, whiteSpace: "nowrap" }}>
          {sizes[s.i].lines.map((l, j) => <div key={j}>{l}</div>)}
        </div>
      </div>,
    );
  }
  return <div style={{ position: "relative", width: W, height: H, overflow: "hidden", ...style }}>{placed}</div>;
};
