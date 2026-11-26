import React from "react";
import { Composition, Folder } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { SignMatch } from "./v1/SignMatch";
import { DURATION } from "./v1/beats";

/**
 * Validation brief 1: "How a passkey replaces your password". Representative test = Scenes 7 + 8
 * (seal signs the challenge → stencil snaps on "match"). Docs: docs/validation/01-tech-passkeys/.
 * Ids: val1-signmatch-<portrait|landscape>-<dark|light>. Test frame 0 = piece frame 494 (beats.ts START).
 */
const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

export const V1Compositions: React.FC = () => (
  <Folder name="val1">
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val1-signmatch-${v.aspect}-${v.theme}`} component={SignMatch}
        durationInFrames={DURATION} fps={30} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </Folder>
);
