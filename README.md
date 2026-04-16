# Red Lantern Tattoo & Piercing

Official website for **Red Lantern Tattoo & Piercing** — a lantern-lit tattoo & piercing studio in the heart of Victoria's Chinatown (551 Fisgard St, Victoria BC).

Built with Next.js 16, TypeScript, Tailwind v4, shadcn/ui (base-ui variant), Framer Motion, and Resend.

---

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (`@theme inline`, oklch tokens)
- **UI primitives:** shadcn/ui "base-nova" (built on `@base-ui/react`)
- **Motion:** Framer Motion 12 (scroll-reveal + breathing idle animations)
- **Forms:** React Hook Form + Zod v4
- **Email:** Resend (primary) with SMTP/Nodemailer fallback
- **Fonts:** Bungee (display) + Inter (body) via `next/font`
- **Icons:** Lucide React

---

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | What it does                                   |
| --------------- | ---------------------------------------------- |
| `npm run dev`   | Dev server with Turbopack                      |
| `npm run build` | Production build (runs TypeScript + Turbopack) |
| `npm run start` | Start the production server                    |
| `npm run lint`  | Run ESLint                                     |

---

## Environment variables

Only required for the contact form (`/api/contact`). Without these, the form validates + rate-limits but returns a 500 in production.

Copy `.env.example` → `.env.local` and fill in:

| Variable            | Required?        | Purpose                                                                 |
| ------------------- | ---------------- | ----------------------------------------------------------------------- |
| `CONTACT_TO_EMAIL`  | Yes (for email)  | Recipient for contact-form submissions, e.g. `hello@redlanterntattoo.com` |
| `RESEND_API_KEY`    | Either/or        | Resend API key — primary email provider                                 |
| `SMTP_HOST`         | Either/or        | SMTP host (fallback if Resend is not set)                               |
| `SMTP_PORT`         | For SMTP         | Default `587`                                                           |
| `SMTP_SECURE`       | For SMTP         | `"true"` for port 465, otherwise omit                                   |
| `SMTP_USER`         | For SMTP         | SMTP auth user                                                          |
| `SMTP_PASS`         | For SMTP         | SMTP auth pass                                                          |
| `SMTP_FROM`         | For SMTP         | Override `From:` header                                                 |

In development, if neither Resend nor SMTP is configured, the API logs the would-be email to the console and returns `{ ok: true }` so the form UI can be exercised.

---

## Project structure

```
app/
  api/contact/route.ts   POST handler (zod validation, rate-limit, Resend + SMTP)
  artists/[slug]/        Dynamic per-artist pages (generateStaticParams)
  about/ | artists/ | contact/ | piercing/
  layout.tsx             Root layout — fonts, metadata, JSON-LD, ThemeProvider
  globals.css            Brand tokens + utilities (.grain, .glow-red, etc.)
components/
  home/                  Hero, AboutIntro, ArtistsStrip, Reviews, Map, FAQ, CtaBand
  pages/                 Composed page components (about, artists, piercing, contact)
  site/                  Header, Footer, BookNowSheet, ThemeProvider
  shared/                CatMascot, GrainOverlay, JSON-LD
  contact/               Contact form
  ui/                    shadcn/ui primitives (Button, Sheet, Accordion, Form, …)
content/
  site.ts                Single source of truth for address, phone, hours, social
  artists.ts             Artist roster (5 artists)
  faq.ts                 Home FAQ + piercing FAQ
  reviews.ts             Testimonials
lib/
  utils.ts               cn()
```

---

## Brand

| Token       | Value     | Role                                  |
| ----------- | --------- | ------------------------------------- |
| `#B91C1C`   | Deep red  | Primary brand (CTAs, accents, glow)   |
| `#141012`   | Warm ink  | Dark background                       |
| `#F5EFE4`   | Cream     | Light background / hero text          |
| `#C9A14A`   | Muted gold | Tertiary accent (hairlines, eyebrows) |

All color tokens live in `app/globals.css`; Tailwind references them via `@theme inline`.

---

## Accessibility

- WCAG 2.1 AA contrast on all text
- Skip link, focus rings on every interactive element
- Keyboard-navigable menus, accordions, forms
- `prefers-reduced-motion` globally suppresses animations (see `app/globals.css`)
- JSON-LD `LocalBusiness` / `TattooParlor` schema for SEO

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. In **Project → Settings → Environment Variables**, add the vars from [Environment variables](#environment-variables).
4. Deploy. Framework preset auto-detects Next.js.

Locally:

```bash
npx vercel link      # link this folder to a Vercel project
npx vercel --prod    # one-off prod deploy from CLI
```

---

## Editing content

Most copy lives under `content/` — no code changes needed for day-to-day updates:

- **Studio info, hours, phone:** `content/site.ts`
- **Artists (name, bio, gallery, Instagram):** `content/artists.ts`
- **FAQ:** `content/faq.ts`
- **Reviews:** `content/reviews.ts`

To add an artist, append to `ARTISTS` in `content/artists.ts`. The artist detail page at `/artists/[slug]` is auto-generated via `generateStaticParams`.

---

## Notes on Next.js 16

This project uses Next.js 16 (released late 2025). Things that differ from Next 14/15:

- `params` in dynamic routes is now `Promise<{ slug: string }>` (awaited in server components).
- `next lint` was removed — use `npm run lint` which invokes `eslint` directly.
- Turbopack is the default bundler for both `dev` and `build`.

See `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` for the full upgrade guide.
