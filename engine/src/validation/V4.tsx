import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { ASPECTS, StageProvider, type TypeSet, type VariantProps } from "../style/theme";
import { useFontsGate } from "../style/useFontsGate";
import { SunsetScene } from "./v4/Sunset";
import { DURATION } from "./v4/beats";

/**
 * Validation brief 4: "Why is the sky blue?" (science explainer). Representative test = scenes 7–8, the sunset
 * payoff (estimated timing, no VO). Docs: docs/validation/04-science-blue-sky/.
 * Type: Schibsted Grotesk (display: explainer authority), Instrument Sans (labels: calm, precise), Geist Mono
 * (measurements).
 */
export const TYPE: TypeSet = { display: "Schibsted Grotesk", text: "Instrument Sans", mono: "Geist Mono" };

const Stage: React.FC = () => {
  const ready = useFontsGate();
  return ready ? <SunsetScene /> : <AbsoluteFill />;
};

const Sunset: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** val4-sunset-<aspect>-<theme> */
export const V4Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val4-sunset-${v.aspect}-${v.theme}`} component={Sunset}
        durationInFrames={DURATION} fps={30} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
