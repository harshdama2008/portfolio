import { ImageResponse } from "next/og";
import { cup, cupPalette, toDataUri } from "@/lib/pixels";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={toDataUri([{ rows: cup, y: 4 }], cupPalette, 16, 16)} width={64} height={64} />,
    size,
  );
}
