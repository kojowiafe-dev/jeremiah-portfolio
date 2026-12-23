"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { Heading } from "@/components/ui/Heading";

const noopSubscribe = () => () => {};

/** Current year on the client; empty during prerender so the page stays static. */
function Year() {
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const links = [...site.socials, ...(site.resume ? [{ label: "CV", href: site.resume }] : [])];

  return (
    <section id="contact" data-section="contact" className="shell pt-24 md:pt-40">
      <Heading
        text={site.contact.headline}
        accent={site.contact.accent}
        className="text-[clamp(4rem,14vw,12rem)]"
      />
      <p data-reveal className="mt-6 max-w-md text-lg text-muted">
        {site.contact.sub}
      </p>

      <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
        <Magnetic strength={0.2}>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-medium text-accent-ink"
          >
            {site.email}
          </a>
        </Magnetic>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 text-[15px] font-medium transition-colors hover:border-fg"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
        </button>
      </div>

      <ul data-reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-[15px] text-muted transition-colors hover:text-fg"
            >
              {l.label}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>

      <footer className="mt-24 flex items-center justify-between border-t border-line py-8 text-sm text-faint md:mt-40">
        <p>
          © <Year /> {site.name}
        </p>
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg"
        >
          Back to top
          <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
        </button>
      </footer>
    </section>
  );
}
