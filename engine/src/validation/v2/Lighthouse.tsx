/**
 * Validation 02 · the whole film on one global timeline (only S1, S4, S5 are built).
 * StageProvider → font gate → ParallaxLayers camera (far · focal · near) → screen-space stamp + grain.
 *
 * Type: Instrument Serif (story voice; italic for the last line) + Geist Mono (the machine's clock).
 * Meaning colours: energy = the lamp's light, cold = the sea and rest.
 */
import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
import { ASPECTS, StageProvider, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C } from "../../lib/motion";
import { ParallaxLayers, type RigKey } from "../../components/library/space";
import { anchorRig, geometry, type Geo } from "./layout";
import { FarLayer, FocalLayer, Grain, NearLayer } from "./World";
import { InkLine, LitLine, Stamp } from "./Lines";
import { F, S1_END, TOTAL } from "./timeline";

export const TYPE: TypeSet = { display: "Instrument Serif", text: "Instrument Serif", mono: "Geist Mono" };

/** Camera: S1 slow push · S4 anchored close (cut) → long pull-out · S5 near-still push. */
const cameraKeys = (g: Geo): RigKey[] => {
  const a = anchorRig(g);
  return [
    { at: 0, dur: S1_END, z: 6, x: 30 * g.u, ease: C.drift },
    { at: F.cut4, dur: 1, x: a.x, y: a.y, z: a.z, ease: C.linear },
    { at: F.pullOut, dur: F.pullOutDur, x: 0, y: 0, z: 0, ease: C.drift },
    { at: F.push5, dur: TOTAL - F.push5, z: 3, ease: C.drift },
  ];
};

const Stage: React.FC = () => {
  const ok = useFontsGate();
  const { aspect } = useStage();
  const g = useMemo(() => geometry(aspect), [aspect]);
  if (!ok) return null;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <ParallaxLayers
        keys={cameraKeys(g)}
        layers={[
          { depth: 3, children: <FarLayer g={g} /> },
          {
            depth: 1,
            children: (
              <FocalLayer g={g}>
                <LitLine g={g} block={g.line1} at={F.line1} until={S1_END} />
                <InkLine g={g} block={g.line5} ghostAt={F.ghost} inkAt={F.ink} italic />
              </FocalLayer>
            ),
          },
          { depth: 0.85, children: <NearLayer g={g} /> },
        ]}
      />
      <Stamp g={g} states={[{ at: F.stamp1, text: "04:12" }, { at: F.cut4, text: "06:03" }, { at: F.lampOff, text: "06:03  lamp off" }]} outAt={F.stampOut} />
      <Grain />
    </AbsoluteFill>
  );
};

/** One variant of the full film (global frames). */
export const LighthouseFilm: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);

export const SIZE = (aspect: VariantProps["aspect"]) => ({ width: ASPECTS[aspect].W, height: ASPECTS[aspect].H });
