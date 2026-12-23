"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/content/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

/** Slide-in panel with a project's details. Native <dialog>: focus trap, Esc and top layer for free. */
export function ProjectPanel({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      d.scrollTop = 0;
      setLocked(true);
    } else if (!project && d.open) {
      d.close();
    }
  }, [project, setLocked]);

  const handleClose = () => {
    setLocked(false);
    onClose();
  };

  const p = project;
  const m = p?.media;

  return (
    <dialog
      ref={ref}
      className="panel p-0"
      aria-labelledby="panel-title"
      data-lenis-prevent
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {p && m && (
        <div className="flex min-h-full flex-col p-6 md:p-10">
          <div className="flex items-center justify-between">
            <p className="eyebrow">
              {p.kind} · {p.year}
            </p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="grid size-9 place-items-center rounded-full hover:bg-card"
            >
              <X className="size-[18px]" aria-hidden />
            </button>
          </div>

          <h2 id="panel-title" className="display mt-6 text-6xl">
            {p.name}
          </h2>
          <p className="mt-2 text-lg text-muted">{p.tagline}</p>

          <div className="relative mt-8 aspect-video overflow-hidden rounded-xl bg-card">
            {m.type === "video" ? (
              <video
                className="h-full w-full object-cover"
                src={m.src}
                poster={m.poster}
                autoPlay
                muted
                loop
                playsInline
                aria-label={m.alt}
              />
            ) : (
              <Image src={m.src} alt={m.alt} fill sizes="36rem" className="object-cover" />
            )}
          </div>

          <p className="mt-8 text-[17px] leading-relaxed">{p.summary}</p>

          <dl className="mt-8 space-y-6 text-[15px]">
            <div>
              <dt className="eyebrow mb-1.5">Problem</dt>
              <dd className="leading-relaxed">{p.problem}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1.5">What I did</dt>
              <dd>
                <ul className="space-y-1.5">
                  {p.role.map((r) => (
                    <li key={r} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-fg" aria-hidden />
                      {r}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Stack</dt>
              <dd className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg"
              >
                Live site <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:bg-card"
              >
                Code <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            {p.repoNote && <span className="text-sm text-faint">{p.repoNote}</span>}
          </div>
        </div>
      )}
    </dialog>
  );
}
