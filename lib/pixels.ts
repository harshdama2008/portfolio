/** Pixel art is stored as rows of characters; each character is a palette key and "." is empty. */
export type Palette = Record<string, string>;
export type Run = { x: number; y: number; w: number; fill: string };

/** Merge neighbouring same-colour pixels in a row so the SVG stays small. */
export function toRuns(rows: string[], palette: Palette): Run[] {
  return rows.flatMap((row, y) => {
    const runs: Run[] = [];
    for (let x = 0; x < row.length; ) {
      let end = x + 1;
      while (row[end] === row[x]) end++;
      const fill = palette[row[x]];
      if (fill) runs.push({ x, y, w: end - x, fill });
      x = end;
    }
    return runs;
  });
}

/** Data URI version, for next/og images. */
export function toDataUri(
  layers: { rows: string[]; x?: number; y?: number }[],
  palette: Palette,
  width: number,
  height: number,
) {
  const rects = layers
    .flatMap(({ rows, x = 0, y = 0 }) =>
      toRuns(rows, palette).map(
        (r) =>
          `<rect x="${r.x + x}" y="${r.y + y}" width="${r.w}" height="1" fill="${r.fill}"/>`,
      ),
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 20}" height="${height * 20}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${rects}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export const catPalette: Palette = {
  O: "#6b3413", // outline
  o: "#f09a3e", // orange coat
  d: "#c96a1c", // tabby stripes
  m: "#8f4212", // forehead "M"
  c: "#fff0d6", // cream muzzle, paws, tail tip
  p: "#f2a08c", // nose and inner ears
};

/** Head: 15 x 12, with the tabby "M" across the forehead. */
export const catHead = [
  "..O.........O..",
  ".OoO.......OoO.",
  ".OpoO.....OopO.",
  ".OpooOOOOOoopO.",
  ".OooomooomoooO.",
  "OoooommommooooO",
  "OoooomomomooooO",
  "OdooooooooooodO",
  "OoooooooooooooO",
  "OddooccpccooddO",
  ".OooocOcOcoooO.",
  "..OOOOOOOOOOO..",
];

/** Curled body and tail: 24 x 10, drawn at (10, 4). */
export const catBody = [
  "......OOOOOOOOOOO.......",
  "....OOoodooodoooOOO.....",
  "..OOoooddoooddooodoOO...",
  ".OooooodddoodddoodddoO..",
  ".OoooooodddoodddooddooO.",
  ".OooooooodoooodooooddoO.",
  ".OoooooOOOOOOOOOOOOoooO.",
  ".OooooOccddooddooddoooO.",
  ".OooooOccddooddooddooO..",
  ".OOOOOOOOOOOOOOOOOOOO...",
];

/** Chest and front paws, seen only once the head lifts. Drawn at (2, 11). */
export const catPaws = ["OooooooooooO", "OccoOccoOooO", "OOOOOOOOOOOO"];

export const cupPalette: Palette = {
  O: "#5c4030",
  w: "#ffffff",
  b: "#c4a78c",
  k: "#8a6650",
};

export const cup = [
  "OOOOOOOOOOOO....",
  "OkkkkkkkkkkOOO..",
  "OwwwwwwwwwwO..O.",
  "ObbbbbbbbbbO..O.",
  "OwwwwwwwwwwO..O.",
  "OwwwwwwwwwwOOO..",
  ".OwwwwwwwwO.....",
  "..OOOOOOOO......",
];

export const lampPalette: Palette = {
  O: "#5c4030",
  n: "#a3856b",
  y: "#f3dfbd",
};

export const lamp = [
  "......OOO......",
  "....OOnnnOO....",
  "..OOnnnnnnnOO..",
  ".OnnnnnnnnnnnO.",
  "OnnnnnnnnnnnnnO",
  "OOOOOOOOOOOOOOO",
  ".....yyyyy.....",
  "......yyy......",
];
