"use client";

import { useEffect, useRef, useState } from "react";
import { Pixels } from "@/components/pixel-art";
import { catBody, catHead, catPalette, catPaws } from "@/lib/pixels";

const NAP_DELAY = 2500;
const EYES = [2, 10]; // left column of each 3px-wide eye

export function Cat({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const napTimer = useRef<number | undefined>(undefined);
  const [awake, setAwake] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });

  // Only follow the cursor while awake, so a sleeping cat costs nothing.
  useEffect(() => {
    if (!awake) return;
    const follow = (e: PointerEvent) => {
      const box = svg.current?.getBoundingClientRect();
      if (!box) return;
      const dx = e.clientX - (box.left + box.width * 0.22);
      const dy = e.clientY - (box.top + box.height * 0.5);
      const x = Math.abs(dx) < 24 ? 0 : Math.sign(dx);
      const y = dy > 24 ? 1 : 0;
      setLook((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [awake]);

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
      viewBox="0 -4 34 18"
      shapeRendering="crispEdges"
      role="img"
      aria-label="A small orange tabby cat napping on the projects"
      data-awake={awake}
      onPointerEnter={wake}
      onPointerLeave={nap}
      className={className}
    >
      {/* Invisible hit area, so the whole cat reacts and not just its pixels */}
      <rect x="0" y="-4" width="34" height="18" fill="transparent" />
      <g transform="translate(10 4)">
        <Pixels rows={catBody} palette={catPalette} />
      </g>
      <g transform="translate(2 11)">
        <Pixels rows={catPaws} palette={catPalette} />
      </g>
      <g transform={`translate(0 ${awake ? 0 : 2})`}>
        <Pixels rows={catHead} palette={catPalette} />
        {EYES.map((x) =>
          awake ? (
            <g key={x}>
              <rect x={x} y={6} width={3} height={3} fill="#fff6d8" />
              <rect x={x + 1 + look.x} y={6 + look.y} width={1} height={2} fill="#2b1608" />
            </g>
          ) : (
            <g key={x} fill="#6b3413">
              <rect x={x} y={7} width={1} height={1} />
              <rect x={x + 1} y={8} width={1} height={1} />
              <rect x={x + 2} y={7} width={1} height={1} />
            </g>
          ),
        )}
      </g>
      {!awake && (
        <g className="cat-z" fill="var(--muted)">
          <path d="M17 -2h4v1h-4zM19 -1h1v1h-1zM18 0h1v1h-1zM17 1h4v1h-4z" />
        </g>
      )}
    </svg>
  );
}
