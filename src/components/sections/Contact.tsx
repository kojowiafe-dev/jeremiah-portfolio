"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitWords } from "@/components/ui/Rich";
import { Magnetic } from "@/components/ui/Magnetic";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ?? "--:--"} GMT</span>;
}

const noopSubscribe = () => () => {};

/** Current year on the client; empty during prerender so the page stays static. */
function Year() {
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".sign-char", {
          yPercent: 100,
          stagger: 0.03,
          duration: 1.4,
          scrollTrigger: { trigger: ".sign", start: "top 95%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" data-section="contact" className="relative overflow-hidden pt-28 md:pt-40">
      <div className="shell">
        <div className="mb-12 flex items-center gap-4">
          <span className="label text-accent">(06)</span>
          <span className="label">Contact</span>
          <span data-rule className="h-px flex-1 bg-line" />
          <span className="hidden items-center gap-2.5 sm:flex">
            <span className="status-dot" aria-hidden />
            <span className="label !text-paper/80">{site.availability}</span>
          </span>
        </div>

        <h2 data-split className="display text-[clamp(3.2rem,11vw,11rem)]">
          {site.contact.headline.map((line) => (
            <span key={line} className="block">
              <SplitWords text={line} />
            </span>
          ))}
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <p data-reveal className="max-w-md text-[15px] leading-relaxed text-paper/70 md:col-span-5">
            {site.contact.body}
          </p>

          <div data-reveal className="flex flex-col gap-6 md:col-span-7 md:items-end">
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={copy}
                data-cursor={copied ? "Copied" : "Copy"}
                className="group flex items-center gap-4 rounded-full border border-line py-4 pl-7 pr-4 transition-colors duration-500 hover:border-accent sm:py-5"
                aria-label={`Copy email address ${site.email}`}
              >
                <span className="font-serif text-[clamp(1.35rem,3.2vw,2.6rem)] leading-none">{site.email}</span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors duration-500 group-hover:bg-accent">
                  {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                </span>
              </button>
            </Magnetic>
            <p className="label" aria-live="polite">
              {copied ? <span className="text-accent">Copied to clipboard</span> : "Click to copy"}
              <span className="mx-2 text-faint">·</span>
              <a href={`mailto:${site.email}`} className="link-underline !text-paper/80">
                or open your mail app
              </a>
            </p>
            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <Magnetic strength={0.25}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors duration-500 hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      {s.label}
                      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                    </a>
                  </Magnetic>
                </li>
              ))}
              {site.resume ? (
                <li>
                  <a href={site.resume} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm">
                    CV <ArrowUpRight size={14} aria-hidden />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>

      <footer className="mt-28 md:mt-40">
        <div className="shell">
          <div className="flex flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="label">
              © <Year /> {site.name}
            </p>
            <p className="label">
              {site.location} · <LocalTime />
            </p>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="label group inline-flex items-center gap-2 !text-paper/80 hover:!text-paper"
            >
              Back to top
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-1" aria-hidden>
                ↑
              </span>
            </button>
          </div>
        </div>
        <p className="sign display overflow-hidden whitespace-nowrap px-2 pb-2 text-center text-[16.5vw] leading-[0.8] text-paper/[0.07]" aria-hidden>
          {site.name.split("").map((ch, i) => (
            <span key={i} className="sign-char inline-block">
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </p>
      </footer>
    </section>
  );
}
