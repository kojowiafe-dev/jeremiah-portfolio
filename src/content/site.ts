/**
 * All personal content for the site. Edit here; components read from it.
 * Keep copy short: one idea per line reads better than a paragraph.
 * Fields marked TODO are placeholders to confirm or replace.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  /** One line under the card. */
  tagline: string;
  /** Shown in the project panel. One or two sentences. */
  summary: string;
  problem: string;
  /** What I did: three short lines. */
  role: string[];
  stack: string[];
  live?: string;
  repo?: string;
  /** Shown instead of a repo link when the code is private. */
  repoNote?: string;
  /** Shown in the project panel. */
  media:
    | { type: "video"; src: string; poster: string; alt: string }
    | { type: "image"; src: string; alt: string };
  /** The card's picture: a clean screenshot (no text baked in) shown as an app window or a phone. */
  cover: { src: string; alt: string; frame: "browser" | "phone" };
  /** Film that plays inside the card while hovered (desktop only). */
  preview?: string;
  /** Glow colour behind the card's picture. */
  tint: string;
};

export type SideProject = {
  name: string;
  year: string;
  description: string;
  status?: string;
  href?: string;
};

export type JourneyItem = {
  period: string;
  title: string;
  org: string;
  href?: string;
  kind: "Work" | "Education" | "Community" | "Internship";
};

export const site = {
  name: "Jeremiah Wiafe",
  role: "Software Engineer",
  location: "Accra, Ghana",
  timezone: "Africa/Accra",
  url: "https://jeremiah-portfolio.vercel.app", // TODO: replace with your final domain
  availability: "Open to internships", // TODO: adjust to what you are open to
  email: "wiafejeremiah@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/kojowiafe-dev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jeremiah-wiafe-69a7a925b/" },
  ] satisfies Link[],
  // TODO: add a CV, e.g. "/jeremiah-wiafe-cv.pdf" placed in /public.
  resume: null as string | null,

  seo: {
    title: "Jeremiah Wiafe | Software Engineer",
    description:
      "Software engineer in Accra building backend systems, payments and AI products.",
  },

  hero: {
    /** Reads as: "I build" + one rotating word. */
    lead: "I build",
    rotating: ["backends", "APIs", "marketplaces", "AI tools"],
    sub: "Software engineer. CS & Mathematics at the University of Ghana.",
    /** Draggable stickers in the hero (desktop). Keep them short and true. */
    stickers: ["CS + Math @ UG", "Accra, GH", "backend-brained"],
  },

  /** Words in the scrolling tape under the hero. */
  marquee: ["Python", "FastAPI", "TypeScript", "Next.js", "PostgreSQL", "Redis", "Docker", "Supabase", "React Native", "Gemini"],

  about: {
    text: [
      "I build full products, mostly the backend: data models, APIs, payments and the checks that keep them honest.",
      "Right now I'm most interested in distributed systems, cloud infrastructure and AI infrastructure.",
    ],
  },

  /** Only technologies used in real projects. */
  stack: [
    { title: "Backend", items: ["Python", "FastAPI", "Django", "Node.js", "Fastify", "Prisma"] },
    { title: "Frontend", items: ["TypeScript", "React", "Next.js", "React Native", "Tailwind", "GSAP", "Three.js"] },
    { title: "Databases", items: ["PostgreSQL", "Supabase", "Redis", "pgvector", "SQLite"] },
    { title: "Cloud", items: ["Docker", "GitHub Actions", "Vercel", "Render", "Cloudflare"] },
    { title: "AI", items: ["Gemini API", "MCP", "RAG", "LLM evals"] },
    { title: "Tools", items: ["Git", "Linux", "Paystack", "Cloudinary", "FFmpeg"] },
  ],

  projects: [
    {
      slug: "campus-store",
      name: "Campus Store",
      year: "2026",
      kind: "Product",
      tagline: "A marketplace for University of Ghana students.",
      summary:
        "Sellers open a storefront and list products. Buyers search every hall and reach the seller on WhatsApp in one tap.",
      problem: "Campus selling lives in WhatsApp statuses that disappear within hours.",
      role: [
        "Product spec, architecture and database design",
        "Next.js on Supabase with row-level security",
        "Seller dashboard, admin moderation, launch films",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind"],
      live: "https://store-src-dun.vercel.app/about",
      repo: "https://github.com/kojowiafe-dev/Store",
      cover: { src: "/media/campus-store-home.jpg", alt: "Campus Store home page with hall storefronts", frame: "browser" },
      preview: "/media/campus-store.mp4",
      tint: "#2f8f6b",
      media: {
        type: "video",
        src: "/media/campus-store.mp4",
        poster: "/media/campus-store.jpg",
        alt: "Campus Store listing page with a WhatsApp contact button",
      },
    },
    {
      slug: "nextdor",
      name: "NextDor",
      year: "2026",
      kind: "Client project",
      tagline: "Multi-vendor marketplace with escrow payments.",
      summary:
        "Shoppers pay by card or Mobile Money. Funds are held in a 48-hour escrow after delivery and recorded in a double-entry ledger.",
      problem: "Shoppers want protection, vendors want payouts, and no cedi can go missing.",
      role: [
        "Fastify API and Next.js storefront",
        "Paystack checkout, escrow release and ledger",
        "Vendor and admin portals; end-to-end tests in CI",
      ],
      stack: ["Next.js", "Fastify", "PostgreSQL", "Prisma", "Redis", "Paystack"],
      live: "https://next-dor.vercel.app",
      repo: "https://github.com/kojowiafe-dev/NextDor",
      cover: { src: "/media/nextdor-home.jpg", alt: "NextDor storefront home page", frame: "browser" },
      tint: "#d9822b",
      media: {
        type: "image",
        src: "/media/nextdor.jpg",
        alt: "NextDor storefront on desktop and mobile",
      },
    },
    {
      slug: "lifeos",
      name: "lifeOS",
      year: "2026",
      kind: "Product",
      tagline: "Plan it. Show up. Prove it.",
      summary:
        "A planner that checks whether you showed up: check-ins, sleep, streaks, accountability circles and a weekly AI coach.",
      problem: "Planners record intentions, not whether you followed through.",
      role: [
        "Expo app on a FastAPI and PostgreSQL backend",
        "AI schedule import from PDFs, sheets and photos",
        "An MCP server for AI assistants",
      ],
      stack: ["React Native", "FastAPI", "PostgreSQL", "Redis", "Gemini", "Docker"],
      repoNote: "Private repo · demo on request",
      cover: { src: "/media/lifeos-now.jpg", alt: "lifeOS Now screen with a live check-in", frame: "phone" },
      tint: "#a3c72d",
      media: {
        type: "video",
        src: "/media/lifeos.mp4",
        poster: "/media/lifeos.jpg",
        alt: "lifeOS Now screen with a live check-in",
      },
    },
    {
      slug: "doorway",
      name: "Doorway",
      year: "2026",
      kind: "Prototype",
      tagline: "Walk through a house before it's built.",
      summary:
        "An architect shares a link. The client walks through the design in 3D in the browser, swaps finishes and pins comments.",
      problem: "Most clients can't read 2D drawings, so problems surface during construction.",
      role: [
        "A house-description format with a JSON schema",
        "Three.js viewer with walking, stairs and real sun",
        "Supabase share links, versions and approvals",
      ],
      stack: ["TypeScript", "Three.js", "React", "Supabase", "Cloudflare"],
      live: "https://doorway.pages.dev",
      repoNote: "Private repo",
      cover: { src: "/media/doorway-cutaway.jpg", alt: "Doorway cutaway view of a house with rooms and comments", frame: "browser" },
      preview: "/media/doorway.mp4",
      tint: "#e0623a",
      media: {
        type: "video",
        src: "/media/doorway.mp4",
        poster: "/media/doorway.jpg",
        alt: "Doorway 3D viewer touring a two-storey house",
      },
    },
  ] satisfies Project[],

  more: [
    {
      name: "Knowledge Copilot",
      year: "2026",
      status: "In progress",
      description: "Answers from a team's documents, with citations.",
    },
    {
      name: "Church Management System",
      year: "2025",
      description: "Roles, Google sign-in and OTP reset.",
      href: "https://kgcci.vercel.app",
    },
    {
      name: "AI Email Generator",
      year: "2025",
      description: "Drafts personalised emails with AI.",
      href: "https://mailto-nu.vercel.app",
    },
  ] satisfies SideProject[],

  journey: [
    // TODO: add Aurora Software Labs' website as href once you have the right URL.
    { period: "2025 – 26", title: "Frontend Engineer", org: "Aurora Software Labs", kind: "Work" },
    { period: "2025", title: "Intern", org: "Lyme Haus", href: "https://lymehaus.com", kind: "Internship" },
    { period: "2025", title: "Global Hack Week", org: "Major League Hacking", href: "https://mlh.io", kind: "Community" },
    { period: "2025", title: "Backend Engineer", org: "ProImpactNova", kind: "Work" },
    {
      period: "2024 – 27",
      title: "BSc Computer Science & Mathematics",
      org: "University of Ghana",
      href: "https://www.ug.edu.gh",
      kind: "Education",
    },
  ] satisfies JourneyItem[],

  contact: {
    headline: "Let's build",
    accent: "something.",
    sub: "Internships, freelance builds or just a chat. Email is fastest.",
  },
};

export const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
