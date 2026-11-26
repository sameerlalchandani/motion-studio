/** Stage ground: near-black #111111 by default, optional 60 px grid (F2) and soft vignette. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLOR } from "../style/tokens";

type Props = { color?: string; grid?: boolean; vignette?: number; tint?: string; tintOpacity?: number };

export const Ground: React.FC<Props> = ({ color = COLOR.groundDark, grid = false, vignette = 0.5, tint, tintOpacity = 0 }) => (
  <AbsoluteFill style={{ background: color }}>
    {grid ? (
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLOR.grid.lineDark} 1px, transparent 1px), linear-gradient(90deg, ${COLOR.grid.lineDark} 1px, transparent 1px)`,
          backgroundSize: `${COLOR.grid.pitch}px ${COLOR.grid.pitch}px`,
        }}
      />
    ) : null}
    {tint && tintOpacity > 0 ? (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 45% at 50% 50%, ${tint}, transparent 70%)`, opacity: tintOpacity }} />
    ) : null}
    {vignette > 0 ? (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 48%, transparent 55%, rgba(0,0,0,${vignette}) 100%)` }} />
    ) : null}
  </AbsoluteFill>
);
