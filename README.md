# Louay Ben Ali — Portfolio

Personal portfolio for Louay Ben Ali, positioned in Business Intelligence &
Data Analytics. The site is English-first, dark editorial, and built on a
simple rule: nothing is published as delivered before it is verified.

**Promise:** I turn business questions into data models, dashboards, and
practical tools.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript (strict)
- Tailwind CSS 4 with `@theme` design tokens
- Motion for React (menu and route transitions, reduced-motion aware)
- Lucide React (icons)
- Local variable fonts via `next/font/local`: Space Grotesk, Inter, JetBrains
  Mono (SIL Open Font License, licenses in `src/assets/fonts/licenses/`)

## Commands

```bash
npm run dev    # local development
npm run build  # production build
npm run start  # serve the production build
npm run lint   # ESLint
npx tsc --noEmit
```

## Routes

| Route | Content |
| --- | --- |
| `/` | Home: hero, selected work, approach, expertise, about, journey, contact |
| `/work` | Public work index with real status per project |
| `/work/reservation-platform` | Case study, academic project — completed |
| `/work/ai-data-agent` | Case study, in progress, private repository |
| `/work/atlas-retail` | Case study, foundation stage |
| `/sitemap.xml`, `/robots.txt` | Generated from the published routes |
| `/opengraph-image` | Generated 1200×630 share card |

Case studies are fixed static routes; any other `/work/*` slug returns the 404
page. NMC and Retail BI are not routable while their records stay
`publicSafe: false`.

## Structure

```
src/
  app/            layout, global styles, home, /work, 404, favicon
  assets/fonts/   local WOFF2 fonts + OFL licenses
  components/
    brand/        dot-grid brand mark
    contact/      Formspree contact form
    home/         hero, work showcase, approach, expertise, about, journey,
                  contact section
    layout/       header, section nav, mobile nav, footer, skip link
    motion/       progressive-enhancement reveal wrapper
    signal-field/ decorative canvas visualization
    ui/           eyebrow, section heading, button link, status pill
    work/         project row/visual, case study view and section layouts
  content/        site metadata, homepage copy, typed project records
  lib/            fonts and class-name helper
```

## Content rules

`src/content/projects.ts` is the single source of truth for project cards.
Every record carries a real status (`live`, `completed`, `in-progress`,
`foundation`, `unverified`), a disclosure line, and `permissionConfirmed` /
`publicSafe` flags.

- Only records with `publicSafe: true` are rendered.
- Each case study follows the same nine parts: overview, context, problem,
  approach, architecture, implementation and contribution, challenges, current
  status, lessons learned.
- Verified Reservation Management Platform facts: Angular, Spring Boot 3.2.5,
  Java 17, PostgreSQL, JWT; reservations, services, time slots, waiting queue,
  reviews; no-show and waiting-time estimation work in the repositories; a
  WhatsApp chatbot and Power BI dashboards delivered, with no screenshots
  available. No public repository, screenshot, or demo.
- Verified AI Data Analysis Agent facts: Python 3.11, DuckDB, Pandas, SQLGlot,
  Plotly, Streamlit, Ollama/Groq, FastMCP. Shared with a teammate, in progress,
  private; the end-to-end agent is not claimed as finished.
- Verified Atlas Retail facts: group academic project, synthetic data generator,
  14 sources, clean and perturbed data, 20 anomalies, tests over the generated
  data. No delivered Databricks, Delta, dbt, Power BI, or ML layer.
- WhatsApp automation and Power BI reporting for the reservation platform are
  delivered, but no screenshot exists; they are described without evidence.
- NMC visuals and brand material require confirmed permission before publishing.
- Retail BI stays unpublished until evidence exists.
- Education dates come from the CV (Licence 2023–2026, Master from 2026); the
  master end date stays unpublished until confirmed. No invented metrics, KPIs,
  testimonials, results, certifications, awards, or experience.
- Project visuals are labelled interpretations, never product screenshots. The
  About section uses a real portrait photograph, not a generated image.

Case studies use the same rule at section level. Each of the nine sections
carries a state — `documented`, `pending`, or `unavailable` — rendered as a
visible chip, so missing evidence reads as missing instead of being filled in.

## Contact form

The form uses Formspree and reads `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
(see `.env.example`). The endpoint value is public by design; no secret is
stored in the browser. While the variable is empty, the page shows an email
fallback and never claims a message was sent. Client-side validation covers
name, email, and message; a hidden honeypot field filters basic bots.

Submissions send a hidden `subject` field (`Portfolio — new message from
{{ name }}`), so notifications in the inbox are titled by sender. Formspree
interpolates the variable server-side on every plan. Fully custom HTML
notification templates are a Business-tier feature, so the email body keeps
Formspree's default layout.

An empty `NEXT_PUBLIC_SITE_URL` must not reach `new URL()`. `src/lib/site-url.ts`
treats blank or whitespace-only values as unset; a bare `??` fallback let `""`
through and crashed every route.

## Sharing and discovery

- `src/app/opengraph-image.tsx` draws the share card from the design tokens
  (no stock image, no screenshot). One consistent card for every route.
- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL` and falls back to
  `http://localhost:3000`; the sitemap and robots file use the same origin.
- Case studies set their own canonical URL, and may set `caseStudy.image` once
  a real share image exists.
- `src/lib/structured-data.ts` emits a `Person` graph site-wide and a
  `CreativeWork` per case study. Only published facts are included; projects are
  not marked up as rated apps because they carry no verified ratings.
- `apple-icon.tsx` and `manifest.ts` derive from the same four-dot geometry as
  `icon.svg`. The sitemap's `lastModified` uses `site.updated`, which is bumped
  on content review, so the route stays static.

## Accessibility & motion

- Skip link, semantic landmarks, visible focus ring, 44px menu target.
- Section nav tracks the active homepage section; mobile menu traps focus,
  locks page scroll, closes on Escape, backdrop tap, outside click, or route
  change, and restores focus to the trigger.
- Case studies expose an "on this page" contents panel on small screens, where
  the long desktop sidebar is hidden.
- Small-caps labels meet 4.5:1 contrast; outline numerals are decorative only.
- Canvas SignalField is decorative (`aria-hidden`), reacts to a fine pointer,
  pauses offscreen, caps DPR at 2, throttles to ~30 fps, and renders a static
  frame under `prefers-reduced-motion`.
- Reveals are progressive enhancement: content is server-rendered and visible
  without JavaScript.
- Animations are short, non-hijacking, and disabled under reduced-motion.
- No custom cursors, no hover-only information, no simulated success states.

## Status

Phase 3.2 — design and interaction polish. Recent work: the mobile menu now
traps focus, locks scroll, and closes on Escape, backdrop tap, outside click, or
route change; case studies gained an "on this page" panel on small screens; the
contact area has a copy-email action; and every route now ships a generated
share card, sitemap, and robots file, with `NEXT_PUBLIC_SITE_URL` fixing the
canonical origin at deploy. Small-caps label contrast was raised to meet 4.5:1.
All project visuals remain labelled illustrative interpretations; no screenshots
are fabricated. Phase 3.1 recorded the CV review: education dates (Licence
2023–2026, Master from 2026) and language levels are published, and the
reservation case study records the WhatsApp chatbot and Power BI dashboards as
delivered, with no screenshots available.

Phase 3.3 used the supplied CV as second-source evidence and later replaced it
with the current LaTeX CV, which supersedes the earlier PDF. The Journey
experience track was rebuilt from it: Mission Officer at Junior Entreprise
Tunisie, Project Consultant at NMC (2023–2025), the children's activity
supervisor role (2021–2023), the 2026 final-year project at B2M-IT, and the
SECADENORD internship with its dataset analysis, Power BI dashboards, and Excel
automation. A per-entry badge replaced the internship-only label.

Roles outside the professional field are deliberately excluded: the site is a
business-intelligence portfolio, so unrelated employment is not listed.
The reservation case study gains a `Context` row naming B2M-IT and pins Angular
17. Skills were corrected against the CV (DuckDB, PHP, Angular 17, MySQL).

Both CVs are published under `public/cv/`. The LinkedIn handle comes from the
profile the owner supplied and was corroborated publicly; the LaTeX source
still carries a different handle and should be corrected there. `NMC` the
project remains withheld even though the CV lists a junior-enterprise role
there, because the role does not grant permission to publish the commercial
work.

Verified locally with ESLint, `tsc --noEmit`, a production build, and headless
Chromium at 1440 / 1024 / 768 / 390 / 320, including focus-trap, menu dismissal,
contents-panel, clipboard, and contrast checks. No commit, push, or deployment is
performed without explicit approval.
