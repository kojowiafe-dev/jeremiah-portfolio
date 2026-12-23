"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".timeline-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 70%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => {
          gsap.fromTo(
            dot,
            { backgroundColor: "#0d0d0c", borderColor: "rgba(236,231,221,0.25)" },
            {
              backgroundColor: "#e2b04a",
              borderColor: "#e2b04a",
              duration: 0.4,
              scrollTrigger: { trigger: dot, start: "top 70%", toggleActions: "play none none reverse" },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" data-section="experience" className="relative py-28 md:py-40">
      <div className="shell">
        <SectionHeader index="04" label="Experience" title="The road *so far.*" aside="Work · Study · Community" />

        <ol className="timeline relative ml-1.5 md:ml-0">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[calc(25%-0.5px)]" />
          <span
            aria-hidden
            className="timeline-fill absolute bottom-0 left-0 top-0 w-px origin-top bg-accent md:left-[calc(25%-0.5px)]"
          />
          {site.journey.map((j) => (
            <li key={`${j.org}-${j.period}`} className="relative grid gap-2 pb-14 pl-8 md:grid-cols-4 md:gap-0 md:pl-0">
              <span
                aria-hidden
                className="timeline-dot absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-accent md:left-1/4"
              />
              <div className="md:pr-10 md:text-right" data-reveal>
                <p className="label">{j.period}</p>
                <p className="label mt-1 text-faint">{j.kind}</p>
              </div>
              <div className="md:col-span-3 md:pl-10" data-reveal>
                <h3 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{j.title}</h3>
                <p className="mt-1 text-sm text-paper/80">
                  {j.href ? (
                    <a href={j.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1">
                      <span className="link-underline">{j.org}</span>
                      <ArrowUpRight size={13} className="text-muted" aria-hidden />
                    </a>
                  ) : (
                    j.org
                  )}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{j.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
