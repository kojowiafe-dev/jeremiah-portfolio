"use client";

import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const R = 22;
const C = 2 * Math.PI * R;

/** Floating control that doubles as the reading-progress indicator. */
export function BackToTop() {
  const btn = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(() => {
    const el = btn.current!;
    gsap.set(el, { autoAlpha: 0, scale: 0.8 });
    gsap.to(ring.current, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
    let shown = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const next = self.scroll() > window.innerHeight * 0.8;
        if (next === shown) return;
        shown = next;
        gsap.to(el, { autoAlpha: shown ? 1 : 0, scale: shown ? 1 : 0.8, duration: 0.6, ease: "expo.out" });
      },
    });
    return () => st.kill();
  });

  return (
    <button
      ref={btn}
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Back to top"
      className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink/70 backdrop-blur-md md:bottom-8 md:right-8"
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden>
        <circle cx="28" cy="28" r={R} fill="none" stroke="rgba(236,231,221,0.12)" strokeWidth="1" />
        <circle
          ref={ring}
          cx="28"
          cy="28"
          r={R}
          fill="none"
          stroke="#e2b04a"
          strokeWidth="1.25"
          strokeDasharray={C}
          strokeDashoffset={C}
        />
      </svg>
      <ArrowUp size={16} className="relative transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden />
    </button>
  );
}
