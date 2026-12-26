"use client";

import { useEffect, useRef, useState } from "react";

const credits = [
  ["Built by", "Harsh Dama"],
  ["Starring", "Next.js"],
  ["Special thanks to", "coffee"],
];

/** Rolls up once each time the footer comes into view, then rests. Static without JS or with reduced motion. */
export function Credits() {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"rest" | "waiting" | "rolling">("rest");

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setState(entry.isIntersecting ? "rolling" : "waiting"),
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="overflow-hidden">
      <dl data-state={state} className="credits space-y-5 py-10 text-center">
        {credits.map(([role, name]) => (
          <div key={role}>
            <dt className="text-sm text-[#c4b3a5]">{role}</dt>
            <dd className="text-xl font-bold">{name}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
