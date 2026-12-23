"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A small lime dot that trails the pointer. It grows over links and buttons,
 * and becomes a "View" bubble over anything marked data-cursor="view".
 * Fine pointers only; hidden on touch via CSS.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        gsap.to(el, { opacity: 1, duration: 0.3, overwrite: "auto" });
        const t = e.target as Element | null;
        const view = t?.closest?.("[data-cursor='view']");
        const link = !view && t?.closest?.("a, button, [role='button'], .sticker");
        el.classList.toggle("is-view", Boolean(view));
        el.classList.toggle("is-link", Boolean(link));
      };
      const leave = () => gsap.to(el, { opacity: 0, duration: 0.3 });

      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div ref={ref} className="cursor" aria-hidden>
      View
    </div>
  );
}
