import { site } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitWords } from "@/components/ui/Rich";

export function About() {
  const { about } = site;
  return (
    <section id="about" data-section="about" className="relative py-28 md:py-44">
      <div className="shell">
        <SectionHeader index="01" label="About" title="A builder who starts *with the problem.*" aside="Who I am" />

        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          {/* Abstract portrait: swap for a photo by placing an <Image> inside the frame. */}
          <figure className="md:col-span-5 lg:col-span-4">
            <div
              data-clip
              className="relative aspect-[4/5] overflow-hidden rounded-[4px] border border-line bg-ink-2"
            >
              <div data-parallax="8" className="absolute inset-[-10%] grid place-items-center">
                <span className="display select-none text-[clamp(9rem,26vw,20rem)] italic text-paper/[0.06]">
                  {site.monogram}
                </span>
              </div>
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(236,231,221,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(236,231,221,0.05) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-2xl"
                style={{ background: "radial-gradient(circle, #e2b04a, transparent 65%)" }}
              />
              <div className="absolute inset-x-5 top-5 flex justify-between">
                <span className="label">Fig. 01</span>
                <span className="label">{site.location}</span>
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <span className="font-serif text-3xl leading-none">{site.name}</span>
                <span className="label text-right">{site.coordinates}</span>
              </div>
            </div>
            <figcaption className="label mt-4">University of Ghana, Legon · CS & Mathematics</figcaption>
          </figure>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <p data-split className="display text-[clamp(1.9rem,3.6vw,3.4rem)] !leading-[1.06]">
              <SplitWords text={about.statement} />
            </p>

            <div className="mt-14 grid gap-8 text-[15px] leading-relaxed text-paper/70 sm:grid-cols-2">
              {about.paragraphs.map((p) => (
                <p key={p} data-reveal>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-20">
              <p className="label mb-6" data-reveal>
                How I work
              </p>
              <ol className="border-t border-line">
                {about.approach.map((a, i) => (
                  <li
                    key={a.title}
                    data-reveal
                    className="group grid gap-2 border-b border-line py-6 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6"
                  >
                    <span className="label pt-1 text-accent">0{i + 1}</span>
                    <h3 className="font-serif text-2xl leading-tight transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                      {a.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">{a.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14" data-reveal>
              <p className="label mb-4">Drawn to</p>
              <p className="flex flex-wrap gap-x-3 gap-y-1 font-serif text-2xl text-paper/85">
                {about.interests.map((x, i) => (
                  <span key={x}>
                    {x}
                    {i < about.interests.length - 1 ? <span className="ml-3 text-faint">/</span> : null}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
