# Testing Strategy — AstrumPropel

## Current Verified Checks
- `npm run build:shared` — TypeScript compilation of shared types
- `npm run build:backend` — NestJS strict TypeScript compilation (`nest build`)
- `npm run build:frontend` — Next.js production build & type validation (31/31 routes)

## Validation Matrix
| Area | What to Verify |
|---|---|
| Health & DB | `GET /api/health` reports `database: "connected"` |
| Auth & Security | Unauthenticated calls to `/api/admin/*`, `/api/media/*`, and `POST /api/blog` return `401` |
| Contact Form | Invalid fields return `400`; honeypot `website` silently discards; valid inquiry persists in `contact_inquiries` |
| Blog CMS | Drafts excluded from `/blog` and `/sitemap.xml`; published posts appear immediately; scheduled posts promote via cron |
| Cloudinary | `POST /api/media/signature` returns signed payload only when authenticated and configured |
| SEO | `/robots.txt`, `/sitemap.xml`, `/feed.xml`, `/atom.xml`, `/manifest.webmanifest` return HTTP `200` with valid content |
| Responsive UI | Desktop, laptop, tablet, Android, iPhone — zero horizontal overflow |
| Accessibility | Proper H1/H2 hierarchy, image `alt` text, keyboard focus states, `prefers-reduced-motion` |
