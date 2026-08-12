# boornima.dev — portfolio

Personal site and case studies for Boornima S P, front-end / full-stack
developer.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every route
is prerendered to static HTML — there is no database, no API and no runtime data
fetching.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build; should report 9 static routes
npm run typecheck  # tsc --noEmit
npm run lint
npm run resume     # regenerate the résumé PDF from resume/resume.html
npm run og         # regenerate the social preview image from scripts/og.html
```

## Where things live

```
src/
  content/            <- ALL copy and data. Edit here, not in components.
    site.ts             identity, positioning, quick facts, principles,
                        experience, education, skills, certifications
    projects.ts         the three case studies, plus "also built"
  app/
    layout.tsx          fonts, metadata, JSON-LD, skip link, header/footer
    page.tsx            the homepage, section by section
    work/[slug]/page.tsx  the case-study template (one file, three pages)
    globals.css         design tokens + the handful of custom utilities
    not-found.tsx       404
    sitemap.ts          generated from projects.ts
    robots.ts
    icon.svg            favicon
  components/
    SiteHeader.tsx      sticky header + accessible mobile menu (client)
    SiteFooter.tsx
    Section.tsx         shared section header treatment
    ProjectCard.tsx     the cards in "Selected work"
    FlowDiagram.tsx     the architecture diagram, reused by all three studies
    CopyEmail.tsx       email + copy-to-clipboard (client)
    icons.tsx           four inline SVGs, no icon dependency
public/
  og.png                social preview image (1200x630)
  work/*.webp           product screenshots (pre-compressed; see next.config.ts)
  Boornima_SP_...pdf    the résumé the site links to
resume/
  resume.html           résumé source — see resume/README.md
scripts/
  build-resume.sh       prints the résumé to PDF via headless Chrome
  og.html               source for the social preview card
  build-og.sh           renders og.html to public/og.png
```

**To change any wording on the site, edit `src/content/`.** The components read
from those two files and contain no copy of their own. That is the whole reason
the split exists: content changes should never require touching layout.

## Design decisions worth knowing

- **Only four dependencies** — `next`, `react`, `react-dom`, `tailwindcss`.
  No animation library, no icon package, no UI kit, no CMS.
- **Two fonts**, loaded via `next/font` so they are self-hosted rather than
  fetched from Google at runtime: Inter for everything you read, Instrument
  Serif for display headings only. Metadata labels use the system mono stack,
  which costs nothing to load.
- **Colour lives in CSS custom properties** in `globals.css`, mapped into
  Tailwind with `@theme inline`. Dark mode is one `prefers-color-scheme`
  override of those properties. There is no theme toggle: honouring the OS
  setting needs no JavaScript and cannot flash the wrong colours on first paint.
- **Two client components only** (the header, because it holds scroll and menu
  state, and the copy-email button). Everything else is a server component and
  ships no JavaScript of its own.
- **Accessibility is deliberate, not incidental**: a skip link, semantic
  landmarks, a single visible focus style, `aria-expanded` on the menu with
  Escape-to-close and focus return, `aria-live` on the copy confirmation, real
  alt text on the screenshots, and decorative images and icons hidden from the
  accessibility tree.
- **The scroll reveal is pure CSS** — `animation-timeline: view()`, no
  JavaScript. It started as an IntersectionObserver that toggled a class, but
  that version applied `opacity: 0` up front, so a failed bundle would have left
  every section below the fold permanently invisible. The CSS version is wrapped
  in `@supports` and `prefers-reduced-motion: no-preference`, and both guards
  fail to *visible*.
- **Images are not run through the optimizer.** `/_next/image` needs an image
  server the host does not provide, so `images.unoptimized` is set and the
  screenshots are pre-compressed to WebP at their display size instead. Same
  bytes, no dependency on the platform.

## If you are asked about this codebase in an interview

Reasonable questions, and where the answer is:

- *Why Next.js for a static site?* File-based routing gives one template for
  three case studies (`work/[slug]/page.tsx`), the Metadata API handles
  per-page SEO and Open Graph, `next/image` keeps width and height on every
  screenshot so nothing shifts as it loads, and `next/font` self-hosts the
  fonts. All of it prerenders to static HTML.
- *What does `generateStaticParams` do?* Returns the three known slugs at build
  time so each case study becomes a static HTML file rather than being rendered
  per request.
- *Why is `SiteHeader` a client component?* It holds state — scroll position
  and whether the mobile menu is open. `page.tsx` holds no state, so it stays a
  server component and ships no JavaScript.
- *What is `@theme inline` doing?* Exposes the CSS custom properties to
  Tailwind so `text-ink-2` and `bg-paper` resolve to `var(--ink-2)` and
  `var(--paper)` — which is what lets one media query re-theme the whole site.
- *Where is the content?* `src/content/`. Nothing is fetched at runtime.
- *Why `images.unoptimized`?* See above — the deploy target has no image
  optimizer, so the images are optimised at build time by hand instead.
