/**
 * Library gallery B: one demo per data / diagram / geo / space component, in all four variants.
 * Composition ids: gallery-b-<demo>-<aspect>-<theme>. The small mono label is gallery-only.
 */
import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { ASPECTS, StageProvider, useStage, type AspectName, type ThemeName, type TypeSet, type VariantProps } from "../style/theme";
import { useFontsGate } from "../style/useFontsGate";
import { Environment, shadow } from "../components/v2/Environment";
import { BarChart, ComparisonSplit, Counter, DonutChart, KPIRow, LineChart, ProgressRing, labelPx, safeSize, toneColor } from "../components/library/data";
import { CycleDiagram, FlowDiagram, NetworkGraph, StepList } from "../components/library/diagram";
import { RouteMap, Timeline } from "../components/library/geo";
import { BeatPulse, CameraRig, ParallaxLayers, Particles } from "../components/library/space";

const TYPE: TypeSet = { display: "Funnel Display", text: "Instrument Sans", mono: "Geist Mono" };

// ---------------------------------------------------------------- frame
const Shell: React.FC<{ name: string; tint?: string; children: React.ReactNode }> = ({ name, tint, children }) => {
  const { theme, type, aspect } = useStage();
  const s = aspect.safe;
  return (
    <AbsoluteFill>
      <Environment tint={tint} tintStrength={0.35} seed={11} />
      <div
        style={{
          position: "absolute", left: s.x0, top: s.y0 + 56, width: s.x1 - s.x0, height: s.y1 - s.y0 - 56,
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.text,
        }}
      >
        {children}
      </div>
      <div style={{ position: "absolute", left: s.x0, top: s.y0, fontFamily: type.mono, fontSize: 22, color: theme.textFaint, letterSpacing: "0.02em" }}>{name}</div>
    </AbsoluteFill>
  );
};

/** usable content box below the label */
const useBox = () => {
  const { aspect } = useStage();
  const s = safeSize(aspect);
  return { w: s.w, h: s.h - 56 };
};

// ---------------------------------------------------------------- data
const BarDemo: React.FC = () => {
  const { isPortrait } = useStage();
  const b = useBox();
  return (
    <BarChart
      at={8} orientation={isPortrait ? "horizontal" : "vertical"} width={b.w} height={isPortrait ? b.h * 0.6 : b.h * 0.8}
      data={[{ label: "Jan", value: 42 }, { label: "Feb", value: 58 }, { label: "Mar", value: 51 }, { label: "Apr", value: 87 }, { label: "May", value: 66 }]}
      highlight={3} highlightTone="energy" format={{ suffix: "k" }}
    />
  );
};

const LineDemo: React.FC = () => {
  const b = useBox();
  const { isPortrait } = useStage();
  return (
    <LineChart
      at={10} drawDur={110} width={b.w} height={isPortrait ? b.h * 0.6 : b.h * 0.85} tone="cold" area
      values={[12, 14, 13, 17, 16, 21, 19, 24, 28, 26, 31, 35, 33, 41]}
      xLabels={["W1", "", "", "", "", "", "W7", "", "", "", "", "", "", "W14"]}
      format={{ suffix: "k" }} follow={{ zoom: 2.4, until: 128 }}
    />
  );
};

const DonutDemo: React.FC = () => {
  const { isPortrait } = useStage();
  return (
    <DonutChart
      at={8} legend={isPortrait ? "below" : "right"} centerLabel="users" format={{ suffix: "k" }}
      segments={[{ label: "Mobile", value: 46, tone: "brand" }, { label: "Desktop", value: 28, tone: "cold" }, { label: "Tablet", value: 14, tone: "ok" }, { label: "Other", value: 8 }]}
    />
  );
};

const CounterDemo: React.FC = () => {
  const { theme, aspect, isPortrait } = useStage();
  const lab = labelPx(aspect);
  const cell = (label: string, node: React.ReactNode) => (
    <div style={{ display: "flex", flexDirection: "column", gap: lab * 0.4, alignItems: "flex-start" }}>
      {node}
      <div style={{ fontSize: lab, color: theme.textMuted }}>{label}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: lab * (isPortrait ? 3 : 6) }}>
      {cell("count mode", <Counter at={8} to={1240500} prefix="$" dur={48} size={Math.round(130 * aspect.unit)} />)}
      {cell("drum mode", <Counter at={14} to={98.6} decimals={1} suffix="%" mode="drum" dur={56} tone="ok" size={Math.round(130 * aspect.unit)} />)}
    </div>
  );
};

const RingDemo: React.FC = () => {
  const { aspect } = useStage();
  return <ProgressRing at={8} value={0.72} from={0.08} tone="ok" label="charged" size={Math.round(460 * aspect.unit)} />;
};

const CompareDemo: React.FC = () => {
  const b = useBox();
  return (
    <ComparisonSplit
      at={6} width={b.w}
      a={{ title: "Lithium-ion", tone: "cold", value: { to: 250, suffix: " Wh/kg" }, rows: ["Proven at scale", "Liquid electrolyte", "Slower to charge"] }}
      b={{ title: "Solid-state", tone: "ok", value: { to: 400, suffix: " Wh/kg" }, rows: ["Still in pilot", "Solid electrolyte", "Faster to charge"] }}
      highlights={[{ at: 84, side: "b" }, { at: 114, side: "b", row: 2 }]}
    />
  );
};

const KPIDemo: React.FC = () => {
  const b = useBox();
  return (
    <KPIRow
      at={8} width={b.w}
      items={[
        { label: "Revenue", value: 4.2, decimals: 1, prefix: "$", suffix: "M", delta: { text: "+18%", tone: "ok", direction: "up" } },
        { label: "Active users", value: 86400, delta: { text: "+6%", tone: "ok", direction: "up" } },
        { label: "Churn", value: 2.4, decimals: 1, suffix: "%", delta: { text: "+0.3 pt", tone: "danger", direction: "up" } },
        { label: "NPS", value: 61, tone: "brand" },
      ]}
    />
  );
};

// ---------------------------------------------------------------- diagram
const FlowDemo: React.FC = () => {
  const b = useBox();
  const { isPortrait } = useStage();
  const P = isPortrait;
  return (
    <FlowDiagram
      at={8} width={b.w} height={P ? b.h * 0.9 : b.h * 0.8}
      nodes={[
        { id: "cap", label: "Capture", sub: "sensor", x: P ? 0.5 : 0.12, y: P ? 0.08 : 0.5 },
        { id: "proc", label: "Process", sub: "on device", x: P ? 0.5 : 0.42, y: P ? 0.36 : 0.5, tone: "brand" },
        { id: "store", label: "Store", x: P ? 0.22 : 0.78, y: P ? 0.66 : 0.22 },
        { id: "notify", label: "Notify", x: P ? 0.78 : 0.78, y: P ? 0.66 : 0.78 },
        { id: "user", label: "User", x: P ? 0.78 : 0.95, y: P ? 0.92 : 0.78, w: P ? undefined : 180 },
      ]}
      edges={[
        { from: "cap", to: "proc" },
        { from: "proc", to: "store" },
        { from: "proc", to: "notify", route: "elbow", tone: "brand", label: "event" },
        { from: "notify", to: "user" },
      ]}
    />
  );
};

const NetDemo: React.FC = () => {
  const b = useBox();
  const { isPortrait } = useStage();
  const ring = (i: number, n: number, r: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: 0.5 + Math.cos(a) * r * (isPortrait ? 1 : 0.62), y: 0.5 + Math.sin(a) * r * (isPortrait ? 0.85 : 1) };
  };
  const outer = ["Auth", "Search", "Billing", "Feed", "Media", "Chat", "Alerts"];
  return (
    <NetworkGraph
      at={6} width={b.w} height={b.h * 0.92}
      nodes={[{ id: "hub", x: 0.5, y: 0.5, label: "Gateway", size: 1.6, tone: "brand" }, ...outer.map((l, i) => ({ id: l, label: l, ...ring(i, outer.length, 0.4) }))]}
      edges={[...outer.map((l) => ["hub", l] as [string, string]), ["Auth", "Search"], ["Feed", "Media"], ["Chat", "Alerts"]]}
      pulses={[
        { edge: ["hub", "Auth"], at: 56, tone: "brand" }, { edge: ["hub", "Feed"], at: 66, tone: "brand" },
        { edge: ["Feed", "Media"], at: 84, tone: "cold" }, { edge: ["hub", "Billing"], at: 96, tone: "energy" },
        { edge: ["Chat", "Alerts"], at: 110, tone: "danger" }, { edge: ["hub", "Chat"], at: 92, tone: "brand" },
      ]}
    />
  );
};

const StepDemo: React.FC = () => (
  <StepList
    at={6} activeAt={[60, 88, 116, 144]}
    steps={[
      { title: "Unplug the charger", detail: "Let the cell rest for a minute" },
      { title: "Warm the phone in a pocket", detail: "Body heat is enough" },
      { title: "Wait for 10 °C or more", detail: "Chemistry speeds back up" },
      { title: "Charge as normal", detail: "The reading recovers" },
    ]}
  />
);

const CycleDemo: React.FC = () => <CycleDiagram at={6} stages={["Plan", "Build", "Measure", "Learn"]} activeAt={[96, 112, 128, 144, 160]} center="Loop" />;

// ---------------------------------------------------------------- geo
const TimelineDemo: React.FC = () => {
  const b = useBox();
  const { isPortrait } = useStage();
  const ev = [
    { t: 1991, label: "First web page", at: 20 },
    { t: 1998, label: "Search goes mainstream", at: 44 },
    { t: 2004, label: "Social feeds", at: 68 },
    { t: 2007, label: "Smartphones", at: 92, tone: "brand" as const },
    { t: 2012, label: "Cloud by default", at: 116 },
    { t: 2016, label: "Voice assistants", at: 140 },
    { t: 2022, label: "Generative AI", at: 164, tone: "energy" as const },
  ];
  return (
    <Timeline
      at={4} events={ev} orientation={isPortrait ? "vertical" : "horizontal"} width={b.w} height={isPortrait ? b.h * 0.95 : b.h * 0.7}
      range={[1988, 2025]} visibleSpan={isPortrait ? 22 : 20} tickEvery={1} tone="cold"
    />
  );
};

// a fictional island chain, lon/lat-like coordinates (no real geography implied)
const ISLANDS: [number, number][][] = [
  [[92.2, 13.6], [92.6, 13.9], [93.0, 13.7], [93.1, 13.2], [92.9, 12.6], [93.0, 12.1], [92.7, 11.7], [92.4, 11.9], [92.3, 12.5], [92.1, 13.0]],
  [[92.5, 11.4], [92.8, 11.5], [92.9, 11.1], [92.7, 10.7], [92.45, 10.9]],
  [[93.4, 12.4], [93.7, 12.5], [93.8, 12.2], [93.5, 12.0], [93.35, 12.15]],
  [[93.6, 10.9], [93.85, 11.0], [93.9, 10.75], [93.7, 10.6]],
];

const RouteDemo: React.FC = () => {
  const b = useBox();
  return (
    <RouteMap
      at={4} width={b.w} height={b.h * 0.95} land={ISLANDS} graticule={0.5} tone="brand" bounds={[91.8, 10.3, 94.2, 14.1]}
      pins={[
        { id: "n", x: 92.75, y: 13.55, label: "North Bay" },
        { id: "c", x: 92.6, y: 12.2, label: "Harbour", side: "left" },
        { id: "e", x: 93.55, y: 12.25, label: "East Cay" },
        { id: "s", x: 93.75, y: 10.8, label: "South Reef", side: "left" },
        { id: "x", x: 92.65, y: 11.1, label: "Lagoon", side: "left" },
      ]}
      route={["n", "c", "e", "s"]}
    />
  );
};

// ---------------------------------------------------------------- space
const Tile: React.FC<{ w: number; h: number; tone?: "brand" | "cold" | "ok" | "energy"; z?: number; label?: string }> = ({ w, h, tone, z = 0, label }) => {
  const { theme, aspect } = useStage();
  const lab = labelPx(aspect);
  return (
    <div
      style={{
        width: w, height: h, borderRadius: lab * 0.6, background: theme.surface, border: `2px solid ${theme.hairline}`,
        boxShadow: shadow(theme, 12 + z * 0.1), transform: `translateZ(${z}px)`, position: "relative", overflow: "hidden",
        display: "flex", alignItems: "flex-end", padding: lab * 0.6, boxSizing: "border-box", fontSize: lab * 0.85, color: theme.textMuted,
      }}
    >
      {tone ? <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: lab * 0.25, background: toneColor(theme, tone) }} /> : null}
      {label}
    </div>
  );
};

const CameraDemo: React.FC = () => {
  const { aspect, isPortrait } = useStage();
  const u = aspect.unit;
  const tw = 240 * u, th = 170 * u, g = 28 * u;
  const cols = isPortrait ? 3 : 4, rows = isPortrait ? 4 : 3;
  const tones = ["brand", undefined, "cold", undefined, "ok", undefined, undefined, "energy", undefined, undefined, "cold", undefined] as const;
  return (
    <AbsoluteFill style={{ left: -aspect.safe.x0, top: -aspect.safe.y0 - 56, width: aspect.W, height: aspect.H }}>
      <CameraRig
        breath={6}
        start={{ z: -260, tilt: 18 }}
        keys={[
          { at: 6, dur: 50, z: 0, tilt: 10, orbit: -10 },
          { at: 64, dur: 44, z: 120, x: 120 * u, y: -40 * u, orbit: 8, tilt: 6 },
          { at: 116, dur: 30, z: 40, x: 0, y: 0, orbit: 0, tilt: 0 },
        ]}
      >
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", transformStyle: "preserve-3d" }}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${tw}px)`, gap: g, transformStyle: "preserve-3d" }}>
            {Array.from({ length: cols * rows }, (_, i) => (
              <Tile key={i} w={tw} h={th} tone={tones[i]} z={tones[i] ? 60 : 0} label={tones[i] ? `card ${i + 1}` : undefined} />
            ))}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

const ParallaxDemo: React.FC = () => {
  const { theme, aspect } = useStage();
  const u = aspect.unit;
  const dots = Array.from({ length: 22 * 14 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ left: -aspect.safe.x0, top: -aspect.safe.y0 - 56, width: aspect.W, height: aspect.H }}>
      <ParallaxLayers
        start={{ x: -160 * u }}
        keys={[{ at: 6, dur: 130, x: 160 * u, z: 12 }]}
        layers={[
          {
            depth: 3,
            children: (
              <div style={{ position: "absolute", inset: "-10%", display: "grid", gridTemplateColumns: "repeat(22, 1fr)", alignItems: "center", justifyItems: "center" }}>
                {dots.map((i) => <div key={i} style={{ width: 6 * u, height: 6 * u, borderRadius: 10, background: theme.textFaint, opacity: 0.6 }} />)}
              </div>
            ),
          },
          {
            depth: 1,
            children: (
              <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 40 * u }}>
                <Tile w={300 * u} h={380 * u} tone="cold" label="depth 1" />
                <Tile w={300 * u} h={380 * u} label="depth 1" />
              </AbsoluteFill>
            ),
          },
          {
            depth: 0.5,
            children: (
              <AbsoluteFill>
                <div style={{ position: "absolute", left: "18%", top: "64%" }}><Tile w={200 * u} h={120 * u} tone="energy" label="depth 0.5" /></div>
                <div style={{ position: "absolute", left: "66%", top: "26%" }}><Tile w={200 * u} h={120 * u} tone="brand" label="depth 0.5" /></div>
              </AbsoluteFill>
            ),
          },
        ]}
      />
    </AbsoluteFill>
  );
};

const ParticlesDemo: React.FC = () => {
  const { theme, type, aspect } = useStage();
  return (
    <AbsoluteFill style={{ left: -aspect.safe.x0, top: -aspect.safe.y0 - 56, width: aspect.W, height: aspect.H }}>
      <Particles count={70} seed={4} at={0} fadeIn={20} />
      <Particles count={24} seed={9} tone="cold" speed={10} opacity={0.5} at={10} />
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.display, fontWeight: 600, fontSize: 96 * aspect.unit, color: theme.text }}>
        −12 °C
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const BeatDemo: React.FC = () => {
  const { theme, type, aspect, isPortrait } = useStage();
  const lab = labelPx(aspect);
  const beats = Array.from({ length: 8 }, (_, i) => 15 + i * 15); // 120 bpm at 30 fps
  const accents = beats.map((_, i) => (i % 4 === 0 ? 1 : 0.55));
  const chip = (label: string) => (
    <div
      style={{
        width: 240 * aspect.unit, height: 240 * aspect.unit, borderRadius: lab, background: theme.surface, border: `2px solid ${theme.hairline}`,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.mono, fontSize: lab * 0.9, color: theme.text,
      }}
    >
      {label}
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: lab * 2.5, alignItems: "center" }}>
      <BeatPulse beats={beats} accents={accents} mode="scale">{chip("scale")}</BeatPulse>
      <BeatPulse beats={beats} accents={accents} mode="brighten">{chip("brighten")}</BeatPulse>
      <BeatPulse beats={beats} accents={accents} mode="glow" tone="energy">{chip("glow")}</BeatPulse>
    </div>
  );
};

// ---------------------------------------------------------------- registry
type Demo = { id: string; name: string; frames: number; tint?: "cold" | "brand" | "energy" | "ok"; Body: React.FC };
const DEMOS: Demo[] = [
  { id: "bar-chart", name: "BarChart", frames: 150, Body: BarDemo },
  { id: "line-chart", name: "LineChart", frames: 180, tint: "cold", Body: LineDemo },
  { id: "donut-chart", name: "DonutChart", frames: 120, Body: DonutDemo },
  { id: "counter", name: "Counter", frames: 120, Body: CounterDemo },
  { id: "progress-ring", name: "ProgressRing", frames: 120, tint: "ok", Body: RingDemo },
  { id: "comparison-split", name: "ComparisonSplit", frames: 165, Body: CompareDemo },
  { id: "kpi-row", name: "KPIRow", frames: 120, Body: KPIDemo },
  { id: "flow-diagram", name: "FlowDiagram", frames: 180, Body: FlowDemo },
  { id: "network-graph", name: "NetworkGraph", frames: 150, tint: "brand", Body: NetDemo },
  { id: "step-list", name: "StepList", frames: 180, Body: StepDemo },
  { id: "cycle-diagram", name: "CycleDiagram", frames: 180, Body: CycleDemo },
  { id: "timeline", name: "Timeline", frames: 195, tint: "cold", Body: TimelineDemo },
  { id: "route-map", name: "RouteMap", frames: 150, Body: RouteDemo },
  { id: "camera-rig", name: "CameraRig", frames: 150, Body: CameraDemo },
  { id: "parallax-layers", name: "ParallaxLayers", frames: 150, Body: ParallaxDemo },
  { id: "particles", name: "Particles", frames: 120, tint: "cold", Body: ParticlesDemo },
  { id: "beat-pulse", name: "BeatPulse", frames: 135, Body: BeatDemo },
];
const BY_ID = Object.fromEntries(DEMOS.map((d) => [d.id, d]));

const Inner: React.FC<{ demo: string }> = ({ demo }) => {
  const ok = useFontsGate();
  const { theme } = useStage();
  if (!ok) return null;
  const d = BY_ID[demo];
  return (
    <Shell name={d.name} tint={d.tint ? theme.meaning[d.tint] : undefined}>
      <d.Body />
    </Shell>
  );
};

type GalleryProps = VariantProps & { demo: string };
const GalleryBDemo: React.FC<GalleryProps> = ({ theme, aspect, demo }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Inner demo={demo} />
  </StageProvider>
);

const VARIANTS: { aspect: AspectName; theme: ThemeName }[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** Library gallery B: gallery-b-<demo>-<aspect>-<theme> for every data/diagram/geo/space component. */
export const GalleryBCompositions: React.FC = () => (
  <>
    {DEMOS.flatMap((d) =>
      VARIANTS.map((v) => (
        <Composition
          key={`${d.id}-${v.aspect}-${v.theme}`} id={`gallery-b-${d.id}-${v.aspect}-${v.theme}`} component={GalleryBDemo}
          durationInFrames={d.frames} fps={30} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={{ ...v, demo: d.id }}
        />
      )),
    )}
  </>
);
