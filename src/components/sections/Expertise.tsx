"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Expertise() {
  const [open, setOpen] = useState(0);
  const root = useRef<HTMLElement>(null);

  // Stagger the technologies in whenever a group opens.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          `[data-group="${open}"] .tech`,
          { yPercent: 100, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.035, delay: 0.1 },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [open] },
  );

  return (
    <section ref={root} id="expertise" data-section="about" className="relative py-28 md:py-40">
      <div className="shell">
        <SectionHeader index="02" label="Expertise" title="The tools I *reach for.*" aside="Used in real projects" />

        <ul className="border-t border-line">
          {site.expertise.map((g, i) => {
            const isOpen = open === i;
            return (
              <li key={g.title} data-group={i} className="border-b border-line" data-reveal>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`tech-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[4rem_1fr_1fr_auto] md:py-8"
                >
                  <span className={`label transition-colors duration-500 ${isOpen ? "text-accent" : ""}`}>0{i + 1}</span>
                  <span
                    className={`display text-[clamp(1.8rem,4.4vw,4rem)] transition-all duration-700 ease-[var(--ease-out-expo)] ${
                      isOpen ? "translate-x-0 italic text-paper" : "text-paper/45 group-hover:text-paper/80"
                    }`}
                  >
                    {g.title}
                  </span>
                  <span className="hidden text-sm text-muted md:block">{g.note}</span>
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full border border-line transition-transform duration-700 ease-[var(--ease-out-expo)] ${
                      isOpen ? "rotate-45 border-accent text-accent" : ""
                    }`}
                    aria-hidden
                  >
                    <Plus size={14} />
                  </span>
                </button>
                <div
                  id={`tech-${i}`}
                  className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-6 pb-8 md:grid-cols-[4rem_1fr_1fr_auto] md:pb-10">
                      <ul className="flex flex-wrap gap-2 md:col-start-2 md:col-end-4">
                        {g.items.map((t) => (
                          <li key={t} className="overflow-hidden">
                            <span className="tech inline-block rounded-full border border-line px-4 py-2 font-mono text-[12px] text-paper/85 transition-colors duration-300 hover:border-accent hover:text-accent">
                              {t}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="label md:col-start-2 md:col-end-4">
                        <span className="text-faint">Used in — </span>
                        {g.where}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
