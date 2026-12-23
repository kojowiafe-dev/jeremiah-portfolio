"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Candle = { o: number; c: number; h: number; l: number };

/** A seeded, deterministic price series so server and client render identically. */
function series(count: number): Candle[] {
  let s = 42;
  const r = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const out: Candle[] = [];
  let p = 52;
  for (let i = 0; i < count; i++) {
    const trend = Math.sin(i / 9) * 1.6 + Math.sin(i / 3.3) * 0.6;
    const o = p;
    const c = Math.min(88, Math.max(14, o + trend + (r() - 0.5) * 5));
    const h = Math.max(o, c) + r() * 3;
    const l = Math.min(o, c) - r() * 3;
    out.push({ o, c, h, l });
    p = c;
  }
  return out;
}

const round = (n: number) => Math.round(n * 100) / 100;

export function CandleChart({ label }: { label: string }) {
  const root = useRef<SVGSVGElement>(null);
  const data = useMemo(() => series(56), []);
  const W = 1000;
  const H = 625;
  const pad = 40;
  const cw = (W - pad * 2) / data.length;
  const y = (v: number) => round(H - pad - (v / 100) * (H - pad * 2));

  const levels = [
    { v: 66, tag: "SBR · fresh", fresh: true },
    { v: 47, tag: "A · used ×1", fresh: false },
    { v: 31, tag: "RBS · fresh", fresh: true },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".candle", {
          scaleY: 0,
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          stagger: 0.025,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        gsap.from(".level", {
          scaleX: 0,
          transformOrigin: "0% 50%",
          transformBox: "fill-box",
          stagger: 0.2,
          duration: 1.4,
          delay: 0.8,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="relative h-full w-full bg-[#0f0f0d]">
      <svg ref={root} viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M50 0H0V50" fill="none" stroke="rgba(236,231,221,0.05)" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#grid)" />
        {levels.map((lv) => (
          <g key={lv.tag} className="level">
            <line
              x1={pad}
              x2={W - pad}
              y1={y(lv.v)}
              y2={y(lv.v)}
              stroke="#e2b04a"
              strokeOpacity={lv.fresh ? 0.8 : 0.45}
              strokeDasharray={lv.fresh ? undefined : "6 6"}
            />
            <text x={W - pad} y={y(lv.v) - 8} textAnchor="end" fill="#e2b04a" fontSize="13" fontFamily="ui-monospace, monospace">
              {lv.tag}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = round(pad + i * cw + cw / 2);
          const up = d.c >= d.o;
          const color = up ? "rgba(236,231,221,0.85)" : "rgba(236,231,221,0.3)";
          return (
            <g key={i} className="candle">
              <line x1={x} x2={x} y1={y(d.h)} y2={y(d.l)} stroke={color} />
              <rect
                x={round(x - cw * 0.3)}
                y={Math.min(y(d.o), y(d.c))}
                width={round(cw * 0.6)}
                height={Math.max(1, round(Math.abs(y(d.o) - y(d.c))))}
                fill={up ? "#0f0f0d" : color}
                stroke={color}
              />
            </g>
          );
        })}
        <text x={pad} y={pad - 12} fill="rgba(236,231,221,0.45)" fontSize="13" fontFamily="ui-monospace, monospace">
          D1 · illustrative series · levels vs random control
        </text>
      </svg>
    </div>
  );
}
