import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Reveals } from "@/components/ui/Reveals";
import { Marquee } from "@/components/ui/Marquee";
import { Cursor } from "@/components/ui/Cursor";
import { site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ghana" },
  sameAs: site.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Marquee items={site.marquee} />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Reveals />
      <Cursor />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
