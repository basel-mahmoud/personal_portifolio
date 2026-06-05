# Basel Mahmoud — Portfolio

Personal portfolio site for Basel Mahmoud, Full Stack Product Engineer. Showcases selected work, a featured Diasens case study (patent-pending neuropathy detection), project deep-dives, and a contact form.

**Live:** [baselsemsam.codes](https://baselsemsam.codes)

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS, Framer Motion, GSAP, Lenis
- **3D:** Spline
- **Backend:** Neon Postgres, API routes
- **Email:** Nodemailer (SMTP)
- **Deploy:** Vercel

## Features

- Hero, about, process, testimonials, and contact sections
- **Most Proud Project** — Diasens with USPTO filing receipt
- **Selected Work** — Eyedx (featured), IRIS, 3DLP, Finsahib
- Project overview modals with stack, scope, and links
- Contact form with rate limiting, CORS, and SMTP delivery
- Downloadable IRIS APK, CV, and patent receipt in `public/`

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Copy `.env.example` to `.env.local`. **Never commit `.env.local`.**

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Neon Postgres connection string |
| `ALLOWED_ORIGINS` | CORS allowlist (comma-separated) |
| `ADMIN_API_KEY` | Protects admin API routes |
| `SMTP_*` | Contact form email delivery |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata |

## Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run start    # run production build
npm run lint     # ESLint
```

Before pushing, run the secret scan:

```powershell
.\scripts\check-no-secrets.ps1
```

## Security notes

- Secrets live only in `.env.local` (gitignored)
- `.vercel/`, `.cursor/`, `Project apps/`, and credential files are gitignored
- Contact API uses rate limiting, input sanitization, and CORS

## Deploy

Linked to Vercel (`personal_portifolio`). Production deploy:

```bash
npx vercel deploy --prod
```

Set environment variables in the Vercel dashboard for production — do not rely on `.env.local` in deploy.

## License

Private portfolio project. All rights reserved.
