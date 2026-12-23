"use client";

import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { Draggable, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { LocalTime } from "@/components/ui/LocalTime";

/** Sticker looks and resting spots (desktop). Positions are % of the hero. */
const STICKER_STYLES = [
  { cls: "bg-accent text-accent-ink", pos: "right-[8%] top-[17%]", rot: -8 },
  { cls: "bg-fg text-bg", pos: "right-[30%] top-[25%]", rot: 6 },
  { cls: "border border-fg bg-bg text-fg", pos: "right-[12%] top-[33%]", rot: -4 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { lead, rotating, sub, stickers } = site.hero;
  const leadWords = lead.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap
          .timeline({ delay: 0.15 })
          .to(".hero-word", { y: 0, rotate: 0, duration: 1.3, stagger: 0.07, ease: "expo.out" })
          .to(".hero-fade", { opacity: 1, duration: 1, stagger: 0.08, ease: "power2.out" }, "-=0.9")
          .fromTo(
            ".sticker",
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.9, stagger: 0.12, ease: "back.out(2.2)" },
            "-=0.8",
          );

        // Rotating word: each slides up into place, holds, then slides out the top.
        const words = gsap.utils.toArray<HTMLElement>(".rot-word");
        gsap.set(words, { yPercent: 150, autoAlpha: 1 });
        gsap.set(words[0], { yPercent: 0 });
        const cycle = gsap.timeline({ repeat: -1, paused: true });
        words.forEach((w, i) => {
          const next = words[(i + 1) % words.length];
          cycle
            .to(w, { yPercent: -150, duration: 0.7, ease: "expo.inOut" }, "+=2.2")
            .fromTo(
              next,
              { yPercent: 150 },
              { yPercent: 0, duration: 0.7, ease: "expo.inOut", immediateRender: false },
              "<",
            );
        });
        intro.eventCallback("onComplete", () => {
          cycle.play();
        });

        return () => cycle.kill();
      });

      // Reduced motion: no sliding, but the words still change, with a gentle crossfade.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const words = gsap.utils.toArray<HTMLElement>(".rot-word");
        gsap.set(words, { autoAlpha: 0 });
        gsap.set(words[0], { autoAlpha: 1 });
        const cycle = gsap.timeline({ repeat: -1 });
        words.forEach((w, i) => {
          const next = words[(i + 1) % words.length];
          cycle
            .to(w, { autoAlpha: 0, duration: 0.4, ease: "none" }, "+=2.4")
            .to(next, { autoAlpha: 1, duration: 0.4, ease: "none" }, "<");
        });
        return () => cycle.kill();
      });

      // Stickers can be thrown around on desktop.
      mm.add("(min-width: 1024px) and (hover: hover)", () => {
        const drags = Draggable.create(".sticker", {
          bounds: root.current,
          zIndexBoost: true,
          onPress() {
            gsap.to(this.target, { scale: 1.08, duration: 0.2 });
          },
          onRelease() {
            gsap.to(this.target, { scale: 1, duration: 0.5, ease: "back.out(3)" });
          },
        });
        return () => drags.forEach((d) => d.kill());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="home"
      data-section="home"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-28 md:pb-20"
    >
      {/* Stickers: decorative, draggable on desktop. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        {stickers.map((s, i) => {
          const st = STICKER_STYLES[i % STICKER_STYLES.length];
          return (
            <span
              key={s}
              className={`sticker tag pointer-events-auto absolute rounded-full px-5 py-3 text-sm shadow-lg shadow-black/10 ${st.cls} ${st.pos}`}
              style={{ rotate: `${st.rot}deg` }}
            >
              {s}
            </span>
          );
        })}
      </div>

      <div className="shell relative">
        <p className="hero-fade tag mb-8 inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 text-muted">
          <span className="status-dot" aria-hidden />
          {site.availability}
        </p>

        <h1 className="display text-[clamp(3.75rem,13vw,11.5rem)]">
          <span className="sr-only">
            {lead} {rotating.slice(0, -1).join(", ")} and {rotating.at(-1)}.
          </span>
          <span aria-hidden className="block">
            {leadWords.map((w, i) => (
              <span key={i} className="mask mr-[0.18em]">
                <span className="hero-word inline-block">{w}</span>
              </span>
            ))}
          </span>
          {/* All words share one grid cell, so the line is as wide as the longest and never reflows. */}
          <span aria-hidden className="mask block pb-[0.22em] pt-[0.04em]">
            <span className="hero-word inline-grid">
              {rotating.map((w, i) => (
                <span
                  key={w}
                  className={`rot-word accent-serif col-start-1 row-start-1 whitespace-nowrap ${i ? "invisible" : ""}`}
                >
                  <span className="marker">{w}</span>
                </span>
              ))}
            </span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-sm text-lg leading-snug text-muted">
            {sub}
            <br />
            <span className="tag">
              {site.location} · <LocalTime />
            </span>
          </p>

          <div className="hero-fade flex items-center gap-3">
            <Magnetic strength={0.25}>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work", { offset: -72 });
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-fg py-3.5 pl-6 pr-4 text-sm font-medium text-bg"
              >
                See my work
                <span className="grid size-7 place-items-center rounded-full bg-accent text-accent-ink">
                  <ArrowDownRight
                    className="size-4 transition-transform duration-300 group-hover:rotate-[-45deg]"
                    aria-hidden
                  />
                </span>
              </a>
            </Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-fg"
            >
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
