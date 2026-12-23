"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { navItems, site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

type NavId = (typeof navItems)[number]["id"] | "home";

export function Nav() {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState<NavId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    const triggers = gsap.utils.toArray<HTMLElement>("[data-section]").map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(el.dataset.section as NavId),
      }),
    );
    const top = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setScrolled(self.scroll() > 24),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      top.kill();
    };
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(`#${id}`, { offset: id === "home" ? 0 : -72 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        open
          ? "border-b border-line bg-bg"
          : scrolled
            ? "border-b border-line bg-bg/90 backdrop-blur-xl"
            : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <a
          href="#home"
          onClick={(e) => go(e, "home")}
          className="group display flex items-center gap-2 text-[22px] leading-none tracking-[-0.03em]"
        >
          <span className="size-2.5 rounded-[3px] bg-accent ring-1 ring-fg/15 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          {site.name}
        </a>

        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`group block rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active === item.id ? "bg-card text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full hover:bg-card md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span
                className={`absolute left-0 h-px w-4 bg-fg transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-fg transition-transform duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!open}
      >
        <ul className="shell overflow-hidden">
          {navItems.map((item, i) => (
            <li
              key={item.id}
              className={`border-t border-line transition-[opacity,transform] duration-500 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
            >
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className="display flex items-center justify-between py-4 text-4xl"
              >
                {item.label}
                {active === item.id && <span className="size-1.5 rounded-full bg-fg" aria-hidden />}
              </a>
            </li>
          ))}
          <li className="h-4" aria-hidden />
        </ul>
      </div>
    </header>
  );
}
