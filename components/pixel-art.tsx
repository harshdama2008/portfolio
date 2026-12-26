import { toRuns, type Palette } from "@/lib/pixels";

export function Pixels({ rows, palette }: { rows: string[]; palette: Palette }) {
  return toRuns(rows, palette).map((r) => (
    <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
  ));
}

export function PixelArt({
  rows,
  palette,
  className,
}: {
  rows: string[];
  palette: Palette;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <Pixels rows={rows} palette={palette} />
    </svg>
  );
}
