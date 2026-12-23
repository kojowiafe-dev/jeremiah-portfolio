"use client";

import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitWords } from "@/components/ui/Rich";
import { Magnetic } from "@/components/ui/Magnetic";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { HeroCanvas } from "./HeroCanvas";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.15 });
        tl.fromTo(".hero-canvas", { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 2.4, ease: "power2.out" })
          .to(".hero-word", { y: 0, duration: 1.5, stagger: 0.06, ease: "expo.out" }, 0.2)
          .to(".hero-fade", { opacity: 1, duration: 1.2, stagger: 0.08, ease: "power2.out" }, 0.9)
          .fromTo(".hero-rise", { y: 24 }, { y: 0, duration: 1.4, stagger: 0.08 }, 0.9);
        // Also reveal the nav, which shares the hero-fade class.
        const nav = document.querySelector("[data-nav]");
        if (nav) tl.to(nav, { opacity: 1, duration: 1 }, 1.1);

        // Headline drifts up and fades as the hero scrolls away.
        gsap.to(".hero-content", {
          yPercent: -14,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = glow.current!;
        const xTo = gsap.quickTo(el, "x", { duration: 1.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 1.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          xTo(e.clientX - window.innerWidth / 2);
          yTo(e.clientY - window.innerHeight / 2);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28"
    >
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #e2b04a 0%, transparent 60%)" }}
      />
      <div className="hero-canvas absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:opacity-100 md:[mask-image:linear-gradient(100deg,transparent_18%,black_62%)]">
        <HeroCanvas />
      </div>

      <div className="hero-content shell flex flex-1 flex-col justify-between gap-12 pb-10 md:pb-12 [@media(max-height:800px)]:gap-6">
        <div className="hero-fade flex flex-wrap items-center justify-between gap-3">
          <p className="label">
            <span className="text-paper">{site.role}</span>
            <span className="mx-2 text-faint">/</span>
            {site.roleDetail}
          </p>
          <p className="label hidden sm:block">
            {site.location} <span className="mx-2 text-faint">·</span> {site.coordinates}
          </p>
        </div>

        <h1 className="display text-[clamp(3.1rem,min(10.2vw,16svh),10.5rem)]" aria-label={site.hero.headline.join(" ").replace(/\*/g, "")}>
          {site.hero.headline.map((line, i) => (
            <span key={i} className="block" aria-hidden>
              <SplitWords text={line} wordClass="hero-word" />
            </span>
          ))}
        </h1>

        <div className="grid items-end gap-10 md:grid-cols-12">
          <p className="hero-fade hero-rise max-w-md text-[15px] leading-relaxed text-paper/70 md:col-span-5">
            {site.hero.intro}
          </p>
          <div className="hero-fade hero-rise flex flex-wrap items-center gap-6 md:col-span-5 md:col-start-6">
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-paper py-3.5 pl-6 pr-3.5 text-sm font-medium text-ink transition-colors duration-500 hover:bg-accent"
              >
                Explore selected work
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowDownRight size={14} aria-hidden />
                </span>
              </a>
            </Magnetic>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="link-underline pb-0.5 text-sm text-paper/80 hover:text-paper"
            >
              Get in touch
            </a>
          </div>
          <div className="hero-fade hidden items-center justify-end gap-3 md:col-span-2 md:flex" aria-hidden>
            <span className="label">Scroll</span>
            <span className="relative h-12 w-px overflow-hidden bg-line">
              <span className="scroll-line absolute inset-0 bg-paper" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
