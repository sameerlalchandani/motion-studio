/**
 * battery-cold-v2: "Why your phone dies in the cold", rebuilt to the v2 studio direction (rev 2,
 * after the critic pass in projects/battery-cold-v2/qc.md).
 * One composition renders all four variants (portrait/landscape × dark/light) via VariantProps.
 *
 * Register: explainer with a premium product feel. Type: Instrument Sans + Geist Mono.
 * Meaning colours: cold = the problem, energy (gold) = the hidden charge and the fix,
 * danger = the false reading, ok = restored.
 *
 * Story / motion intent
 *  1 hook    3D phone rises into a lit studio; frost forms on "lose"; the reading falls 20→5 on "cold"
 *  2 turn    "hiding": the screen reveals the real charge as a gold ghost bar
 *  3 dive    signature move: the camera pushes into that ghost bar, which *becomes* the cell card (match cut)
 *  4 inside  ions stream; "Cold": a cold front sweeps the electrolyte, frost grows from the casing,
 *            ions crawl on "sluggish"; voltage trace dips on "sags"
 *  5 cause   the card shrinks back into the ghost bar; on the phone, the 3.40 V row lights up ("reads the low
 *            voltage"), the status pulses ("panics"), and the ghost collapses into the red 5% ("becomes five")
 *  6 payoff  warm light; frost recedes; the ions speed up again (inset); the reading springs to 20 % on "back"
 */
import React, { useMemo } from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { StageProvider, THEMES, per, useStage, type TypeSet, type VariantProps, type AspectName } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, clamp01, mix, progress, springTo, tween, wiggle } from "../../lib/motion";
import { Environment } from "../../components/v2/Environment";
import { StageCaption } from "../../components/Caption";
import { Cut } from "../../components/v2/TextFx";
import { Studio, type StudioCamera } from "../../three/Studio";
import { Phone3D, PHONE_UNITS } from "../../three/Phone3D";
import { CellV2, VoltReadout, type CellLayout } from "./CellV2";
import { coldScreen, type ScreenState } from "./screen";
import { DURATION, F, PHRASES, t, wf } from "./beats";

export const TYPE: TypeSet = { display: "Instrument Sans", text: "Instrument Sans", mono: "Geist Mono" };

// ---------------------------------------------------------------- state curves (pure functions of frame)
const MORPH_IN = 16; // frames: ghost bar → cell card
const MORPH_OUT = 12; // frames: cell card → ghost bar
const cellEnd = F.backToPhone; // the cell scene hands back to the phone here

const percentAt = (f: number) => {
  if (f < F.charge) return f < F.cold ? 20 : tween(f, F.cold, 14, 20, 5, C.linear); // a live reading falling
  return springTo(f, F.charge, 5, 20, { response: 0.55, damping: 1 });
};
/** the real charge: 20 % while hidden; collapses into the false 5 % across "twenty percent becomes five" */
const ghostAt = (f: number) => (f < F.twenty ? 20 : tween(f, F.twenty, F.five - F.twenty, 20, 5, C.heavy));
const revealAt = (f: number) => (f < F.charge ? progress(f, F.hiding, 10, C.reveal) : 0);
const toneAt = (f: number): ScreenState["tone"] => (f >= F.charge ? "ok" : percentAt(f) < 10 ? "danger" : "neutral");
const statusAt = (f: number): Pick<ScreenState, "status" | "statusTone"> => {
  if (f >= F.back) return { status: "Charge restored", statusTone: "ok" };
  if (f >= F.warm) return { status: "Warming up", statusTone: "warm" };
  if (f >= F.panics) return { status: "Shutting down soon", statusTone: "danger" };
  if (f >= F.lowVolt) return { status: "Low voltage detected", statusTone: "danger" };
  if (f >= F.lose) return { status: "Low temperature detected", statusTone: "cold" };
  return { status: "Battery health normal", statusTone: "muted" };
};
const tempAt = (f: number) => (f < F.warm ? tween(f, F.lose, 40, 18, -8, C.heavy) : tween(f, F.warm, 60, -8, 18, C.drift));
const voltsAt = (f: number) => {
  if (f < F.warm) return f < F.sags - 4 ? tween(f, F.cold, 20, 3.9, 3.62, C.drift) : tween(f, F.sags - 4, 20, 3.62, 3.4, C.heavy);
  return tween(f, F.warm, 50, 3.4, 3.86, C.drift);
};
const screenState = (f: number): ScreenState => ({
  percent: percentAt(f), ghostPercent: ghostAt(f), reveal: revealAt(f),
  highlightVolts: progress(f, F.lowVolt - 2, 6, C.reveal) * (1 - progress(f, F.five + 4, 10, C.drift)),
  statusFlash: f >= F.panics && f < F.panics + 24 ? 0.5 + 0.5 * Math.sin(((f - F.panics) / 24) * Math.PI * 4 - Math.PI / 2) : 0,
  tempC: tempAt(f), volts: voltsAt(f), tone: toneAt(f), ...statusAt(f),
});
const phoneFrost = (f: number) => (f < F.warm ? tween(f, F.lose, 40, 0, 0.4, C.heavy) : tween(f, F.warm + 6, 42, 0.4, 0, C.drift));
const ionSpeed = (f: number) => mix(9, 1.8, progress(f, F.sluggish - 4, 20, C.heavy));
const insetSpeed = (f: number) => mix(1.8, 10, progress(f, F.ionsUp, 18, C.land));
const cellCold = (f: number) => progress(f, F.coldWord, 16, C.heavy);
const cellFrost = (f: number) => tween(f, F.coldWord + 4, 40, 0, 0.65, C.heavy);
const coldTint = (f: number) => (f < F.warm ? tween(f, F.lose, 30, 0, 0.9, C.drift) : tween(f, F.warm, 40, 0.9, 0, C.drift));
const warmTint = (f: number) => tween(f, F.warm, 30, 0, 1, C.drift);

// ---------------------------------------------------------------- layouts per aspect
/** Portrait: phone spans ~y 470–1420 (clear of the IG caption bar); landscape: camera offset puts the phone left. */
const BASE_CAM: Record<AspectName, StudioCamera> = {
  portrait: { position: [0, 3.2, 16.4], target: [0, 0.02, 0], fov: 22 },
  landscape: { position: [2.1, 1.9, 11.6], target: [2.1, -0.1, 0], fov: 22 },
};
/**
 * The ghost charge bar (20 % of the level bar) in phone-local world units, from screen.ts geometry:
 * texture 1050×2183 px over 70×145.5 mm glass (MM = 0.02): x centre 172 px → −0.47, y centre 900 px → +0.255,
 * size 176×60 px → 0.235 × 0.080 units. During the dive the phone turns square to camera so the bar is flat.
 */
const GHOST = { x: -0.47, y: 0.255, z: 0.08, w: 0.235, h: 0.08 };
const DIVE_DIST: Record<AspectName, number> = { portrait: 1.2, landscape: 0.8 };
const diveCam = (a: AspectName): StudioCamera => ({ position: [GHOST.x, GHOST.y, GHOST.z + DIVE_DIST[a]], target: [GHOST.x, GHOST.y, 0], fov: 22 });
/**
 * Where the ghost bar lands on screen on the last dive frame (F.cellIn − 1) → the first frame of the cell
 * card (match cut). MEASURED from renders (gold-pixel bbox + the red 5 % dot that covers its left third),
 * not computed: the display texture sits inside a bezel and the camera projection is easier to measure than
 * to model. Re-measure if the phone model, the screen layout or DIVE_DIST change.
 */
const BAR_RECT: Record<AspectName, CellLayout> = {
  portrait: { cx: 538, cy: 1087, w: 1068, h: 364 },
  landscape: { cx: 977, cy: 647, w: 938, h: 306 },
};
const CELL: Record<AspectName, CellLayout> = {
  portrait: { cx: 540, cy: 835, w: 940, h: 600 },
  landscape: { cx: 720, cy: 470, w: 1000, h: 520 },
};
const INSET: Record<AspectName, CellLayout> = {
  portrait: { cx: 540, cy: 1555, w: 620, h: 150 },
  landscape: { cx: 1440, cy: 800, w: 560, h: 170 },
};

const lerpCam = (a: StudioCamera, b: StudioCamera, p: number): StudioCamera => ({
  position: [mix(a.position[0], b.position[0], p), mix(a.position[1], b.position[1], p), mix(a.position[2], b.position[2], p)],
  target: [mix(a.target[0], b.target[0], p), mix(a.target[1], b.target[1], p), mix(a.target[2], b.target[2], p)],
  fov: mix(a.fov, b.fov, p),
});
const lerpRect = (a: CellLayout, b: CellLayout, p: number): CellLayout => ({ cx: mix(a.cx, b.cx, p), cy: mix(a.cy, b.cy, p), w: mix(a.w, b.w, p), h: mix(a.h, b.h, p) });

// ---------------------------------------------------------------- scenes
const PhoneScene: React.FC<{ part: "open" | "close" }> = ({ part }) => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const screen = useMemo(() => coldScreen(THEMES[theme.name], type, screenState), [theme.name, type]);
  const base = BASE_CAM[aspect.name];
  const settle: StudioCamera = { ...base, position: [base.position[0], base.position[1], base.position[2] * 0.97] }; // final slow push
  const dive = diveCam(aspect.name);
  // 1 = fully in the dive pose (camera on the ghost bar, phone square to camera)
  const inDive = part === "open" ? progress(f, F.dive, F.cellIn - 1 - F.dive, C.heavy) : 1 - progress(f, cellEnd, 22, C.land);
  const cam =
    part === "open"
      ? lerpCam(base, dive, inDive)
      : lerpCam(lerpCam(dive, base, 1 - inDive), settle, progress(f, F.back, DURATION - F.back, C.drift));
  const rise = part === "open" ? tween(f, -6, 26, -3.2, 0, C.land) : 0; // already moving on frame 0
  const wRaw = wiggle(f, { yaw: 0.05, pitch: 0.02, y: 0.03 }, { freq: 0.22, seed: part === "open" ? 4 : 9 });
  const calm = 1 - inDive; // the phone turns square to camera and stops drifting as we dive
  const w = { yaw: wRaw.yaw * calm, pitch: wRaw.pitch * calm, y: wRaw.y * calm };
  const floorY = -PHONE_UNITS.h / 2 - 0.18;
  const warm = warmTint(f);
  return (
    <>
      {warm > 0.01 ? ( // warm key behind the phone: the fix arrives as light
        <AbsoluteFill style={{ opacity: warm, background: `radial-gradient(${per(aspect.name, { portrait: "60% 32% at 50% 42%", landscape: "30% 55% at 39% 45%" })}, ${theme.meaning.energy}${theme.name === "dark" ? "66" : "4D"}, transparent 75%)` }} />
      ) : null}
      <Studio theme={theme.name} width={aspect.W} height={aspect.H} camera={cam} floorY={floorY}>
        <Phone3D theme={theme.name} rotation={[-0.12 * calm + w.pitch, -0.3 * calm + w.yaw, 0]} position={[0, rise + w.y, 0]} screen={screen} frost={phoneFrost(f)} />
      </Studio>
      <Readings part={part} />
    </>
  );
};

/** Paired readouts. Landscape: right column. Portrait: the band under the phone (y 1470–1640). */
const Readings: React.FC<{ part: "open" | "close" }> = ({ part }) => {
  const f = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const portrait = aspect.name === "portrait";
  // leave before the dive / hide while the inset cell plays
  const away = part === "open" ? progress(f, F.dive, 6, C.leave) : progress(f, F.ionsUp - 8, 6, C.leave) * (1 - progress(f, F.charge - 2, 8, C.land));
  if (away >= 0.999) return null;
  const pos = (i: number) =>
    portrait ? { left: i === 0 ? 120 : 600, top: 1470, width: 380 } : { left: 1180, top: 250 + i * 260, width: 560 };
  const item = (i: number, label: string, value: string, unit: string, color: string, at: number) => (
    <Cut at={at} style={{ position: "absolute", ...pos(i), fontFamily: type.text, opacity: 1 - away, transform: `translateY(${away * -24}px)` }}>
      <div style={{ fontSize: 28, fontWeight: 500, color: theme.textMuted }}>{label}</div>
      <div style={{ fontFamily: type.mono, fontSize: portrait ? 104 : 120, fontWeight: 600, color, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
        {value}<span style={{ fontSize: portrait ? 52 : 60, color: theme.textMuted, marginLeft: 6 }}>{unit}</span>
      </div>
    </Cut>
  );
  const shown = percentAt(f);
  const shownCol = f >= F.charge ? theme.meaning.ok : shown < 10 ? theme.meaning.danger : theme.text;
  return (
    <>
      {item(0, "Phone shows", `${Math.round(shown)}`, "%", shownCol, part === "open" ? F.cold : cellEnd)}
      {item(1, f >= F.charge ? "Inside the battery" : "Actually inside", "20", "%", theme.meaning.energy, part === "open" ? F.hiding : cellEnd)}
    </>
  );
};

/** Inset during "the ions speed up": the same cell, warm, ions accelerating. */
const WarmInset: React.FC = () => {
  const f = useCurrentFrame();
  const { aspect, theme, type } = useStage();
  const vis = progress(f, F.ionsUp - 6, 10, C.land) * (1 - progress(f, F.charge - 6, 8, C.leave));
  if (vis <= 0.001) return null;
  const L = INSET[aspect.name];
  return (
    <AbsoluteFill style={{ opacity: vis }}>
      <CellV2 layout={{ ...L, cy: L.cy + (1 - vis) * 30 }} speed={insetSpeed} cold={0} frost={0} warm={1} seed={3} />
      <div style={{ position: "absolute", left: L.cx - L.w / 2, top: L.cy - L.h / 2 - 44, width: L.w, fontFamily: type.text, fontSize: 28, fontWeight: 600, color: theme.meaning.energy }}>
        Warm again: ions move freely
      </div>
    </AbsoluteFill>
  );
};

const CellScene: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const L = CELL[aspect.name];
  const morph = f < cellEnd - MORPH_OUT ? progress(f, F.cellIn, MORPH_IN, C.heavy) : 1 - progress(f, cellEnd - MORPH_OUT, MORPH_OUT, C.whip);
  const rect = lerpRect(BAR_RECT[aspect.name], L, morph);
  const chrome = clamp01((morph - 0.7) / 0.3); // labels/readout only when the card is open
  const labelY = L.cy - L.h / 2 - 70;
  const label = (x: number, text: string, at: number) => (
    <Cut at={at} style={{ position: "absolute", top: labelY, left: x - 200, width: 400, textAlign: "center", fontFamily: type.text, fontSize: 30, fontWeight: 500, color: theme.textMuted, opacity: chrome }}>
      {text}
    </Cut>
  );
  const readout = per(aspect.name, {
    portrait: { x: 140, y: L.cy + L.h / 2 + 150, width: 800, align: "center" as const },
    landscape: { x: 1320, y: 280, width: 460, align: "left" as const },
  });
  const x0 = L.cx - L.w / 2;
  return (
    <AbsoluteFill>
      <CellV2 layout={rect} speed={ionSpeed} cold={cellCold(f)} frost={cellFrost(f)} morph={morph} />
      {label(x0 + L.w * 0.085, "Anode", F.cellIn + 10)}
      {label(L.cx, "Electrolyte", F.liquid)}
      {label(x0 + L.w * 0.915, "Cathode", F.cellIn + 14)}
      <Cut at={F.ions} style={{ position: "absolute", top: L.cy + L.h / 2 + 40, left: L.cx - 320, width: 640, textAlign: "center", fontFamily: type.text, fontSize: 30, fontWeight: 600, color: theme.meaning.energy, opacity: chrome }}>
        Lithium ions carry the charge
      </Cut>
      <div style={{ opacity: chrome }}>
        <VoltReadout x={readout.x} y={readout.y} width={readout.width} volts={voltsAt} danger={f >= F.sags} startFrame={F.voltage} window={[F.cellIn, cellEnd]} align={readout.align} />
      </div>
    </AbsoluteFill>
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const fontsOk = useFontsGate();
  if (!fontsOk) return null;
  return (
    <AbsoluteFill>
      <Environment tints={[{ color: theme.meaning.cold, strength: coldTint(f) }, { color: theme.meaning.energy, strength: warmTint(f) }]} seed={7} />
      {/* match cuts: the ghost bar on the phone screen ⇄ the cell card. No dissolves, no empty frames. */}
      {f < F.cellIn ? <PhoneScene part="open" /> : f < cellEnd ? <CellScene /> : <PhoneScene part="close" />}
      <WarmInset />
      <StageCaption words={t.words} phrases={PHRASES} />
      <Audio src={staticFile(wf.audio)} />
    </AbsoluteFill>
  );
};

export const BatteryColdV2: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
