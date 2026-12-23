"use client";

import { useEffect, useRef } from "react";

type Node = { bx: number; by: number; x: number; y: number; phase: number; glow: number; label?: string };
type Packet = { from: number; to: number; t: number; speed: number; hops: number };

const LABELS = ["api", "auth", "queue", "ledger", "cache", "db", "worker", "cdn"];

/**
 * A quiet network of services. Packets hop between neighbouring nodes like requests
 * moving through a system; the pointer lights up nearby nodes, and a click sends a burst.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let edges: number[][] = [];
    let packets: Packet[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let running = false;
    let lastSpawn = 0;

    // Deterministic pseudo-random so the layout is stable between resizes.
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const build = () => {
      // Layout size, not getBoundingClientRect: the entrance animation scales the canvas.
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seed = 7;
      const cell = w < 640 ? 92 : 118;
      const cols = Math.max(3, Math.ceil(w / cell));
      const rows = Math.max(3, Math.ceil(h / cell));
      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rand() < 0.28) continue;
          const bx = (c + 0.5 + (rand() - 0.5) * 0.8) * (w / cols);
          const by = (r + 0.5 + (rand() - 0.5) * 0.8) * (h / rows);
          nodes.push({ bx, by, x: bx, y: by, phase: rand() * Math.PI * 2, glow: 0 });
        }
      }
      // Label a handful of nodes on larger screens.
      if (w > 768) {
        const picks = nodes.filter((n) => n.bx > w * 0.45).sort(() => rand() - 0.5).slice(0, LABELS.length);
        picks.forEach((n, i) => (n.label = LABELS[i]));
      }
      edges = nodes.map((a, i) =>
        nodes
          .map((b, j) => ({ j, d: (a.bx - b.bx) ** 2 + (a.by - b.by) ** 2 }))
          .filter((o) => o.j !== i)
          .sort((p, q) => p.d - q.d)
          .slice(0, 3)
          .map((o) => o.j),
      );
      packets = [];
    };

    const spawn = (from?: number, hops = 3 + Math.floor(Math.random() * 4)) => {
      if (!nodes.length) return;
      const a = from ?? Math.floor(Math.random() * nodes.length);
      const nb = edges[a];
      if (!nb?.length) return;
      packets.push({ from: a, to: nb[Math.floor(Math.random() * nb.length)], t: 0, speed: 0.008 + Math.random() * 0.01, hops });
    };

    const nearest = (x: number, y: number) => {
      let best = 0;
      let bd = Infinity;
      nodes.forEach((n, i) => {
        const d = (n.x - x) ** 2 + (n.y - y) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const t = time / 1000;

      for (const n of nodes) {
        const drift = reduced ? 0 : 3;
        n.x = n.bx + Math.sin(t * 0.4 + n.phase) * drift;
        n.y = n.by + Math.cos(t * 0.33 + n.phase) * drift;
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        const target = pointer.active ? Math.max(0, 1 - d / 190) : 0;
        n.glow += (target - n.glow) * 0.08;
      }

      // Edges
      ctx.lineWidth = 1;
      edges.forEach((nb, i) => {
        const a = nodes[i];
        for (const j of nb) {
          if (j < i && edges[j].includes(i)) continue;
          const b = nodes[j];
          const g = Math.max(a.glow, b.glow);
          ctx.strokeStyle = g > 0.02 ? `rgba(226,176,74,${0.06 + g * 0.35})` : "rgba(236,231,221,0.065)";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });

      // Packets
      if (!reduced) {
        packets = packets.filter((p) => {
          p.t += p.speed;
          if (p.t >= 1) {
            nodes[p.to].glow = Math.min(1, nodes[p.to].glow + 0.5);
            if (p.hops > 0) {
              const nb = edges[p.to].filter((k) => k !== p.from);
              const next = nb.length ? nb[Math.floor(Math.random() * nb.length)] : p.from;
              p.from = p.to;
              p.to = next;
              p.t = 0;
              p.hops -= 1;
              return true;
            }
            return false;
          }
          return true;
        });
        for (const p of packets) {
          const a = nodes[p.from];
          const b = nodes[p.to];
          const e = p.t < 0.5 ? 2 * p.t * p.t : 1 - (-2 * p.t + 2) ** 2 / 2;
          const x = a.x + (b.x - a.x) * e;
          const y = a.y + (b.y - a.y) * e;
          const tx = a.x + (b.x - a.x) * Math.max(0, e - 0.12);
          const ty = a.y + (b.y - a.y) * Math.max(0, e - 0.12);
          const grad = ctx.createLinearGradient(tx, ty, x, y);
          grad.addColorStop(0, "rgba(226,176,74,0)");
          grad.addColorStop(1, "rgba(226,176,74,0.85)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillStyle = "#f3d27f";
          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nodes
      for (const n of nodes) {
        const a = 0.28 + n.glow * 0.7;
        if (n.label) {
          const s = 4 + n.glow * 2;
          ctx.strokeStyle = `rgba(236,231,221,${0.35 + n.glow * 0.6})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(n.x - s, n.y - s, s * 2, s * 2);
          ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillStyle = `rgba(236,231,221,${0.3 + n.glow * 0.6})`;
          ctx.fillText(n.label, n.x + 10, n.y + 3.5);
        } else {
          ctx.fillStyle = n.glow > 0.05 ? `rgba(243,210,127,${a})` : `rgba(236,231,221,${a})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.4 + n.glow * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      if (!running) return;
      if (time - lastSpawn > 420 && packets.length < 18) {
        spawn();
        lastSpawn = time;
      }
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    if (reduced) draw(0);
    else for (let i = 0; i < 6; i++) spawn();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = pointer.y > 0 && pointer.y < r.height;
    };
    const onLeave = () => (pointer.active = false);
    const onDown = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const i = nearest(e.clientX - r.left, e.clientY - r.top);
      for (let k = 0; k < 4; k++) spawn(i, 5);
    };

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const section = canvas.closest("section") ?? window;
    section.addEventListener("pointermove", onMove as EventListener, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("pointerdown", onDown as EventListener);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      section.removeEventListener("pointermove", onMove as EventListener);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("pointerdown", onDown as EventListener);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}
