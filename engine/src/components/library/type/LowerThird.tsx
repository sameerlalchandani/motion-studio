/**
 * LowerThird: name + role identification bar. A meaning-coloured stripe stands up first, the plate
 * opens from it (clip wipe), the name slides in behind the clip and the role answers on a react()
 * offset. Exit runs the same moves backwards on C.leave, faster than the entrance.
 * Default placement is the bottom-left of the safe area, kept clear of the caption band per aspect.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { per, useStage, type Meaning } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { C, mix, progress, react } from "../../../lib/motion";

export type LowerThirdProps = {
  /** frame the stripe starts to stand up */
  at: number;
  /** frame the plate starts closing; omit to hold */
  outAt?: number;
  name: string;
  role?: string;
  /** stripe colour; default brand */
  meaning?: Meaning;
  side?: "left" | "right";
  /** px from the bottom edge; default sits above the bottom safe line (portrait) or the caption band (landscape) */
  bottom?: number;
  /** size multiplier on top of aspect.unit */
  scale?: number;
};

/** Name + role bar with a stripe-first entrance and a reversed exit. */
export const LowerThird: React.FC<LowerThirdProps> = ({ at, outAt, name, role, meaning = "brand", side = "left", bottom, scale = 1 }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  if (f < at) return null;
  const u = aspect.unit * scale;
  const closing = outAt === undefined ? 0 : progress(f, outAt, 10, C.leave);
  const barOut = outAt === undefined ? 0 : progress(f, outAt + 6, 8, C.leave);
  if (barOut >= 1) return null;
  const bar = progress(f, at, 8, C.whip) * (1 - barOut);
  const open = progress(f, at + 3, 16, C.heavy) * (1 - closing);
  const nameX = mix(-28 * u, 0, progress(f, at + 6, 14, C.land));
  const roleX = mix(-20 * u, 0, progress(f, at + 6 + react(2, 1, fps), 14, C.land));
  const defBottom = per(aspect.name, {
    portrait: height - aspect.safe.y1 + 40 * u,
    landscape: height - (aspect.caption.centerY - aspect.caption.lineHeight * 1.2) + 16 * u,
  });
  const right = side === "right";
  return (
    <div
      style={{
        position: "absolute", bottom: bottom ?? defBottom,
        left: right ? undefined : aspect.safe.x0, right: right ? width - aspect.safe.x1 : undefined,
        display: "flex", flexDirection: right ? "row-reverse" : "row", alignItems: "stretch",
      }}
    >
      <div style={{ width: 8 * u, background: theme.meaning[meaning], transform: `scaleY(${bar})`, transformOrigin: "50% 100%" }} />
      <div
        style={{
          background: theme.surface, border: `1px solid ${theme.hairline}`, boxShadow: shadow(theme, 18),
          padding: `${22 * u}px ${36 * u}px ${24 * u}px`, textAlign: right ? "right" : "left",
          clipPath: right ? `inset(-40% 0 -40% ${(1 - open) * 100}%)` : `inset(-40% ${(1 - open) * 100}% -40% 0)`,
        }}
      >
        <div style={{ fontFamily: type.display, fontWeight: 600, fontSize: 48 * u, lineHeight: 1.1, color: theme.text, whiteSpace: "nowrap", transform: `translateX(${right ? -nameX : nameX}px)` }}>{name}</div>
        {role ? (
          <div style={{ fontFamily: type.text, fontWeight: 400, fontSize: 30 * u, lineHeight: 1.3, marginTop: 6 * u, color: theme.textMuted, whiteSpace: "nowrap", transform: `translateX(${right ? -roleX : roleX}px)` }}>{role}</div>
        ) : null}
      </div>
    </div>
  );
};
