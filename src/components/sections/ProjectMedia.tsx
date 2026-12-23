"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project } from "@/content/site";
import { CandleChart } from "./CandleChart";

/** Plays muted preview films only while they are on screen. */
function AutoVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      v.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
    />
  );
}

export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  const m = project.media;
  if (m.type === "video") return <AutoVideo src={m.src} poster={m.poster} alt={m.alt} />;
  if (m.type === "image")
    return (
      <Image
        src={m.src}
        alt={m.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 80vw, 100vw"
        className="object-cover"
      />
    );
  return <CandleChart label={m.alt} />;
}
