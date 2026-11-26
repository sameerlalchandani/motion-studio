/**
 * The phone's battery screen for battery-cold-v2, drawn into the 3D phone's canvas texture.
 * Pure function of the state passed in (state itself is derived from word-timed frames).
 */
import type { Theme, TypeSet } from "../../style/theme";
import type { ScreenDraw } from "../../three/Phone3D";

export type ScreenState = {
  percent: number; // shown reading
  ghostPercent: number; // true charge shown as a gold ghost when `reveal` > 0
  reveal: number; // 0..1 the hidden real charge
  highlightVolts: number; // 0..1 emphasis on the cell-voltage row (cause of the false reading)
  statusFlash: number; // 0..1 warning pulse on the status line
  status: string; // sub-line under the title
  statusTone: "muted" | "cold" | "danger" | "warm" | "ok";
  tempC: number;
  volts: number;
  tone: "neutral" | "danger" | "ok";
};

export const coldScreen = (ui: Theme, type: TypeSet, state: (frame: number) => ScreenState): ScreenDraw => (ctx, w, h, frame) => {
  const s = state(frame);
  const dark = ui.name === "dark";
  const bg = dark ? "#000000" : "#F2F2F4";
  const card = dark ? "#121316" : "#FFFFFF";
  const ink = dark ? "#F5F5F7" : "#111214";
  const muted = dark ? "#8C8F96" : "#71747B";
  const hair = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const track = dark ? "#1E1F23" : "#E3E3E8";
  const toneCol = s.tone === "danger" ? ui.meaning.danger : s.tone === "ok" ? ui.meaning.ok : ink;
  const statusCol = { muted, cold: ui.meaning.cold, danger: ui.meaning.danger, warm: ui.meaning.energy, ok: ui.meaning.ok }[s.statusTone];
  const sans = (wgt: number, px: number) => `${wgt} ${px}px "${type.text}"`;
  const mono = (wgt: number, px: number) => `${wgt} ${px}px "${type.mono}"`;
  const X = 84;
  const pct = Math.round(s.percent);

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // status bar
  ctx.fillStyle = ink;
  ctx.textBaseline = "alphabetic";
  ctx.font = sans(600, 44);
  ctx.fillText("07:12", X, 92);
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = i < 3 ? 1 : 0.3;
    ctx.beginPath();
    ctx.roundRect(w - 330 + i * 17, 88 - 12 - i * 8, 11, 12 + i * 8, 3);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ink;
  ctx.lineCap = "round";
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(w - 225, 92, 10 + i * 13, -Math.PI * 0.75, -Math.PI * 0.25);
    ctx.stroke();
  }
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.roundRect(w - 170, 60, 76, 36, 11);
  ctx.stroke();
  ctx.fillRect(w - 90, 71, 5, 14);
  ctx.globalAlpha = 1;
  ctx.fillStyle = pct < 10 ? ui.meaning.danger : ink;
  ctx.beginPath();
  ctx.roundRect(w - 165, 65, Math.max(6, 66 * (pct / 100)), 26, 7);
  ctx.fill();

  // title + status
  ctx.fillStyle = ink;
  ctx.font = sans(600, 72);
  ctx.fillText("Battery", X, 300);
  ctx.globalAlpha = 1 - 0.55 * s.statusFlash;
  ctx.fillStyle = statusCol;
  ctx.font = sans(500, 40);
  ctx.fillText(s.status, X, 362);
  ctx.globalAlpha = 1;

  // big reading
  ctx.fillStyle = toneCol;
  ctx.font = sans(600, 400);
  const num = String(pct);
  ctx.fillText(num, X - 14, 800);
  const nw = ctx.measureText(num).width;
  ctx.font = sans(500, 160);
  ctx.fillStyle = muted;
  ctx.fillText("%", X - 14 + nw + 14, 800);

  // level bar with the hidden real charge as a gold ghost
  const by = 870, bw = w - 2 * X, bh = 60;
  ctx.fillStyle = track;
  ctx.beginPath();
  ctx.roundRect(X, by, bw, bh, 30);
  ctx.fill();
  const showGhost = s.reveal > 0 && s.ghostPercent > pct + 0.5;
  if (showGhost) {
    ctx.globalAlpha = s.reveal;
    ctx.fillStyle = ui.meaning.energy + "55";
    ctx.beginPath();
    ctx.roundRect(X, by, bw * (s.ghostPercent / 100) * Math.min(1, s.reveal * 1.4), bh, 30);
    ctx.fill();
    ctx.strokeStyle = ui.meaning.energy;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.roundRect(X, by, bw * (s.ghostPercent / 100), bh, 30);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = ui.meaning.energy;
    ctx.font = sans(600, 40);
    ctx.fillText(`Still inside: ${Math.round(s.ghostPercent)}%`, X, by + bh + 64);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = toneCol;
  ctx.beginPath();
  ctx.roundRect(X, by, Math.max(bh, bw * (pct / 100)), bh, 30);
  ctx.fill();

  // stats card
  const cy = 1060, ch = 400;
  ctx.fillStyle = card;
  ctx.beginPath();
  ctx.roundRect(X - 20, cy, w - 2 * X + 40, ch, 44);
  ctx.fill();
  const rows: [string, string, string][] = [
    ["Temperature", `${s.tempC > 0 ? "+" : s.tempC < 0 ? "−" : ""}${Math.abs(Math.round(s.tempC))}°C`, s.tempC < 5 ? ui.meaning.cold : s.tempC > 15 ? ui.meaning.energy : ink],
    ["Cell voltage", `${s.volts.toFixed(2)} V`, s.volts < 3.6 ? ui.meaning.danger : ink],
    ["Reported", `${pct}%`, toneCol],
  ];
  rows.forEach(([k, v, c], i) => {
    const ry = cy + 100 + i * 125;
    if (i === 1 && s.highlightVolts > 0) {
      ctx.globalAlpha = s.highlightVolts;
      ctx.fillStyle = ui.meaning.danger + "22";
      ctx.beginPath();
      ctx.roundRect(X - 4, ry - 66, w - 2 * X + 8, 100, 24);
      ctx.fill();
      ctx.strokeStyle = ui.meaning.danger;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = muted;
    ctx.font = sans(500, 40);
    ctx.fillText(k, X + 20, ry);
    ctx.fillStyle = c;
    ctx.font = mono(500, 46);
    const vw = ctx.measureText(v).width;
    ctx.fillText(v, w - X - 20 - vw, ry);
    if (i < rows.length - 1) {
      ctx.fillStyle = hair;
      ctx.fillRect(X + 20, ry + 48, w - 2 * X - 40, 2);
    }
  });

  // home indicator
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 150, h - 34, 300, 10, 5);
  ctx.fill();
  ctx.globalAlpha = 1;
};
