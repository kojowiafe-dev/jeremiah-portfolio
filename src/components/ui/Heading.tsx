"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Section heading: display font, with an optional italic serif accent word at the end.
 * Letters rise into view, line by line, when it scrolls in.
 */
export function Heading({
  text,
  accent,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  accent?: string;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: "lines,chars",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 110,
              rotate: 6,
              duration: 1.1,
              stagger: 0.022,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`display ${className}`}>
      {text}
      {accent && (
        <>
          {" "}
          <span className="accent-serif">{accent}</span>
        </>
      )}
    </Tag>
  );
}
