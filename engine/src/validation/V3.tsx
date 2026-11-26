import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { LoopTest } from "./v3/LoopTest";
import { DURATION, FPS } from "./v3/beats";

/**
 * Validation brief 3 ("Loop" smart bottle, premium product film): representative test of storyboard
 * scenes S3 + S4 (cap glow → sip → signature cap-ring/app-ring match cut). 3D: render stills with --gl=angle.
 * Ids: val3-glowring-<portrait|landscape>-<dark|light>.
 */
const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

export const V3Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition
        key={`${v.aspect}-${v.theme}`}
        id={`val3-glowring-${v.aspect}-${v.theme}`}
        component={LoopTest}
        durationInFrames={DURATION}
        fps={FPS}
        width={ASPECTS[v.aspect].W}
        height={ASPECTS[v.aspect].H}
        defaultProps={v}
      />
    ))}
  </>
);
