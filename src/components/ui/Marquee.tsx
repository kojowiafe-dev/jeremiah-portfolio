"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * A tilted, endlessly scrolling tape of words. Scrolling the page speeds it up
 * and flips its direction to match.
 */
export function Marquee({
  items,
  tilt = -2,
  className = "",
}: {
  items: string[];
  tilt?: number;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(".marquee-track", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            if (self.direction !== dir) {
              dir = self.direction;
            }
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.3, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, ease: "power2.out" });
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const row = (copy: number) =>
    items.map((w, i) => (
      <span key={`${copy}-${i}`} className="flex items-center" aria-hidden={copy > 0 || undefined}>
        <span className="px-6 md:px-10">{w}</span>
        <span className="text-[0.6em]" aria-hidden>
          ✦
        </span>
      </span>
    ));

  return (
    <div
      ref={root}
      className={`relative z-10 -mx-4 overflow-hidden bg-accent py-4 text-accent-ink md:py-6 ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-track display text-[clamp(2rem,5vw,4rem)] leading-none" aria-hidden>
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
