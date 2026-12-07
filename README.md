# Broll — Website

The marketing site for **Broll**, the agentic AI video editor that turns raw
footage into a finished first cut — story, captions and grade — ready for
Premiere, Resolve or Final Cut. Live at [trybroll.com](https://www.trybroll.com).

## What is Broll?

Upload raw footage and describe the video you want. Broll's agent understands
the footage, finds the moments, builds the story, edits the timeline, writes
captions, grades colour, lip syncs and exports — without manual timeline work.
It is built for production houses and creator teams, is backed by Google for
Startups, and works with 2,000+ creators and 20+ production houses generating
300M+ monthly views.

## What the site does

- **Home** — hero with a live launch countdown, an interactive in-browser demo
  of the Broll app, capabilities, comparison, launch film, use cases and FAQ.
- **Early access** (`/early-access`) — sign-up form. It saves the lead to
  Postgres, notifies the team by email and sends the submitter a confirmation
  email. (`/demo` and `/schedule-demo` redirect here.)
- **Product, Pricing, About, Blog, Privacy, Terms** and SEO landing pages
  (AI video editor, for production houses, AI vs manual editing, vs B-roll
  generators).
- SEO plumbing: sitemap, robots, `llms.txt`, JSON-LD, Open Graph images and an
  IndexNow script.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
Framer Motion, GSAP and Lenis for motion · Neon Postgres · Nodemailer (Zoho
SMTP) · Firebase Analytics · deployed on Vercel.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

### Environment variables

Create `.env.local`:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string (`demo_requests` table is created on first use) |
| `ZOHO_EMAIL_USER` | Zoho mailbox that sends the emails |
| `ZOHO_EMAIL_APP_PASSWORD` | App password for that mailbox |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Analytics web config |
| `NEXT_PUBLIC_SITE_URL` | Optional — overrides the site URL on preview/staging |

## Launch settings

The countdown target lives in `src/lib/launch.ts` (`LAUNCH_DATE`, IST). The
early-access date is mentioned only in the confirmation email
(`src/lib/email.ts`).

## Project layout

```
src/app/          pages, API route (api/early-access), sitemap, llms.txt
src/components/   home/, site/, fx/ (motion), ui/
src/lib/          site config, FAQs, blog posts, email, db, launch dates
public/           logos, clip photos, launch film
```

Design rules and the palette are documented in [`DESIGN.md`](./DESIGN.md).
