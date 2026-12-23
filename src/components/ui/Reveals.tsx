"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Wires up declarative scroll animations across the page:
 *  - [data-split]    word-by-word masked reveal of the words inside
 *  - [data-reveal]   fade + rise (batched, staggered)
 *  - [data-clip]     clip-path reveal for media frames
 *  - [data-parallax] vertical drift; value is the travel in percent (e.g. "12")
 *  - [data-rule]     horizontal line drawing in from the left
 * Mounted once, after the sections, so every target exists.
 */
export function Reveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".mask > span");
        gsap.from(words, {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.035,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.set("[data-reveal]", { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 10% 14% 10% round 4px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 4px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "10");
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.6,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    // Late-loading media can shift layout; recompute positions once everything is in.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return null;
}
