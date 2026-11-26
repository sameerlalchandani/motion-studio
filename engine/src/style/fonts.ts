import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import { FONT } from "./tokens";
import { FONT_FAMILIES } from "./theme";

/**
 * Bundled OFL fonts (from @fontsource, copied into public/fonts) so renders never depend on the network.
 * v1 reference faces (Figtree, JetBrains Mono) + every v2 family in FONT_FAMILIES.
 */
const v1 = [
  loadFont({ family: FONT.sans, url: staticFile("fonts/figtree-latin-400-normal.woff2"), weight: "400" }),
  loadFont({ family: FONT.sans, url: staticFile("fonts/figtree-latin-700-normal.woff2"), weight: "700" }),
  loadFont({ family: FONT.sans, url: staticFile("fonts/figtree-latin-800-normal.woff2"), weight: "800" }),
  loadFont({ family: FONT.mono, url: staticFile("fonts/jetbrains-mono-latin-400-normal.woff2"), weight: "400" }),
  loadFont({ family: FONT.mono, url: staticFile("fonts/jetbrains-mono-latin-700-normal.woff2"), weight: "700" }),
];

const v2 = Object.entries(FONT_FAMILIES).flatMap(([family, spec]) =>
  spec.weights.map((w) => loadFont({ family, url: staticFile(`fonts/${spec.file}-latin-${w}-normal.woff2`), weight: String(w) })),
);

// italic cut where the family ships one (editorial serif)
const italics = [loadFont({ family: "Instrument Serif", url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"), weight: "400", style: "italic" })];

export const fontsReady = Promise.all([...v1, ...v2, ...italics]);
