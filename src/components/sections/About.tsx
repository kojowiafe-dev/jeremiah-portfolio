import { site } from "@/content/site";
import { Heading } from "@/components/ui/Heading";

export function About() {
  return (
    <section id="about" data-section="about" className="shell py-24 md:py-36">
      <Heading text="A bit about" accent="me." className="mb-14 text-[clamp(3.5rem,10vw,8.5rem)] md:mb-20" />

      <div className="grid gap-14 md:grid-cols-12">
        <div className="space-y-6 text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-[1.25] tracking-[-0.025em] md:col-span-7">
          {site.about.text.map((t, i) => (
            <p key={i} data-reveal className={i > 0 ? "text-muted" : ""}>
              {t}
            </p>
          ))}
        </div>

        <dl className="space-y-6 md:col-span-5">
          {site.stack.map((g) => (
            <div key={g.title} data-reveal>
              <dt className="tag mb-2.5 text-muted">{g.title}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.items.map((it, i) => (
                  <span
                    key={it}
                    className={`rounded-full border border-line px-3 py-1 text-sm transition-all duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink ${
                      i % 2 ? "hover:rotate-3" : "hover:-rotate-3"
                    }`}
                  >
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
