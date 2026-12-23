# Jeremiah Wiafe — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit the content

Everything personal lives in **[`src/content/site.ts`](src/content/site.ts)**: hero copy, about text,
skills, projects, experience, philosophy, contact details and links. Components only read from it.

- Wrap words in `*asterisks*` to set them in the italic accent serif.
- Lines marked `TODO` are placeholders to confirm (availability line, final domain, CV link, Aurora URL).
- A project's `media` can be a `video` (muted preview loop + poster), an `image`, or the generated `chart`.
- Private projects use `repoNote` instead of `repo`.

### Media

Preview clips and posters live in `public/media/`. They were cut from the launch films with FFmpeg, e.g.:

```bash
ffmpeg -ss 50 -t 11 -i source.mp4 -an -vf "scale=1280:-2,fps=30" \
  -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart public/media/name.mp4
ffmpeg -ss 50 -i source.mp4 -frames:v 1 -vf "scale=1600:-2" -q:v 3 public/media/name.jpg
```

Keep clips around 10 seconds and under ~2 MB. Alternate stills (`campus-store-home`, `nextdor-home`, `lifeos-now`, `doorway-cutaway`, `doorway-evening`) are included for swapping in.

## Structure

```
src/
  app/                 layout (fonts, metadata), page, robots, sitemap, icon
  content/site.ts      all copy and data
  lib/gsap.ts          GSAP + ScrollTrigger registration
  components/
    providers/         Lenis smooth scroll (synced to GSAP's ticker)
    ui/                cursor, magnetic wrapper, split text, scroll reveals, back-to-top
    sections/          Nav, Hero (+ canvas), About, Expertise, Work, Experience, Philosophy, Contact
```

Scroll animations are declarative: add `data-reveal`, `data-split`, `data-clip`, `data-parallax="10"`
or `data-rule` to an element and `components/ui/Reveals.tsx` animates it.

## Motion and accessibility

- All GSAP work runs inside `useGSAP` / `gsap.matchMedia` and is reverted on unmount.
- `prefers-reduced-motion` turns off Lenis, the cursor, entrance and scroll animations, and video autoplay (videos get controls instead).
- The custom cursor and magnetic effects only run on fine pointers; touch devices get the native experience.
- Hero text is hidden before paint only when JS will animate it (`html.js-motion`), so there is no flash and no hidden content without JS.

## Deploy

Push to GitHub and import the repo in Vercel. Then set `site.url` in `src/content/site.ts` to the final domain.
