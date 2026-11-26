/** Colour helpers that only transform theme tokens (no colour of their own). */
const parse = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6);
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
};

/** "r,g,b" from a #hex token (or pass-through when already "r,g,b"). */
export const rgbOf = (token: string) => (token.startsWith("#") ? parse(token).join(",") : token);

export const rgba = (token: string, a: number) => `rgba(${rgbOf(token)},${Math.max(0, Math.min(1, a)).toFixed(4)})`;

/** Mix two #hex tokens (p = 0 → a, 1 → b). */
export const mixHex = (a: string, b: string, p: number) => {
  const A = parse(a), B = parse(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * p));
  return `rgb(${c.join(",")})`;
};
