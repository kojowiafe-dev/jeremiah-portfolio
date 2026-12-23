import { ArrowUpRight } from "lucide-react";
import { site, type JourneyItem } from "@/content/site";
import { Heading } from "@/components/ui/Heading";

function Row({ j, n }: { j: JourneyItem; n: number }) {
  const inner = (
    <>
      {/* Lime fill that sweeps up from the bottom on hover. */}
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
      />
      <span className="relative grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2 px-1 py-6 transition-[color,padding] duration-500 group-hover:px-4 group-hover:text-accent-ink md:grid-cols-[3rem_1fr_9rem_7rem] md:gap-x-8 md:py-8">
        <span className="tag text-faint transition-colors group-hover:text-accent-ink/60">
          {String(n).padStart(2, "0")}
        </span>
        <span className="min-w-0">
          <span className="display block text-[clamp(1.75rem,4vw,3.25rem)] leading-[0.95]">{j.title}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-muted transition-colors group-hover:text-accent-ink/70">
            {j.org}
            {j.href && <ArrowUpRight className="size-4" aria-hidden />}
          </span>
        </span>
        <span className="tag col-start-2 text-muted transition-colors group-hover:text-accent-ink/70 md:col-start-auto">
          {j.period}
        </span>
        <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto md:text-right">
          <span className="tag inline-block rounded-full border border-line px-2.5 py-1 text-muted transition-colors group-hover:border-accent-ink/30 group-hover:text-accent-ink">
            {j.kind}
          </span>
        </span>
      </span>
    </>
  );

  const cls = "group relative block overflow-hidden border-b border-line";
  return (
    <li data-reveal>
      {j.href ? (
        <a href={j.href} target="_blank" rel="noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" data-section="experience" className="shell py-24 md:py-36">
      <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
        <Heading text="Experience" accent="so far." className="text-[clamp(3.5rem,10vw,8.5rem)]" />
      </div>
      <ol className="border-t border-line">
        {site.journey.map((j, i) => (
          <Row key={j.title + j.org} j={j} n={i + 1} />
        ))}
      </ol>
    </section>
  );
}
