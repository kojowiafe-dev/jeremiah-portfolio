"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { tokenize } from "@/components/ui/Rich";

/** Pinned statement: words light up one by one as you scroll through it. */
export function Philosophy() {
  const root = useRef<HTMLElement>(null);
  const words = tokenize(site.philosophy.statement);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.matchMedia("(min-width: 768px)").matches;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".philo-pin",
            start: isDesktop ? "top top" : "top 75%",
            end: isDesktop ? "+=140%" : "bottom 40%",
            scrub: 0.5,
            pin: isDesktop,
          },
        });
        tl.fromTo(".philo-word", { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none" }).fromTo(
          ".philo-glow",
          { scale: 0.6, opacity: 0 },
          { scale: 1.2, opacity: 0.16, ease: "none" },
          0,
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="philosophy" data-section="experience" className="relative" aria-labelledby="philo-title">
      <div className="philo-pin relative flex min-h-[100svh] items-center overflow-hidden py-28">
        <div
          aria-hidden
          className="philo-glow pointer-events-none absolute left-1/2 top-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl"
          style={{ background: "radial-gradient(circle, #e2b04a 0%, transparent 55%)" }}
        />
        <div className="shell">
          <div className="mb-10 flex items-center gap-4">
            <span className="label text-accent">(05)</span>
            <span id="philo-title" className="label">
              What drives me
            </span>
          </div>
          <p className="display max-w-6xl text-[clamp(2.1rem,5.4vw,5.6rem)] !leading-[1.02]">
            {words.map((w, i) => (
              <span key={i} className={`philo-word ${w.em ? "italic text-accent" : ""}`}>
                {w.word}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="shell pb-28 md:pb-40">
        <ul className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-3">
          {site.philosophy.principles.map((p) => (
            <li key={p.k} data-reveal className="group bg-ink p-8 transition-colors duration-700 hover:bg-ink-2 md:p-10">
              <span className="label text-accent">{p.k}</span>
              <h3 className="mt-10 font-serif text-3xl leading-tight transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
