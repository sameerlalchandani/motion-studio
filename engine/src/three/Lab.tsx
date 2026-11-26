/**
 * 3D lab: proof shot for the realistic-object tier. A premium phone slowly turns (~15° yaw) on a
 * lit studio floor while its battery readout drains and frost creeps over the glass (0 → 0.8).
 * Four variants: portrait / landscape × dark / light.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, Composition, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ASPECTS, StageProvider, THEMES, useStage, type Theme, type TypeSet, type VariantProps } from "../style/theme";
import { useFontsGate } from "../style/useFontsGate";
import { Phone3D, PHONE_UNITS, type ScreenDraw } from "./Phone3D";
import { Studio, type StudioCamera } from "./Studio";

const FPS = 30;
const DURATION = 5 * FPS;
const TYPE: TypeSet = { display: "Instrument Sans", text: "Instrument Sans", mono: "Geist Mono" };

/* ---------------------------------------------------------------- battery UI drawn into the screen */

const levelColor = (t: Theme, pct: number) => (pct < 20 ? t.meaning.danger : pct < 50 ? t.meaning.energy : t.meaning.ok);

/** System-style battery screen. The phone UI follows the stage theme (dark UI on dark, light on paper). */
const batteryScreen = (ui: Theme, type: TypeSet, duration: number): ScreenDraw => (ctx, w, h, frame) => {
  const p = Math.min(1, frame / (duration - 1));
  const pct = Math.round(interpolate(p, [0, 1], [68, 31], { easing: Easing.inOut(Easing.quad) }));
  const temp = Math.round(interpolate(p, [0, 1], [4, -12]));
  const dark = ui.name === "dark";
  const bg = dark ? "#000000" : "#F2F2F4";
  const card = dark ? "#121316" : "#FFFFFF";
  const ink = dark ? "#F5F5F7" : "#111214";
  const muted = dark ? "#8C8F96" : "#71747B";
  const hair = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const track = dark ? "#1E1F23" : "#E3E3E8";
  const col = levelColor(ui, pct);
  const sans = (wgt: number, px: number) => `${wgt} ${px}px "${type.text}"`;
  const mono = (wgt: number, px: number) => `${wgt} ${px}px "${type.mono}"`;
  const X = 84;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // status bar
  ctx.fillStyle = ink;
  ctx.textBaseline = "alphabetic";
  ctx.font = sans(600, 44);
  ctx.fillText("07:12", X, 92);
  // signal bars
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = i < 3 ? 1 : 0.3;
    ctx.beginPath();
    ctx.roundRect(w - 330 + i * 17, 88 - 12 - i * 8, 11, 12 + i * 8, 3);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // wifi
  ctx.strokeStyle = ink;
  ctx.lineCap = "round";
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(w - 225, 92, 10 + i * 13, -Math.PI * 0.75, -Math.PI * 0.25);
    ctx.stroke();
  }
  // battery pill
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.roundRect(w - 170, 60, 76, 36, 11);
  ctx.stroke();
  ctx.fillRect(w - 90, 71, 5, 14);
  ctx.globalAlpha = 1;
  ctx.fillStyle = pct < 20 ? ui.meaning.danger : ink;
  ctx.beginPath();
  ctx.roundRect(w - 165, 65, 66 * (pct / 100), 26, 7);
  ctx.fill();

  // header
  ctx.fillStyle = ink;
  ctx.font = sans(600, 72);
  ctx.fillText("Battery", X, 300);
  ctx.fillStyle = muted;
  ctx.font = sans(400, 38);
  ctx.fillText("Low temperature detected", X, 360);

  // big readout
  ctx.fillStyle = col;
  ctx.font = sans(600, 360);
  const num = String(pct);
  ctx.fillText(num, X - 12, 760);
  const nw = ctx.measureText(num).width;
  ctx.font = sans(500, 150);
  ctx.fillStyle = muted;
  ctx.fillText("%", X - 12 + nw + 12, 760);

  // level bar
  const by = 830;
  ctx.fillStyle = track;
  ctx.beginPath();
  ctx.roundRect(X, by, w - 2 * X, 56, 28);
  ctx.fill();
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.roundRect(X, by, (w - 2 * X) * (pct / 100), 56, 28);
  ctx.fill();

  // stats card
  const cy = 970;
  const ch = 420;
  ctx.fillStyle = card;
  ctx.beginPath();
  ctx.roundRect(X - 20, cy, w - 2 * X + 40, ch, 44);
  ctx.fill();
  const rows: [string, string, string][] = [
    ["Temperature", `${temp > 0 ? "+" : temp < 0 ? "−" : ""}${Math.abs(temp)} °C`, ui.meaning.cold],
    ["Time remaining", `${Math.floor((pct * 7) / 60)} h ${String(Math.round((pct * 7) % 60)).padStart(2, "0")} m`, ink],
    ["Capacity now", `${Math.round(interpolate(p, [0, 1], [100, 71]))}%`, ink],
  ];
  rows.forEach(([k, v, c], i) => {
    const ry = cy + 100 + i * 135;
    ctx.fillStyle = muted;
    ctx.font = sans(500, 40);
    ctx.fillText(k, X + 20, ry);
    ctx.fillStyle = c;
    ctx.font = mono(500, 44);
    const vw = ctx.measureText(v).width;
    ctx.fillText(v, w - X - 20 - vw, ry);
    if (i < rows.length - 1) {
      ctx.fillStyle = hair;
      ctx.fillRect(X + 20, ry + 50, w - 2 * X - 40, 2);
    }
  });

  // level history chart (reveals with time)
  const gy = 1450;
  const gh = 560;
  ctx.fillStyle = card;
  ctx.beginPath();
  ctx.roundRect(X - 20, gy, w - 2 * X + 40, gh, 44);
  ctx.fill();
  ctx.fillStyle = muted;
  ctx.font = sans(500, 36);
  ctx.fillText("Last 60 minutes", X + 20, gy + 80);
  const gx0 = X + 20;
  const gx1 = w - X - 20;
  const gyTop = gy + 140;
  const gyBot = gy + gh - 60;
  ctx.fillStyle = hair;
  for (let i = 0; i <= 3; i++) ctx.fillRect(gx0, gyTop + ((gyBot - gyTop) * i) / 3, gx1 - gx0, 2);
  const n = 60;
  const level = (i: number) => {
    const q = i / n;
    return 92 - 24 * q - (68 - pct) * Math.pow(q, 3) - 3 * Math.sin(q * 9) * (1 - q);
  };
  const pts = Array.from({ length: n + 1 }, (_, i) => [gx0 + ((gx1 - gx0) * i) / n, gyBot - ((gyBot - gyTop) * level(i)) / 100] as const);
  const fill = ctx.createLinearGradient(0, gyTop, 0, gyBot);
  fill.addColorStop(0, col + "55");
  fill.addColorStop(1, col + "00");
  ctx.beginPath();
  ctx.moveTo(pts[0][0], gyBot);
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.lineTo(pts[n][0], gyBot);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = col;
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(pts[n][0], pts[n][1], 12, 0, Math.PI * 2);
  ctx.fill();

  // home indicator
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 150, h - 34, 300, 10, 5);
  ctx.fill();
  ctx.globalAlpha = 1;
};

/* ---------------------------------------------------------------- stage */

/** 2D ground under the transparent 3D canvas: theme ground with a soft overhead key-light wash. */
const Backdrop: React.FC = () => {
  const { theme } = useStage();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 120% 90% at 50% 40%, ${theme.ground} 45%, ${theme.groundDeep} 100%)` }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 45% at 50% 18%, ${theme.keyLight}, transparent 70%)`,
          opacity: theme.keyLightStrength * 0.6,
        }}
      />
    </AbsoluteFill>
  );
};

const CAMERAS: Record<VariantProps["aspect"], StudioCamera> = {
  portrait: { position: [0, 3.3, 13.1], target: [0, -0.25, 0], fov: 22 },
  landscape: { position: [0, 2.6, 11.3], target: [0, 0.05, 0], fov: 22 },
};

const PhoneShot: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { theme, aspect, type } = useStage();
  const fontsOk = useFontsGate();
  const screen = useMemo(() => batteryScreen(THEMES[theme.name], type, durationInFrames), [theme.name, type, durationInFrames]);

  const p = frame / (durationInFrames - 1);
  const yaw = interpolate(p, [0, 1], [-0.4, -0.14], { easing: Easing.inOut(Easing.sin) });
  const frost = interpolate(p, [0.05, 1], [0, 0.8], { extrapolateLeft: "clamp", easing: Easing.in(Easing.quad) });
  const bob = Math.sin(p * Math.PI) * 0.04;
  const floorY = -PHONE_UNITS.h / 2 - 0.32;

  if (!fontsOk) return null;
  return (
    <Studio theme={theme.name} width={width} height={height} camera={CAMERAS[aspect.name]} floorY={floorY}>
      <Phone3D theme={theme.name} rotation={[-0.14, yaw, 0.0]} position={[0, bob, 0]} screen={screen} frost={frost} />
    </Studio>
  );
};

const LabPhone: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Backdrop />
    <PhoneShot />
  </StageProvider>
);

const VARIANTS: { id: string; props: VariantProps }[] = [
  { id: "lab-phone3d-portrait", props: { theme: "dark", aspect: "portrait" } },
  { id: "lab-phone3d-landscape", props: { theme: "dark", aspect: "landscape" } },
  { id: "lab-phone3d-portrait-light", props: { theme: "light", aspect: "portrait" } },
  { id: "lab-phone3d-landscape-light", props: { theme: "light", aspect: "landscape" } },
];

export const ThreeLab: React.FC = () => (
  <>
    {VARIANTS.map(({ id, props }) => (
      <Composition
        key={id}
        id={id}
        component={LabPhone}
        durationInFrames={DURATION}
        fps={FPS}
        width={ASPECTS[props.aspect].W}
        height={ASPECTS[props.aspect].H}
        defaultProps={props}
      />
    ))}
  </>
);
