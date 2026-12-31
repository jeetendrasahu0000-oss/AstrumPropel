# Deployment Guide — AstrumPropel (`https://astrumpropel.com`)

## Production Checklist
1. Provision managed MongoDB (e.g., MongoDB Atlas) and set production `DATABASE_URL`.
2. Deploy `apps/backend` (NestJS) with `npm run build:backend` and `npm run start:prod --workspace=apps/backend`.
3. Deploy `apps/frontend` (Next.js) with `NEXT_PUBLIC_SITE_URL=https://astrumpropel.com` and `NEXT_PUBLIC_API_URL=https://api.astrumpropel.com/api`.
4. Configure HTTPS/TLS and DNS so `www.astrumpropel.com` permanently redirects to `https://astrumpropel.com`.
5. Set all backend secrets (`JWT_SECRET`, `JWT_REFRESH_SECRET`, `CLOUDINARY_*`, `WEB3FORMS_ACCESS_KEY`, `GMAIL_APP_PASSWORD`, `REVALIDATE_SECRET`).
6. Run `npm run db:seed` once to initialize base collections and the Super Admin account.
7. Verify `/api/health`, `/robots.txt`, `/sitemap.xml`, `/feed.xml`, `/atom.xml`, and `/manifest.webmanifest`.
