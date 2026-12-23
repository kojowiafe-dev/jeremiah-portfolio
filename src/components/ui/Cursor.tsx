"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A small dot plus a ring that grows over interactive elements.
 * Elements with data-cursor="Label" show that label inside the ring.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const d = dot.current!;
      const r = ring.current!;
      const l = label.current!;
      gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
      const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
      const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
      const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });
      let visible = false;
      let mode: "idle" | "link" | "label" = "idle";

      const setMode = (next: typeof mode, text = "") => {
        if (next === mode && l.textContent === text) return;
        mode = next;
        l.textContent = text;
        gsap.to(r, {
          width: next === "label" ? 96 : next === "link" ? 54 : 32,
          height: next === "label" ? 96 : next === "link" ? 54 : 32,
          backgroundColor: next === "label" ? "rgba(226,176,74,1)" : "rgba(226,176,74,0)",
          borderColor: next === "idle" ? "rgba(236,231,221,0.35)" : "rgba(226,176,74,0.9)",
          duration: 0.5,
          ease: "expo.out",
        });
        gsap.to(l, { autoAlpha: next === "label" ? 1 : 0, duration: 0.3 });
        gsap.to(d, { scale: next === "idle" ? 1 : 0, duration: 0.3 });
      };

      const move = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.set([d, r], { x: e.clientX, y: e.clientY });
          gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
        const target = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role=button]");
        if (!target) setMode("idle");
        else if (target.hasAttribute("data-cursor")) setMode("label", target.getAttribute("data-cursor") ?? "");
        else setMode("link");
      };
      const leave = () => {
        visible = false;
        gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div className="cursor-root pointer-events-none fixed inset-0 z-[70]" aria-hidden>
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-paper opacity-0" />
      <div
        ref={ring}
        className="fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-paper/35 opacity-0"
      >
        <span ref={label} className="label !text-[10px] !tracking-[0.12em] !text-ink opacity-0" />
      </div>
    </div>
  );
}
