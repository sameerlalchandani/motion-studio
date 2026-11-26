/**
 * The film's text. Three treatments, each carrying meaning:
 * - LitLine: the line exists only where the lamp's beam falls (U-FX-LIGHT-MASK-REVEAL), with a
 *   per-word afterglow once lit, so it stays readable between passes.
 * - InkLine: after the lamp is out, light has no source; words darken into place in reading order
 *   (U-TXT-DIM-TO-INK-WORD-BUILD).
 * - Stamp: the automation's own clock, mono, hard cuts only.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useStage } from "../../style/theme";
import { C, mix, progress } from "../../lib/motion";
import type { Geo, TextBlock } from "./layout";
import { palette, rgba } from "./palette";
import { beamsAt, coverage } from "./beam";
import { InBeam } from "./World";
import { INK_DUR, INK_STEPS, dawnAt } from "./timeline";

// canvas metrics for word centres (fonts are loaded before any frame renders: useFontsGate)
let ctx: CanvasRenderingContext2D | null = null;
const measure = (text: string, font: string) => {
  if (!ctx && typeof document !== "undefined") ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * 0.4 * parseFloat(font.split("px")[0].split(" ").pop() ?? "40");
  ctx.font = font;
  return ctx.measureText(text).width;
};

type Word = { row: number; i: number; text: string; cx: number; cy: number };

const wordsOf = (b: TextBlock, font: string): Word[] => {
  const out: Word[] = [];
  const rowH = b.size * b.lineHeight;
  const top = b.cy - (rowH * b.rows.length) / 2;
  b.rows.forEach((row, r) => {
    const ws = row.split(" ");
    ws.forEach((w, i) => {
      const before = ws.slice(0, i).join(" ") + (i ? " " : "");
      const x0 = b.x + measure(before, font);
      out.push({ row: r, i, text: w, cx: x0 + measure(w, font) / 2, cy: top + rowH * (r + 0.5) });
    });
  });
  return out;
};

const Block: React.FC<{ b: TextBlock; style: React.CSSProperties; wordStyle?: (w: Word, k: number) => React.CSSProperties; words: Word[] }> = ({ b, style, wordStyle, words }) => {
  const rowH = b.size * b.lineHeight;
  const top = b.cy - (rowH * b.rows.length) / 2;
  let k = 0;
  return (
    <div style={{ position: "absolute", left: b.x, top, whiteSpace: "pre", fontSize: b.size, lineHeight: `${rowH}px`, ...style }}>
      {b.rows.map((row, r) => (
        <div key={r}>
          {row.split(" ").map((w, i) => {
            const word = words[k];
            const st = wordStyle ? wordStyle(word, k) : undefined;
            k++;
            return (
              <React.Fragment key={i}>
                {i ? " " : ""}
                <span style={{ display: "inline-block", ...st }}>{w}</span>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** A line revealed by the lamp. `at` = the dim base cuts in; `until` = cut out. */
export const LitLine: React.FC<{ g: Geo; block: TextBlock; at: number; until?: number }> = ({ g, block, at, until }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  if (f < at || (until !== undefined && f >= until)) return null;
  const p = palette(theme, dawnAt(f));
  const font = `400 ${block.size}px "${type.text}"`;
  const words = wordsOf(block, font);
  // afterglow: the brightest this word has been lit so far (frame-pure: replay the beam from `at`)
  const peak = words.map(() => 0);
  for (let s = at; s <= f; s++) {
    const bs = beamsAt(s, g);
    words.forEach((w, i) => {
      const c = Math.max(...bs.map((b) => coverage(g, b, w.cx, w.cy)));
      if (c > peak[i]) peak[i] = c;
    });
  }
  const base: React.CSSProperties = { fontFamily: type.text, fontWeight: 400, letterSpacing: "-0.01em", color: p.text };
  const beams = beamsAt(f, g);
  return (
    <AbsoluteFill>
      <Block b={block} words={words} style={{ ...base, color: rgba(p.text, p.textBase) }} />
      <Block b={block} words={words} style={base} wordStyle={(_, i) => ({ opacity: p.textHeld * Math.min(1, peak[i] * 1.5) })} />
      {beams.map((b, i) => (
        <InBeam key={i} g={g} b={b}>
          <Block b={block} words={words} style={base} />
        </InBeam>
      ))}
    </AbsoluteFill>
  );
};

/** The last line: ghosts in, then each word darkens to full ink in reading order (uneven offsets). */
export const InkLine: React.FC<{ g: Geo; block: TextBlock; ghostAt: number; inkAt: number; italic?: boolean }> = ({ g, block, ghostAt, inkAt, italic }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  if (f < ghostAt) return null;
  const p = palette(theme, dawnAt(f));
  const font = `${italic ? "italic " : ""}400 ${block.size}px "${type.text}"`;
  const words = wordsOf(block, font);
  return (
    <AbsoluteFill>
      <Block b={block} words={words}
        style={{ fontFamily: type.text, fontStyle: italic ? "italic" : "normal", fontWeight: 400, letterSpacing: "-0.005em", color: p.text }}
        wordStyle={(_, i) => {
          const k = progress(f, inkAt + (INK_STEPS[i] ?? INK_STEPS[INK_STEPS.length - 1] + 6 * (i - INK_STEPS.length + 1)), INK_DUR, C.reveal);
          return { opacity: mix(0.22, 1, k), transform: `translateY(${mix(3 * g.u, 0, k).toFixed(2)}px)` };
        }} />
    </AbsoluteFill>
  );
};

/** Machine clock: mono, tabular, hard cuts between states; optional exit. */
export const Stamp: React.FC<{ g: Geo; states: { at: number; text: string }[]; outAt?: number }> = ({ g, states, outAt }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  const cur = [...states].reverse().find((s) => f >= s.at);
  if (!cur) return null;
  const p = palette(theme, dawnAt(f));
  const out = outAt === undefined ? 0 : progress(f, outAt, 16, C.leave);
  if (out >= 1) return null;
  return (
    <div style={{ position: "absolute", left: g.stamp.x, top: g.stamp.y, fontFamily: type.mono, fontWeight: 500, fontSize: g.stamp.size,
      fontVariantNumeric: "tabular-nums", letterSpacing: "0.02em", color: p.stamp, opacity: 1 - out, whiteSpace: "pre" }}>
      {cur.text}
    </div>
  );
};
