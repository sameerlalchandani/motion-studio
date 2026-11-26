/**
 * Synchronous text wrapping with canvas metrics, so bubble sizes are known before layout and stack
 * motion stays frame-pure. Fonts must already be loaded (compositions gate on useFontsGate).
 */
let ctx: CanvasRenderingContext2D | null = null;

export type Wrapped = { lines: string[]; width: number };

/** Greedy word wrap of `text` in CSS `font` (e.g. `400 32px "Instrument Sans"`) to `maxWidth` px. */
export const wrapText = (text: string, font: string, maxWidth: number): Wrapped => {
  if (!ctx && typeof document !== "undefined") ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return { lines: [text], width: maxWidth };
  const c = ctx;
  c.font = font;
  const lines: string[] = [];
  let cur = "";
  for (const w of text.split(" ").filter(Boolean)) {
    const t = cur ? `${cur} ${w}` : w;
    if (!cur || c.measureText(t).width <= maxWidth) cur = t;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return { lines, width: Math.min(maxWidth, Math.max(0, ...lines.map((l) => c.measureText(l).width))) };
};
