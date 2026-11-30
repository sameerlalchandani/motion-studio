import React from "react";
import { Composition } from "remotion";
import { CANVAS } from "./style/tokens";
import "./style/fonts";
import { PilotVideo, DURATION as PILOT_DURATION } from "./projects/pilot-cold-battery/Video";
import { ThreeLab } from "./three/Lab";
import { BatteryColdV2Compositions } from "./projects/battery-cold-v2";
import { LoopFilmCompositions } from "./projects/loop-film";
import { GalleryACompositions } from "./gallery/GalleryA";
import { GalleryBCompositions } from "./gallery/GalleryB";
import { V1Compositions } from "./validation/V1";
import { V2Compositions } from "./validation/V2";
import { V3Compositions } from "./validation/V3";
import { V4Compositions } from "./validation/V4";
import { V5Compositions } from "./validation/V5";
import { V6Compositions } from "./validation/V6";
import { V7Compositions } from "./validation/V7";
import { V8Compositions } from "./validation/V8";

export const RemotionRoot: React.FC = () => (
  <>
    {/* v1 pilot (kept for before/after comparison) */}
    <Composition id="pilot-cold-battery" component={PilotVideo} durationInFrames={PILOT_DURATION}
      fps={CANVAS.fps} width={CANVAS.width} height={CANVAS.height} />
    {/* 3D lab compositions (Phase B) render <Composition> elements */}
    <ThreeLab />
    {/* v2 example: 4 variants */}
    <BatteryColdV2Compositions />
    <LoopFilmCompositions />
    {/* Training 02 component library gallery (read-only showcase) */}
    <GalleryACompositions />
    <GalleryBCompositions />
    {/* Training 02 validation briefs (representative tests) */}
    <V1Compositions />
    <V2Compositions />
    <V3Compositions />
    <V4Compositions />
    <V5Compositions />
    <V6Compositions />
    <V7Compositions />
    <V8Compositions />
  </>
);
