"use client";

import { useEffect, useRef, useState } from "react";
import { Pixels } from "@/components/pixel-art";
import { catBody, catCoats, catHead, catPaws, catSitting } from "@/lib/pixels";

const NAP_DELAY = 2500;
const EYES = [2, 10]; // left column of each 3px-wide eye

/** Each viewBox ends at the cat's lowest pixel, so it rests on whatever is below it. */
const VIEW = {
  curled: { y: -4, width: 34, height: 18 },
  peek: { y: -4, width: 22, height: 18 },
  sit: { y: 0, width: 19, height: 22 },
};

/** Wakes on hover and watches the cursor. A sitting cat never naps. */
export function Cat({
  label,
  coat = "orange",
  pose = "curled",
  className = "",
}: {
  label: string;
  coat?: keyof typeof catCoats;
  pose?: keyof typeof VIEW;
  className?: string;
}) {
  const palette = catCoats[coat];
  const view = VIEW[pose];
  const svg = useRef<SVGSVGElement>(null);
  const napTimer = useRef<number | undefined>(undefined);
  const [awake, setAwake] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const eyesOpen = awake || pose === "sit";

  // Only follow the cursor while awake, so a sleeping cat costs nothing.
  useEffect(() => {
    if (!awake) return;
    const follow = (e: PointerEvent) => {
      const box = svg.current?.getBoundingClientRect();
      if (!box) return;
      const dx = e.clientX - (box.left + (box.width * 7.5) / view.width);
      const dy = e.clientY - (box.top + box.height * 0.5);
      const x = Math.abs(dx) < 24 ? 0 : Math.sign(dx);
      const y = dy > 24 ? 1 : 0;
      setLook((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [awake, view.width]);

  useEffect(() => () => window.clearTimeout(napTimer.current), []);

  const wake = () => {
    window.clearTimeout(napTimer.current);
    setAwake(true);
  };
  const nap = () => {
    window.clearTimeout(napTimer.current);
    napTimer.current = window.setTimeout(() => setAwake(false), NAP_DELAY);
  };

  return (
    <svg
      ref={svg}
      viewBox={`0 ${view.y} ${view.width} ${view.height}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
      data-awake={awake}
      onPointerEnter={wake}
      onPointerLeave={nap}
      className={className}
    >
      {/* Invisible hit area, so the whole cat reacts and not just its pixels */}
      <rect {...view} fill="transparent" />
      {pose === "curled" && (
        <g transform="translate(10 4)">
          <Pixels rows={catBody} palette={palette} />
        </g>
      )}
      {pose === "sit" ? (
        <g transform="translate(0 12)">
          <Pixels rows={catSitting} palette={palette} />
        </g>
      ) : (
        <g transform="translate(2 11)">
          <Pixels rows={catPaws} palette={palette} />
        </g>
      )}
      <g transform={`translate(0 ${eyesOpen ? 0 : 2})`}>
        <Pixels rows={catHead} palette={palette} />
        {EYES.map((x) =>
          eyesOpen ? (
            <g key={x}>
              <rect x={x} y={6} width={3} height={3} fill="#fff6d8" />
              <rect x={x + 1 + look.x} y={6 + look.y} width={1} height={2} fill="#2b1608" />
            </g>
          ) : (
            <g key={x} fill={palette.O}>
              <rect x={x} y={7} width={1} height={1} />
              <rect x={x + 1} y={8} width={1} height={1} />
              <rect x={x + 2} y={7} width={1} height={1} />
            </g>
          ),
        )}
      </g>
      {!eyesOpen && (
        <g className="cat-z" fill="var(--muted)">
          <path d="M17 -2h4v1h-4zM19 -1h1v1h-1zM18 0h1v1h-1zM17 1h4v1h-4z" />
        </g>
      )}
    </svg>
  );
}
