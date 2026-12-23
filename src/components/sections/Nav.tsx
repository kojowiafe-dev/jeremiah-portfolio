"use client";

import { useEffect, useRef, useState } from "react";
import { navItems, site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

type NavId = (typeof navItems)[number]["id"];

export function Nav() {
  const { scrollTo, setLocked } = useSmoothScroll();
  const [active, setActive] = useState<NavId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // Track the section in view, scroll state and direction.
  useGSAP(() => {
    const triggers = gsap.utils.toArray<HTMLElement>("[data-section]").map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(el.dataset.section as NavId),
      }),
    );
    const dir = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setScrolled(y > 40);
        setHidden(self.direction === 1 && y > window.innerHeight * 0.9);
      },
    });
    return () => {
      triggers.forEach((t) => t.kill());
      dir.kill();
    };
  });

  // Slide the indicator under the active link.
  useEffect(() => {
    const list = linksRef.current;
    const bar = indicator.current;
    if (!list || !bar) return;
    const place = () => {
      const link = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (!link) return;
      gsap.to(bar, { x: link.offsetLeft, width: link.offsetWidth, duration: 0.7, ease: "expo.out" });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Mobile menu timeline.
  useGSAP(() => {
    const el = overlay.current;
    if (!el) return;
    tl.current = gsap
      .timeline({ paused: true })
      .set(el, { visibility: "visible" })
      .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "expo.inOut" })
      .from(el.querySelectorAll(".menu-link"), { yPercent: 110, stagger: 0.06, duration: 1 }, "-=0.35")
      .from(el.querySelectorAll(".menu-meta"), { autoAlpha: 0, y: 12, stagger: 0.05, duration: 0.8 }, "-=0.8");
  });

  useEffect(() => {
    if (!tl.current) return;
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
    setLocked(open);
  }, [open, setLocked]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Wait for the menu to start closing so the scroll isn't locked.
    requestAnimationFrame(() => scrollTo(id === "home" ? 0 : `#${id}`));
  };

  return (
    <>
      <header
        data-nav
        className={`hero-fade fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "border-b border-line bg-ink/75 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <nav className="shell flex h-16 items-center justify-between md:h-20" aria-label="Primary">
          <a href="#home" onClick={go("home")} className="group flex items-center gap-3" aria-label={`${site.name}, back to top`}>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line font-serif text-lg italic transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
              {site.monogram}
            </span>
            <span className="hidden text-sm tracking-tight sm:inline">{site.name}</span>
          </a>

          <ul ref={linksRef} className="relative hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  data-id={item.id}
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`block px-3 py-2 text-[13px] transition-colors duration-300 ${
                    active === item.id ? "text-paper" : "text-muted hover:text-paper"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <span ref={indicator} aria-hidden className="pointer-events-none absolute bottom-0.5 left-0 h-px w-0 bg-accent" />
          </ul>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2.5 lg:flex">
              <span className="status-dot" aria-hidden />
              <span className="label !text-paper/80">{site.availability}</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[55] flex h-10 items-center gap-3 md:hidden"
            >
              <span className="label !text-paper">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-6" aria-hidden>
                <span className={`absolute left-0 h-px w-full bg-paper transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-paper transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={overlay}
        className="invisible fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 px-5 pb-10 pt-28 md:hidden"
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {navItems.map((item, i) => (
            <li key={item.id} className="overflow-hidden">
              <a
                href={`#${item.id}`}
                onClick={go(item.id)}
                tabIndex={open ? 0 : -1}
                className="menu-link flex items-baseline gap-4 py-1"
              >
                <span className="label text-accent">0{i + 1}</span>
                <span className={`display text-[clamp(3rem,15vw,5rem)] ${active === item.id ? "italic text-accent" : ""}`}>
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-5">
          <p className="menu-meta flex items-center gap-2.5">
            <span className="status-dot" aria-hidden />
            <span className="label !text-paper/80">{site.availability}</span>
          </p>
          <div className="menu-meta flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="text-sm text-paper/80">{site.email}</a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="text-sm text-muted">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
