import { ImageResponse } from "next/og";
import { cup, cupPalette, toDataUri } from "@/lib/pixels";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#eadccd",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={toDataUri([{ rows: cup, y: 4 }], cupPalette, 16, 16)} width={128} height={128} />
    </div>,
    size,
  );
}
