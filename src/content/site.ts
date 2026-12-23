/**
 * Every piece of personal content on the site lives in this file.
 * Edit text, links, projects, skills and experience here; components read from it.
 *
 * Fields marked `TODO` are placeholders to confirm or replace.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  status?: string;
  tagline: string;
  description: string;
  problem: string;
  contribution: string[];
  stack: string[];
  live?: string;
  repo?: string;
  /** Shown instead of a repo link when the code is private. */
  repoNote?: string;
  media:
    | { type: "video"; src: string; poster: string; alt: string }
    | { type: "image"; src: string; alt: string }
    | { type: "chart"; alt: string };
  /** Accent used for this project's subtle tint. */
  tint: string;
};

export type IndexProject = {
  name: string;
  year: string;
  description: string;
  stack: string[];
  status?: string;
  live?: string;
  repo?: string;
};

export type JourneyItem = {
  period: string;
  title: string;
  org: string;
  href?: string;
  kind: "Work" | "Education" | "Community" | "Internship";
  summary: string;
};

export const site = {
  name: "Jeremiah Wiafe",
  shortName: "Wiafe",
  monogram: "JW",
  role: "Software Engineer",
  roleDetail: "Backend · Systems · AI",
  location: "Accra, Ghana",
  timezone: "Africa/Accra",
  coordinates: "5.6508° N, 0.1869° W",
  url: "https://jeremiah-portfolio.vercel.app", // TODO: replace with your final domain
  // TODO: adjust to what you are currently open to.
  availability: "Open to internships & collaborations",
  email: "wiafejeremiah@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/kojowiafe-dev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jeremiah-wiafe-69a7a925b/" },
  ] satisfies Link[],
  // TODO: add a CV link, e.g. "/jeremiah-wiafe-cv.pdf", placed in /public.
  resume: null as string | null,

  seo: {
    title: "Jeremiah Wiafe | Software Engineer",
    description:
      "Software engineer in Accra building backend-heavy products: marketplaces, payment flows, AI tools and the systems behind them.",
  },

  hero: {
    // Words wrapped in *asterisks* render in the italic serif.
    headline: ["I build the systems", "behind products", "people *actually use.*"],
    intro:
      "I'm Jeremiah, a Computer Science & Mathematics student at the University of Ghana who builds full products, mostly backend: marketplaces, payment flows, research tools and AI features for people in Ghana and beyond.",
  },

  about: {
    statement:
      "I care less about how much code I write and more about what happens when it meets real people, real money and *real failure.*",
    paragraphs: [
      "I started building because I wanted software to solve problems I could see around me: student sellers lost in WhatsApp group chats, vendors waiting to be paid, plans that never survive the week.",
      "Most of my work sits in the backend: data models, APIs, payments, queues and the checks that keep them honest. I also build the interfaces and, when a product needs it, the launch films.",
    ],
    approach: [
      {
        title: "Model the problem first",
        body: "Schemas, state machines and access rules before screens. Most bugs I've fixed started as a vague data model.",
      },
      {
        title: "Design for the failure path",
        body: "Retries, webhooks that arrive twice, networks that drop. The unhappy path is where trust is won or lost.",
      },
      {
        title: "Test claims, not just code",
        body: "I'd rather measure an idea against a baseline than assume it works, whether that's a cache or a trading rule.",
      },
    ],
    interests: [
      "Backend engineering",
      "Distributed systems",
      "Cloud infrastructure",
      "AI infrastructure",
      "Payments & ledgers",
      "Product engineering",
    ],
  },

  /** Only technologies used in real projects; `where` grounds each group. */
  expertise: [
    {
      title: "Backend Engineering",
      note: "APIs, domain logic, payments and background work.",
      items: ["Python", "FastAPI", "Django", "Node.js", "Fastify", "SQLModel", "Prisma", "Zod", "REST / OpenAPI"],
      where: "NextDor, lifeOS, Church Management System",
    },
    {
      title: "Frontend Engineering",
      note: "Typed, accessible interfaces with motion that serves the content.",
      items: ["TypeScript", "React", "Next.js", "React Native / Expo", "Tailwind CSS", "GSAP", "Framer Motion", "Three.js"],
      where: "Campus Store, Doorway, lifeOS, Aurora Software Labs",
    },
    {
      title: "Databases",
      note: "Relational modelling, row-level security and search.",
      items: ["PostgreSQL", "Supabase", "Neon", "pgvector", "Redis", "SQLite"],
      where: "Campus Store, NextDor, Knowledge Copilot",
    },
    {
      title: "Cloud & Infrastructure",
      note: "Containers, CI and the platforms that ship it.",
      items: ["Docker", "Docker Compose", "GitHub Actions", "Vercel", "Render", "Cloudflare Pages", "BullMQ"],
      where: "NextDor, lifeOS, ProImpactNova",
    },
    {
      title: "AI & Intelligent Systems",
      note: "LLM features with fallbacks, grounding and evaluation.",
      items: ["Gemini API", "MCP servers", "RAG / hybrid retrieval", "LLM evals", "ElevenLabs"],
      where: "lifeOS, Knowledge Copilot, AI Email Generator",
    },
    {
      title: "Tools & Practice",
      note: "The everyday kit, plus a few specialist ones.",
      items: ["Git & GitHub", "Linux", "Paystack", "Cloudinary", "Pine Script", "pandas / NumPy", "FFmpeg"],
      where: "NextDor, Alchemist MSNR, launch films",
    },
  ],

  projects: [
    {
      slug: "campus-store",
      name: "Campus Store",
      year: "2026",
      kind: "Product",
      tagline: "Everything on campus, easier to find.",
      description:
        "A mobile-first marketplace for University of Ghana students. Sellers open a storefront and list products across categories; buyers search across every hall and tap straight into a WhatsApp chat with the seller.",
      problem:
        "Student sellers advertise on WhatsApp statuses and hall group chats that vanish within hours. Buyers can't search across sellers, and sellers have to post the same thing again and again.",
      contribution: [
        "Wrote the product spec, architecture and database design",
        "Built the Next.js app on Supabase with row-level security, storage policies and Zod validation",
        "Seller dashboard, storefronts, listing availability and an admin moderation queue",
        "Produced the launch and walkthrough films",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "GSAP", "Vercel"],
      live: "https://store-src-dun.vercel.app",
      repo: "https://github.com/kojowiafe-dev/Store",
      media: {
        type: "video",
        src: "/media/campus-store.mp4",
        poster: "/media/campus-store.jpg",
        alt: "Campus Store listing page with a seller's product and WhatsApp contact button",
      },
      tint: "#2f6b55",
    },
    {
      slug: "nextdor",
      name: "NextDor",
      year: "2026",
      kind: "Client project",
      tagline: "A multi-vendor marketplace built for Ghana.",
      description:
        "Shoppers buy from verified local stores and pay by card or Mobile Money. After delivery, the money is held in a 48-hour escrow before release, and every cedi moves through a double-entry ledger.",
      problem:
        "Buying online from small vendors needs trust on both sides: shoppers want protection until delivery, vendors want reliable payouts, and the platform must never lose or double-count money.",
      contribution: [
        "Full-stack build: a Fastify API in clean-architecture modules and a Next.js storefront",
        "Paystack card and MoMo checkout, escrow release and a double-entry ledger",
        "Vendor and admin portals, bulk CSV catalogue ingestion, delivery tracking",
        "Pre-launch security and reliability review; CI now runs the end-to-end suite on every pull request",
      ],
      stack: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "Redis / BullMQ", "Paystack", "Cloudinary"],
      live: "https://next-dor.vercel.app",
      repo: "https://github.com/kojowiafe-dev/NextDor",
      media: {
        type: "image",
        src: "/media/nextdor.jpg",
        alt: "NextDor storefront on desktop and mobile with escrow payment status",
      },
      tint: "#b5651d",
    },
    {
      slug: "lifeos",
      name: "lifeOS",
      year: "2026",
      kind: "Product",
      tagline: "Plan it. Show up. Prove it.",
      description:
        "A productivity and accountability app: your timetable as blocks, check-ins that prove you showed up (one tap or GPS), sleep tracking, streaks, private accountability circles and a weekly AI coach.",
      problem:
        "Plans are easy to make and easy to ignore. Most planners record intentions; lifeOS records whether you actually showed up, and lets friends keep you honest.",
      contribution: [
        "Expo mobile app and a FastAPI backend with async SQLModel and Alembic migrations",
        "Schedule import from spreadsheets, documents, PDFs or photos using Gemini, reviewed before saving",
        "Redis-cached weekly insights with a deterministic fallback when the model is unavailable",
        "An MCP server so AI assistants can manage goals, schedules and sleep",
      ],
      stack: ["React Native / Expo", "TypeScript", "FastAPI", "PostgreSQL", "Redis", "Gemini", "MCP", "Docker"],
      repoNote: "Private repository · demo on request",
      media: {
        type: "video",
        src: "/media/lifeos.mp4",
        poster: "/media/lifeos.jpg",
        alt: "lifeOS intro film showing the Now screen with a live check-in",
      },
      tint: "#9bbf2a",
    },
    {
      slug: "doorway",
      name: "Doorway",
      year: "2026",
      kind: "Startup concept",
      status: "Prototype",
      tagline: "Walk through the house before it's built.",
      description:
        "An architect uploads a design and sends the client a link. The client explores the house in 3D in the browser: walk room by room, move the sun, swap finishes, compare versions and pin comments where they mean them.",
      problem:
        "Most clients can't read 2D drawings, so they approve designs they don't fully understand and find problems during construction, when changes cost the most.",
      contribution: [
        "Defined a house-description format with a JSON schema, examples and a checker",
        "Built the TypeScript + Three.js viewer: walking with collision, stairs, real sun position, finishes",
        "Supabase backend for share links, versions, comments and approvals, with access rules tested",
        "Product, business and technical docs for the concept",
      ],
      stack: ["TypeScript", "React", "Three.js", "Supabase", "Astro", "Cloudflare Pages"],
      live: "https://doorway.pages.dev",
      repoNote: "Private repository",
      media: {
        type: "video",
        src: "/media/doorway.mp4",
        poster: "/media/doorway.jpg",
        alt: "Doorway 3D viewer touring a two-storey house",
      },
      tint: "#c2522d",
    },
    {
      slug: "alchemist-msnr",
      name: "Alchemist MSNR",
      year: "2026",
      kind: "Research tool",
      tagline: "Trading rules, tested against random.",
      description:
        "A TradingView toolkit in Pine Script v6 that automates the mechanical parts of a support-and-resistance trading method, plus a Python study that tests each level type against randomly placed levels on six markets.",
      problem:
        "Trading books are full of rules that sound convincing. It's hard to know which hold up, and indicators that repaint make history look better than it was.",
      contribution: [
        "Two indicators and a backtesting strategy that run bar by bar, with no hindsight or repainting",
        "Level detection, structure breaks, liquidity sweeps, killzones and graded signals with alerts",
        "A Python study measuring every level type against a random control",
        "Result: only one setup on the daily chart showed a real edge; on H1 nothing beat random",
      ],
      stack: ["Pine Script v6", "Python", "pandas", "NumPy"],
      repoNote: "Private repository",
      media: { type: "chart", alt: "Generated candlestick chart with support and resistance levels" },
      tint: "#e2b04a",
    },
  ] satisfies Project[],

  moreWork: [
    {
      name: "Knowledge Copilot",
      year: "2026",
      status: "In progress",
      description:
        "A multi-tenant assistant that answers from a team's own documents with citations, and says \"I don't know\" when the answer isn't there. Hybrid search on Postgres + pgvector, with evals gating CI.",
      stack: ["FastAPI", "pgvector", "Next.js"],
    },
    {
      name: "Church Management System",
      year: "2025",
      description: "FastAPI and React app with role-based access, Google sign-in and OTP password reset.",
      stack: ["FastAPI", "React", "PostgreSQL"],
      live: "https://kgcci.vercel.app",
      repo: "https://github.com/kojowiafe-dev/church_mg_system",
    },
    {
      name: "AI Email Generator",
      year: "2025",
      description: "Drafts personalised emails with AI, adapting tone and structure to the request.",
      stack: ["FastAPI", "React", "Gemini"],
      live: "https://mailto-nu.vercel.app",
      repo: "https://github.com/kojowiafe-dev/mailto",
    },
  ] satisfies IndexProject[],

  journey: [
    {
      period: "Sep 2025 – May 2026",
      title: "Frontend Engineer",
      org: "Aurora Software Labs",
      // TODO: aurorasoftwarelabs.io did not resolve (Dec 2026); add the correct URL as href.
      kind: "Work",
      summary:
        "Built user interfaces and integrated backend APIs, including authentication and role-based access; worked on speed, accessibility and cross-browser support.",
    },
    {
      period: "Oct – Dec 2025",
      title: "Intern",
      org: "Lyme Haus",
      href: "https://lymehaus.com",
      kind: "Internship",
      summary:
        "Operations and marketing support: reports and presentations, social media campaigns and customer feedback collection.",
    },
    {
      period: "Sep 2025",
      title: "Participant, Data Hack Week",
      org: "Major League Hacking",
      href: "https://mlh.io",
      kind: "Community",
      summary: "MLH Global Hack Week. Worked on an AI sales agent using the ElevenLabs conversational engine.",
    },
    {
      period: "Jul – Sep 2025",
      title: "Backend Engineer",
      org: "ProImpactNova SWE Team",
      kind: "Work",
      summary:
        "Backend for a church mobile app; CI/CD and cloud configuration with the DevOps team; server monitoring.",
    },
    {
      period: "2024 – 2027",
      title: "BSc Computer Science & Mathematics",
      org: "University of Ghana, Legon",
      href: "https://www.ug.edu.gh",
      kind: "Education",
      summary: "Current student, expected to graduate in 2027.",
    },
    {
      period: "2021 – 2023",
      title: "Senior High School Diploma",
      org: "Oda Senior High School",
      kind: "Education",
      summary: "General Arts, 6 As and 2 Bs.",
    },
  ] satisfies JourneyItem[],

  philosophy: {
    statement:
      "Software is a *promise.* That the payment settles once. That the plan remembers. That it still works when the network doesn't. I build for the moment something goes wrong, because that's when people decide whether to trust it.",
    principles: [
      { k: "01", title: "Know how a fact became true", body: "“Verified” should say who verified it and how, not just yes or no." },
      { k: "02", title: "Fail loudly", body: "A feature that fails silently is worse than no feature at all." },
      { k: "03", title: "Measure before believing", body: "Compare against a baseline. Most good-looking ideas don't survive it." },
    ],
  },

  contact: {
    headline: ["Have a problem", "worth *solving?*"],
    body: "I'm happy to talk about internships, freelance builds and products that need a backend people can trust. The fastest way to reach me is email.",
  },
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
