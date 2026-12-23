import { ArrowUpRight, Lock } from "lucide-react";
import { site, type Project } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitWords } from "@/components/ui/Rich";
import { ProjectMedia } from "./ProjectMedia";

function ProjectFeature({ project, index, total }: { project: Project; index: number; total: number }) {
  const flip = index % 2 === 1;
  const href = project.live ?? project.repo;
  const frame = (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 opacity-25 blur-3xl"
        style={{ background: `radial-gradient(60% 60% at 50% 50%, ${project.tint}, transparent 70%)` }}
      />
      <div data-clip className="group relative aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-ink-2">
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]">
          <ProjectMedia project={project} priority={false} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <span className="label absolute bottom-4 left-4 !text-paper/80">{project.tagline}</span>
      </div>
    </div>
  );

  return (
    <article className="relative py-16 md:py-28" aria-labelledby={`p-${project.slug}`}>
      <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2" data-reveal>
        <span className="label text-accent">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="h-px w-8 bg-line" />
        <span className="label">{project.kind}</span>
        <span className="label text-faint">·</span>
        <span className="label">{project.year}</span>
        {project.status ? (
          <span className="label rounded-full border border-line px-2.5 py-1 !text-paper/80">{project.status}</span>
        ) : null}
      </div>

      <h3 id={`p-${project.slug}`} data-split className="display mb-10 text-[clamp(3.2rem,11vw,10rem)] md:mb-14">
        <SplitWords text={project.name} />
      </h3>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" data-cursor={project.live ? "Visit" : "Code"} aria-label={`Open ${project.name}`}>
              {frame}
            </a>
          ) : (
            <div data-cursor="Private">{frame}</div>
          )}
        </div>

        <div className={`flex flex-col gap-8 lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
          <p data-reveal className="text-[15px] leading-relaxed text-paper/80">
            {project.description}
          </p>
          <div data-reveal>
            <p className="label mb-2">The problem</p>
            <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div data-reveal>
            <p className="label mb-3">What I did</p>
            <ul className="space-y-2.5">
              {project.contribution.map((c) => (
                <li key={c} className="grid grid-cols-[1rem_1fr] text-sm leading-relaxed text-paper/75">
                  <span className="text-accent">—</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <p className="label mb-3">Stack</p>
            <p className="font-mono text-[12px] leading-6 text-paper/70">{project.stack.join("  ·  ")}</p>
          </div>
          <div data-reveal className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm">
                <span className="link-underline">Live site</span>
                <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            ) : null}
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm">
                <span className="link-underline">GitHub</span>
                <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            ) : null}
            {project.repoNote ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <Lock size={13} aria-hidden />
                {project.repoNote}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const total = site.projects.length;
  return (
    <section id="work" data-section="work" className="relative py-28 md:py-40">
      <div className="shell">
        <SectionHeader
          index="03"
          label="Selected work"
          title="Things I've *designed, built and shipped.*"
          aside={`${String(total).padStart(2, "0")} projects`}
        />
        <div className="divide-y divide-line">
          {site.projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} total={total} />
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <div className="mb-8 flex items-center gap-4">
            <span className="label">Also built</span>
            <span data-rule className="h-px flex-1 bg-line" />
          </div>
          <ul className="border-t border-line">
            {site.moreWork.map((p) => {
              const href = p.live ?? p.repo;
              return (
                <li key={p.name} data-reveal className="group relative border-b border-line">
                  <div className="grid gap-3 py-7 transition-[padding] duration-700 ease-[var(--ease-out-expo)] md:grid-cols-12 md:items-baseline md:gap-6 md:group-hover:pl-4">
                    <span className="label md:col-span-1">{p.year}</span>
                    <h3 className="font-serif text-3xl leading-none md:col-span-3">
                      {p.name}
                      {p.status ? <span className="label ml-3 align-middle text-accent">{p.status}</span> : null}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted md:col-span-5">{p.description}</p>
                    <p className="font-mono text-[11px] text-paper/60 md:col-span-2">{p.stack.join(" · ")}</p>
                    <div className="flex gap-4 text-sm md:col-span-1 md:justify-end">
                      {p.live ? (
                        <a href={p.live} target="_blank" rel="noreferrer" className="link-underline" aria-label={`${p.name} live site`}>
                          Live
                        </a>
                      ) : null}
                      {p.repo ? (
                        <a href={p.repo} target="_blank" rel="noreferrer" className="link-underline" aria-label={`${p.name} on GitHub`}>
                          Code
                        </a>
                      ) : null}
                      {!href ? <span className="text-faint">Soon</span> : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
