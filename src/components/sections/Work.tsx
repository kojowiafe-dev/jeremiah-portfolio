"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { site, type Project } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { ProjectPanel } from "./ProjectPanel";
import { Heading } from "@/components/ui/Heading";

/** Plays the preview film only while the card is hovered. */
function HoverFilm({ src, active }: { src: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) v.play().catch(() => {});
    else v.pause();
  }, [active]);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      className={`absolute inset-0 h-full w-full bg-black object-cover transition-opacity duration-700 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

/** The card's picture, set like an app window (or phone) rising from the bottom edge. */
function Cover({ project, priority, hovered }: { project: Project; priority: boolean; hovered: boolean }) {
  const c = project.cover;
  const lift = "transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3";

  if (c.frame === "phone") {
    return (
      <div
        className={`absolute left-1/2 top-0 w-[52%] max-w-[17rem] -translate-x-1/2 overflow-hidden rounded-[2rem] border-[6px] border-[#222] shadow-2xl shadow-black/60 sm:w-[38%] lg:w-[24%] ${lift}`}
      >
        <Image src={c.src} alt={c.alt} width={780} height={1688} priority={priority} sizes="17rem" className="h-auto w-full" />
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-x-[5%] top-0 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-[#1a1a1a] shadow-2xl shadow-black/60 lg:inset-x-[8%] ${lift}`}
    >
      <div className="flex h-7 items-center gap-1.5 px-3 lg:h-8" aria-hidden>
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
      </div>
      <div className="relative">
        <Image
          src={c.src}
          alt={c.alt}
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 1280px) 64rem, 90vw"
          className="h-auto w-full"
        />
        {project.preview && <HoverFilm src={project.preview} active={hovered} />}
      </div>
    </div>
  );
}

function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const num = String(index + 1).padStart(2, "0");
  // Only fine pointers get the hover film; touch devices see it in the project panel.
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <li className="work-card sticky mb-6 md:mb-10" style={{ top: `calc(5rem + ${index * 14}px)` }}>
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={() => canHover() && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => canHover() && setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-haspopup="dialog"
        data-cursor="view"
        aria-label={`${project.name}: open project details`}
        style={{ "--tint": project.tint } as CSSProperties}
        className="work-inner dark group relative flex w-full origin-top flex-col overflow-hidden rounded-3xl bg-[#101010] text-left lg:aspect-[16/9] lg:max-h-[80svh]"
      >
        {/* Glow in the project's colour, brighter on hover. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(90% 75% at 50% 100%, color-mix(in srgb, var(--tint) 55%, transparent), transparent 70%)",
          }}
        />

        <div className="relative flex items-start justify-between gap-6 p-6 sm:p-8 lg:p-10">
          <div className="min-w-0">
            <p className="tag mb-4 text-white/50">
              {num} · {project.kind} · {project.year}
            </p>
            <h3 className="display text-5xl text-white sm:text-6xl lg:text-7xl">
              {project.name}
            </h3>
            <p className="mt-2 text-[15px] text-white/60 lg:text-lg">{project.tagline}</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-90 lg:size-12">
            <Plus className="size-5" aria-hidden />
          </span>
        </div>

        <div className="relative h-60 sm:h-80 lg:h-auto lg:flex-1">
          <Cover project={project} priority={index === 0} hovered={hovered} />
        </div>

        <div className="work-shade pointer-events-none absolute inset-0 bg-black opacity-0" aria-hidden />
      </button>
    </li>
  );
}

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const root = useRef<HTMLElement>(null);

  // As each card slides over the one before, shrink and dim the one underneath.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card");
        cards.slice(0, -1).forEach((card, i) => {
          const next = cards[i + 1];
          const scrollTrigger = { trigger: next, start: "top bottom", end: "top 20%", scrub: true };
          gsap.to(card.querySelector(".work-inner"), { scale: 0.92, ease: "none", scrollTrigger });
          gsap.to(card.querySelector(".work-shade"), { opacity: 0.5, ease: "none", scrollTrigger });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" data-section="work" className="shell py-24 md:py-32">
      <div className="mb-10 flex items-baseline justify-between md:mb-14">
        <Heading text="Selected" accent="work" className="text-[clamp(3.5rem,10vw,8.5rem)]" />
        <p className="tag text-muted">({String(site.projects.length).padStart(2, "0")})</p>
      </div>

      <ul>
        {site.projects.map((p, i) => (
          <Card key={p.slug} project={p} index={i} onOpen={() => setOpen(p)} />
        ))}
      </ul>

      <div className="mt-24 md:mt-32">
        <h3 className="tag mb-4 text-muted">Also built</h3>
        <ul className="border-t border-line">
          {site.more.map((m) => {
            const row = (
              <>
                <span className="font-medium">{m.name}</span>
                <span className="hidden flex-1 text-muted sm:block">{m.description}</span>
                <span className="ml-auto flex items-center gap-2 text-sm text-faint">
                  {m.status ?? m.year}
                  {m.href && (
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  )}
                </span>
              </>
            );
            const cls = "group flex items-center gap-6 border-b border-line py-5";
            return (
              <li key={m.name} data-reveal>
                {m.href ? (
                  <a href={m.href} target="_blank" rel="noreferrer" className={cls}>
                    {row}
                  </a>
                ) : (
                  <div className={cls}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <ProjectPanel project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
