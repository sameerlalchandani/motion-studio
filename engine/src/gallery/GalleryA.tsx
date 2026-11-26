/**
 * Library gallery A (read-only showcase): one 3–6 s demo per component in src/components/library/{type,ui,transitions}.
 * Registers gallery-a-<demo>-<aspect>-<theme> for all four variants. The corner label is gallery-only.
 */
import React from "react";
import { AbsoluteFill, Composition, Folder, useCurrentFrame, useVideoConfig } from "remotion";
import { ASPECTS, StageProvider, useStage, type Meaning, type TypeSet, type VariantProps } from "../style/theme";
import { useFontsGate } from "../style/useFontsGate";
import { Environment, shadow } from "../components/v2/Environment";
import { Callout, KineticHeadline, LowerThird, QuoteCard, StatBlock, TitleCard } from "../components/library/type";
import { AppWindow, ChatBubbles, Cursor, PhoneFrame2D, SearchBar, ToastStack, UICard } from "../components/library/ui";
import { ElementCarry, IrisTransition, MaskWipe, PushTransition, ShapeExpandTransition, WhipBlur } from "../components/library/transitions";
import { react } from "../lib/motion";

const TYPE: TypeSet = { display: "Funnel Display", text: "Instrument Sans", mono: "Geist Mono" };
const FPS = 30;

// ------------------------------------------------------------------ shared demo bits
const useBox = () => {
  const { aspect, isPortrait } = useStage();
  const { width: W, height: H } = useVideoConfig();
  const s = aspect.safe;
  const st = aspect.stage;
  return { W, H, u: aspect.unit, s, st, cx: (s.x0 + s.x1) / 2, cy: (st.y0 + st.y1) / 2, isPortrait };
};

/** Absolute box over the safe area; children centred vertically. */
const SafeBox: React.FC<{ children: React.ReactNode; align?: "flex-start" | "center" }> = ({ children, align = "flex-start" }) => {
  const { s } = useBox();
  return (
    <div style={{ position: "absolute", left: s.x0, top: s.y0, width: s.x1 - s.x0, height: s.y1 - s.y0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: align }}>
      {children}
    </div>
  );
};

/** Centre children on a point. */
const At: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)" }}>{children}</div>
);

/** A full scene for transition demos: its own environment and one word. */
const Scene: React.FC<{ word: string; sub: string; tint: Meaning; seed?: number; children?: React.ReactNode }> = ({ word, sub, tint, seed = 3, children }) => {
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  return (
    <AbsoluteFill>
      <Environment tint={theme.meaning[tint]} tintStrength={0.9} seed={seed} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ fontFamily: type.display, fontWeight: 700, fontSize: 170 * u, lineHeight: 1, letterSpacing: "-0.03em", color: theme.text }}>{word}</div>
        <div style={{ fontFamily: type.text, fontSize: 36 * u, marginTop: 20 * u, color: theme.textMuted }}>{sub}</div>
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

const Icon: React.FC<{ kind: "bolt" | "snow" | "sun"; size: number }> = ({ kind, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    {kind === "bolt" ? <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" fill="currentColor" stroke="none" /> : null}
    {kind === "snow" ? <path d="M12 2 V22 M3.3 7 L20.7 17 M3.3 17 L20.7 7 M9 3.5 L12 6 L15 3.5 M9 20.5 L12 18 L15 20.5" /> : null}
    {kind === "sun" ? <><circle cx={12} cy={12} r={4.5} /><path d="M12 2 V4.5 M12 19.5 V22 M2 12 H4.5 M19.5 12 H22 M4.9 4.9 L6.7 6.7 M17.3 17.3 L19.1 19.1 M4.9 19.1 L6.7 17.3 M17.3 6.7 L19.1 4.9" /></> : null}
  </svg>
);

// ------------------------------------------------------------------ type demos
const KineticDemo: React.FC = () => (
  <>
    <SafeBox>
      <KineticHeadline at={6} outAt={62} text={"Cold makes your\nbattery lie"} emphasis={["lie"]} emphasisMeaning="danger" mark />
    </SafeBox>
    <SafeBox>
      <KineticHeadline at={70} mode="line" text={"Same charge.\nLess voltage."} emphasis={["voltage"]} emphasisMeaning="cold" />
    </SafeBox>
  </>
);

const LowerThirdDemo: React.FC = () => <LowerThird at={12} outAt={92} name="Maya Okafor" role="Battery researcher, cold-climate lab" meaning="cold" />;

const CellObject: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => {
  const { theme } = useStage();
  const box = theme.meaningBox("cold");
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: theme.surface, border: `1px solid ${theme.hairline}`, boxShadow: shadow(theme, 30), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: r * 1.3, height: r * 1.3, borderRadius: "50%", background: box.fill, border: `1.5px solid ${box.stroke}66` }} />
    </div>
  );
};

const CalloutDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  const r = (isPortrait ? 210 : 260) * u;
  const y = isPortrait ? cy : cy - 20 * u;
  const A = isPortrait
    ? { point: { x: cx - 70 * u, y: y - r * 0.55 }, label: { x: cx + 36 * u, y: y - r - 150 * u } }
    : { point: { x: cx + r * 0.45, y: y - r * 0.5 }, label: { x: cx + r + 170 * u, y: y - r * 0.75 } };
  const B = isPortrait
    ? { point: { x: cx + 80 * u, y: y + r * 0.5 }, label: { x: cx - 36 * u, y: y + r + 150 * u } }
    : { point: { x: cx - r * 0.55, y: y + r * 0.35 }, label: { x: cx - r - 170 * u, y: y + r * 0.7 } };
  return (
    <>
      <CellObject cx={cx} cy={y} r={r} />
      <Callout at={10} outAt={96} {...A} text="Electrolyte" sub="Thickens below 0 °C" meaning="cold" />
      <Callout at={22} outAt={100} {...B} text="Casing" sub="Loses heat first" meaning="energy" />
    </>
  );
};

const StatDemo: React.FC = () => {
  const { isPortrait, u } = useBox();
  return (
    <SafeBox>
      <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: (isPortrait ? 110 : 200) * u, alignItems: isPortrait ? "flex-start" : "flex-end" }}>
        <StatBlock at={8} value={1250} unit="mAh" caption="Still in the cell, out of reach" meaning="energy" durFrames={46} />
        <StatBlock at={8 + react(3)} value={3.4} from={3.92} decimals={2} mode="count" unit="V" caption="What the phone reads" meaning="danger" fontSize={(isPortrait ? 130 : 150) * u} durFrames={40} />
      </div>
    </SafeBox>
  );
};

const QuoteDemo: React.FC = () => {
  const { isPortrait, u } = useBox();
  return (
    <SafeBox align="center">
      <QuoteCard at={8} quote="It isn't empty. The cold just makes the charge harder to reach." name="Maya Okafor" role="battery researcher" width={(isPortrait ? 880 : 1180) * u} />
    </SafeBox>
  );
};

const TitleDemo: React.FC = () => <TitleCard at={8} outAt={98} index="02" title="Inside the cell" sub="What the cold actually does to lithium" />;

// ------------------------------------------------------------------ ui demos
const Skeleton: React.FC<{ w: string; h: number; mt?: number }> = ({ w, h, mt = 0 }) => {
  const { theme } = useStage();
  return <div style={{ width: w, height: h, marginTop: mt, borderRadius: h / 2, background: theme.hairline }} />;
};

const WindowDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  const { theme, type } = useStage();
  const box = theme.meaningBox("danger");
  return (
    <At x={cx} y={cy}>
      <AppWindow at={6} url="lab.local/cells/health" width={isPortrait ? 880 * u : 1300} height={isPortrait ? 980 * u : 700} bodyStyle={{ padding: 48 * u }}>
        <div style={{ fontFamily: type.text, fontWeight: 600, fontSize: 44 * u, color: theme.text }}>Cell health</div>
        <Skeleton w="46%" h={16 * u} mt={18 * u} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ marginTop: 30 * u, padding: 26 * u, borderRadius: 18 * u, display: "flex", alignItems: "center", gap: 20 * u, background: i === 2 ? box.fill : theme.ground, border: `1px solid ${i === 2 ? `${box.stroke}66` : theme.hairline}` }}>
            <div style={{ width: 22 * u, height: 22 * u, borderRadius: "50%", background: i === 2 ? theme.meaning.danger : theme.textFaint }} />
            <Skeleton w={`${[52, 38, 60, 44][i]}%`} h={14 * u} />
            <div style={{ marginLeft: "auto", fontFamily: type.mono, fontSize: 28 * u, color: i === 2 ? theme.meaning.danger : theme.textMuted }}>{["3.91 V", "3.88 V", "3.40 V", "3.86 V"][i]}</div>
          </div>
        ))}
      </AppWindow>
    </At>
  );
};

const PhoneDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  const { theme, type } = useStage();
  const w = (isPortrait ? 470 : 480) * u;
  return (
    <At x={cx} y={cy}>
      <PhoneFrame2D at={6} width={w}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: w * 0.09 }}>
          <div style={{ fontFamily: type.text, fontSize: w * 0.05, color: theme.textMuted }}>Battery</div>
          <div style={{ fontFamily: type.mono, fontWeight: 500, fontSize: w * 0.24, letterSpacing: "-0.04em", color: theme.meaning.danger, marginTop: w * 0.01 }}>5%</div>
          <div style={{ height: w * 0.035, borderRadius: w * 0.02, background: theme.hairline, marginTop: w * 0.05, overflow: "hidden" }}>
            <div style={{ width: "5%", height: "100%", background: theme.meaning.danger }} />
          </div>
          <div style={{ fontFamily: type.text, fontSize: w * 0.042, color: theme.textMuted, marginTop: w * 0.06 }}>Low temperature detected</div>
        </div>
      </PhoneFrame2D>
    </At>
  );
};

const CardDemo: React.FC = () => {
  const { isPortrait, u } = useBox();
  const w = (isPortrait ? 780 : 640) * u;
  return (
    <SafeBox align="center">
      <div style={{ display: "flex", flexDirection: isPortrait ? "column" : "row", gap: 40 * u }}>
        <UICard at={6} width={w} meaning="cold" icon={<Icon kind="snow" size={44 * u} />} title="Cold slows the ions" body="Lithium crosses the electrolyte more slowly below freezing." metric={{ value: 38, unit: "% slower" }} />
        <UICard at={6 + react(2)} width={w} meaning="ok" icon={<Icon kind="sun" size={44 * u} />} title="Warmth brings it back" body="Ten minutes in a pocket restores the reading." metric={{ value: 20, unit: "% restored" }} />
      </div>
    </SafeBox>
  );
};

const SearchDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  return (
    <At x={cx} y={cy}>
      <SearchBar at={6} query="why does my phone die in the cold" width={(isPortrait ? 860 : 1200) * u} />
    </At>
  );
};

const CursorDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  const { theme, type } = useStage();
  const f = useCurrentFrame();
  const labels = ["Settings", "Battery", "Optimise"];
  const pos = labels.map((_, i) => (isPortrait ? { x: cx, y: cy - 220 * u + i * 220 * u } : { x: cx - 420 * u + i * 420 * u, y: cy }));
  const clicks = [44, 92];
  const clicked = [0, 2];
  const path = [
    { x: cx + 300 * u, y: cy + (isPortrait ? 520 : 300) * u, frame: 0 },
    { x: pos[0].x + 40 * u, y: pos[0].y + 8 * u, frame: 42 },
    { x: pos[2].x + 30 * u, y: pos[2].y + 10 * u, frame: 90 },
    { x: pos[2].x + 160 * u, y: pos[2].y + 140 * u, frame: 122 },
  ];
  return (
    <>
      {labels.map((l, i) => {
        const on = clicked.includes(i) && f >= clicks[clicked.indexOf(i)];
        const box = theme.meaningBox("brand");
        return (
          <At key={l} x={pos[i].x} y={pos[i].y}>
            <div style={{ padding: `${24 * u}px ${54 * u}px`, borderRadius: 999, fontFamily: type.text, fontWeight: 600, fontSize: 34 * u, color: on ? theme.meaning.brand : theme.text, background: on ? box.fill : theme.surface, border: `1px solid ${on ? `${box.stroke}88` : theme.hairline}`, boxShadow: shadow(theme, 14) }}>{l}</div>
          </At>
        );
      })}
      <Cursor path={path} clicks={clicks} />
    </>
  );
};

const ToastDemo: React.FC = () => {
  const { s, u } = useBox();
  return (
  <ToastStack
    y={s.y0 + 90 * u}
    items={[
      { at: 10, outAt: 118, title: "Battery low", body: "5% remaining. Connect a charger.", meta: "now", meaning: "danger" },
      { at: 42, title: "Low temperature", body: "Charging paused until the phone warms up", meta: "now", meaning: "cold" },
      { at: 74, title: "Charge restored", body: "Back to 20% after warming", meta: "now", meaning: "ok" },
    ]}
  />
  );
};

const ChatDemo: React.FC = () => {
  const { cx, cy, u, isPortrait } = useBox();
  return (
    <At x={cx} y={cy}>
      <ChatBubbles
        width={(isPortrait ? 880 : 1000) * u} height={(isPortrait ? 960 : 860) * u}
        messages={[
          { at: 30, from: "them", text: "My phone died at 20% this morning" },
          { at: 62, from: "me", text: "Was it cold out?" },
          { at: 104, from: "them", text: "Like minus eight. Why?" },
          { at: 136, from: "me", text: "The charge is still there. Warm it up and watch it come back." },
        ]}
      />
    </At>
  );
};

// ------------------------------------------------------------------ transition demos
const SceneA: React.FC<{ children?: React.ReactNode }> = ({ children }) => <Scene word="Cold" sub="The reading drops" tint="cold" seed={3}>{children}</Scene>;
const SceneB: React.FC = () => <Scene word="Warm" sub="The charge comes back" tint="energy" seed={11} />;

const MaskWipeDemo: React.FC = () => <MaskWipe at={30} durFrames={22} angle={20} edge="energy" from={<SceneA />} to={<SceneB />} />;

const IrisDemo: React.FC = () => {
  const { cx, u, s } = useBox();
  const { theme, type } = useStage();
  const btn = { x: cx, y: s.y1 - 160 * u };
  const h = 96 * u;
  return (
    <IrisTransition at={34} durFrames={22} origin={btn} startRadius={h / 2} ring="energy"
      from={
        <SceneA>
          <At x={btn.x} y={btn.y}>
            <div style={{ height: h, padding: `0 ${56 * u}px`, borderRadius: h / 2, display: "flex", alignItems: "center", background: theme.meaning.energy, color: theme.ground, fontFamily: type.text, fontWeight: 600, fontSize: 34 * u }}>Warm up</div>
          </At>
        </SceneA>
      }
      to={<SceneB />}
    />
  );
};

const PushDemo: React.FC = () => <PushTransition at={30} durFrames={20} direction="left" outgoingTravel={0.3} from={<SceneA />} to={<SceneB />} />;

const ShapeDemo: React.FC = () => {
  const { cx, cy, u } = useBox();
  const { theme, type } = useStage();
  return (
    <ShapeExpandTransition at={30} durFrames={30} popFrames={10} origin={{ x: cx, y: cy + 300 * u }} size={150 * u} shape="circle" color={theme.meaning.brand}
      from={<SceneA />}
      to={
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <KineticHeadline at={62} text="Next chapter" align="center" style={{ color: theme.ground, fontFamily: type.display }} />
        </AbsoluteFill>
      }
    />
  );
};

const WhipDemo: React.FC = () => <WhipBlur at={30} durFrames={14} direction="left" from={<SceneA />} to={<SceneB />} />;

const CarryDemo: React.FC = () => {
  const { cx, u, isPortrait, s } = useBox();
  const { theme, type } = useStage();
  const f = useCurrentFrame();
  const at = 40, d = 26;
  const t = (isPortrait ? 250 : 300) * u;
  const gap = 70 * u;
  const tiles = [-1, 0, 1].map((i) => ({ x: cx - t / 2 + i * (t + gap), y: isPortrait ? 760 : 380, w: t, h: t }));
  const hero = isPortrait ? { x: cx - 330, y: 520, w: 660, h: 660 } : { x: cx - 300, y: s.y0 + 60, w: 600, h: 600 };
  const vals = ["3.91 V", "20%", "18 °C"];
  const tile = (v: string, size: number) => (
    <div style={{ width: "100%", height: "100%", boxSizing: "border-box", background: theme.surface, border: `1px solid ${theme.hairline}`, borderRadius: size * 0.1, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.mono, fontWeight: 500, fontSize: size * 0.2, color: theme.text }}>{v}</div>
  );
  const swapped = f >= at;
  return (
    <>
      {swapped ? <Environment tint={theme.meaning.energy} tintStrength={0.9} seed={11} /> : null}
      {!swapped
        ? tiles.map((r, i) => (i === 1 ? null : (
            <div key={i} style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, boxShadow: shadow(theme, 20), borderRadius: r.w * 0.1 }}>
              {tile(vals[i], r.w)}
            </div>
          )))
        : null}
      <ElementCarry at={at} durFrames={d} from={tiles[1]} to={hero} mode="scale" arc style={{ boxShadow: shadow(theme, 36), borderRadius: hero.w * 0.1 }}>
        {tile(vals[1], hero.w)}
      </ElementCarry>
      <div style={{ position: "absolute", left: s.x0, width: s.x1 - s.x0, top: hero.y + hero.h + 70 * u, display: "flex", justifyContent: "center" }}>
        <KineticHeadline at={at + d - 4} text="Twenty, not five" align="center" fontSize={84 * u} emphasis={["Twenty"]} emphasisMeaning="energy" />
      </div>
    </>
  );
};

// ------------------------------------------------------------------ registry
type Demo = { id: string; name: string; seconds: number; tint?: Meaning; Body: React.FC; bare?: boolean };

const DEMOS: Demo[] = [
  { id: "kinetic-headline", name: "KineticHeadline", seconds: 4.5, Body: KineticDemo },
  { id: "lower-third", name: "LowerThird", seconds: 4, tint: "cold", Body: LowerThirdDemo },
  { id: "callout", name: "Callout", seconds: 4, tint: "cold", Body: CalloutDemo },
  { id: "stat-block", name: "StatBlock", seconds: 4.5, tint: "energy", Body: StatDemo },
  { id: "quote-card", name: "QuoteCard", seconds: 5, tint: "brand", Body: QuoteDemo },
  { id: "title-card", name: "TitleCard", seconds: 4, tint: "brand", Body: TitleDemo },
  { id: "app-window", name: "AppWindow", seconds: 4, Body: WindowDemo },
  { id: "phone-frame", name: "PhoneFrame2D", seconds: 4, tint: "danger", Body: PhoneDemo },
  { id: "ui-card", name: "UICard", seconds: 4, Body: CardDemo },
  { id: "search-bar", name: "SearchBar", seconds: 4, tint: "brand", Body: SearchDemo },
  { id: "cursor", name: "Cursor", seconds: 4.5, Body: CursorDemo },
  { id: "toast", name: "ToastStack", seconds: 5, Body: ToastDemo },
  { id: "chat-bubbles", name: "ChatBubbles", seconds: 6, tint: "brand", Body: ChatDemo },
  { id: "mask-wipe", name: "MaskWipe", seconds: 3, Body: MaskWipeDemo, bare: true },
  { id: "iris", name: "IrisTransition", seconds: 3, Body: IrisDemo, bare: true },
  { id: "push", name: "PushTransition", seconds: 3, Body: PushDemo, bare: true },
  { id: "shape-expand", name: "ShapeExpandTransition", seconds: 3.5, Body: ShapeDemo, bare: true },
  { id: "whip-blur", name: "WhipBlur", seconds: 3, Body: WhipDemo, bare: true },
  { id: "element-carry", name: "ElementCarry", seconds: 4, tint: "cold", Body: CarryDemo },
];

const Label: React.FC<{ name: string }> = ({ name }) => {
  const { theme, type, aspect } = useStage();
  return <div style={{ position: "absolute", left: aspect.safe.x0, top: aspect.safe.y0, fontFamily: type.mono, fontSize: 26, color: theme.textFaint }}>{name}</div>;
};

type GalleryProps = VariantProps & { demo: string };

const DemoFrame: React.FC<{ demo: Demo }> = ({ demo }) => {
  const { theme } = useStage();
  const ok = useFontsGate();
  if (!ok) return null;
  const Body = demo.Body;
  return (
    <AbsoluteFill style={{ background: theme.ground }}>
      {demo.bare ? null : <Environment tint={demo.tint ? theme.meaning[demo.tint] : undefined} tintStrength={0.6} />}
      <Body />
      <Label name={demo.name} />
    </AbsoluteFill>
  );
};

/** Gallery A composition: renders one library demo in one variant. */
export const GalleryA: React.FC<GalleryProps> = ({ theme, aspect, demo }) => {
  const d = DEMOS.find((x) => x.id === demo);
  if (!d) throw new Error(`GalleryA: no demo "${demo}"`);
  return (
    <StageProvider theme={theme} aspect={aspect} type={TYPE}>
      <DemoFrame demo={d} />
    </StageProvider>
  );
};

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** gallery-a-<demo>-<aspect>-<theme> for every library A component. */
export const GalleryACompositions: React.FC = () => (
  <Folder name="gallery-a">
    {DEMOS.flatMap((d) =>
      VARIANTS.map((v) => (
        <Composition key={`${d.id}-${v.aspect}-${v.theme}`} id={`gallery-a-${d.id}-${v.aspect}-${v.theme}`} component={GalleryA}
          durationInFrames={Math.round(d.seconds * FPS)} fps={FPS} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={{ ...v, demo: d.id }} />
      )),
    )}
  </Folder>
);
