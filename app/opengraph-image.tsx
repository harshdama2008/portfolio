import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";
import { catBody, catHead, catPalette, toDataUri } from "@/lib/pixels";

export const alt = "Harsh Dama, software engineer. An orange tabby cat naps on a coffee shop counter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const [regular, bold] = await Promise.all(
  ["600", "800"].map((w) => readFile(join(process.cwd(), `assets/nunito-${w}.woff`))),
);

const sleepingEyes = ["O.O.....O.O", ".O.......O."];

export default function OpenGraphImage() {
  const cat = toDataUri(
    [
      { rows: catBody, x: 10, y: 2 },
      { rows: catHead },
      { rows: sleepingEyes, x: 2, y: 7 },
    ],
    catPalette,
    34,
    12,
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "radial-gradient(circle at 80% 10%, #f0e4d6 0%, #fdfbf8 60%)",
        color: "#33261e",
        fontFamily: "Nunito",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px" }}>
        <div style={{ fontSize: 96, fontWeight: 800 }}>{site.name}</div>
        <div style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.35, marginTop: 16, maxWidth: 940 }}>
          {site.tagline}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={cat} width={408} height={144} style={{ position: "absolute", right: 90, bottom: 56 }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 56,
          background: "#c4a78c",
        }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Nunito", data: regular, weight: 600 },
        { name: "Nunito", data: bold, weight: 800 },
      ],
    },
  );
}
