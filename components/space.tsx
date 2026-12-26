import { PixelArt } from "@/components/pixel-art";
import { spacePalette, sprites } from "@/lib/space";

/** One decorative sprite. `delay` keeps neighbours from moving in step. */
export function Floaty({
  sprite,
  className,
  delay = 0,
}: {
  sprite: keyof typeof sprites;
  className: string;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      data-sprite={sprite}
      className={`pointer-events-none absolute ${className}`}
    >
      <div
        className={sprite === "star" ? "twinkle" : "floaty"}
        style={{ animationDelay: `${-delay}s` }}
      >
        <PixelArt rows={sprites[sprite]} palette={spacePalette} className="w-full" />
      </div>
    </div>
  );
}

/** Fills the empty side margins on wide screens and stays put while the page scrolls. */
export function SpaceMargins() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden xl:block">
      <Floaty sprite="star" className="left-[2%] top-[9%] w-3" />
      <Floaty sprite="asteroid" className="left-[4%] top-[20%] w-12" delay={2} />
      <Floaty sprite="star" className="left-[8%] top-[37%] w-4" delay={1} />
      <Floaty sprite="rocket" className="left-[3%] top-[50%] w-12" delay={4} />
      <Floaty sprite="star" className="left-[2%] top-[73%] w-3" delay={2} />
      <Floaty sprite="coin" className="left-[6%] top-[84%] w-8" delay={1} />
      <Floaty sprite="star" className="right-[7%] top-[14%] w-4" delay={3} />
      <Floaty sprite="coin" className="right-[3%] top-[27%] w-8" delay={3} />
      <Floaty sprite="star" className="right-[8%] top-[43%] w-3" delay={1} />
      <Floaty sprite="planet" className="right-[2%] top-[56%] w-20" delay={5} />
      <Floaty sprite="star" className="right-[3%] top-[77%] w-4" />
      <Floaty sprite="asteroid" className="right-[5%] top-[87%] w-9" delay={3} />
    </div>
  );
}
