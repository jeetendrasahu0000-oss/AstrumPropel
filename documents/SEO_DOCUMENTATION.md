# Technical SEO Documentation — AstrumPropel

- **Canonical Domain:** `https://astrumpropel.com`
- **WWW Redirect:** Permanent redirect from `www.astrumpropel.com` → `https://astrumpropel.com` in `apps/frontend/next.config.mjs`.

## Implemented SEO Assets
- `apps/frontend/app/robots.ts` — Allows public routes; disallows `/admin/`, `/api/`, `/dashboard/`, `/private/`.
- `apps/frontend/app/sitemap.ts` — Dynamically merges core routes, Services, Projects, published Blog posts, and published CMS Pages.
- `apps/frontend/public/manifest.webmanifest` — PWA metadata with `#020807` background, `#003F35` theme color, and `192x192` / `512x512` icons.
- `apps/frontend/app/feed.xml/route.ts` — RSS 2.0 feed of recently published blog articles.
- `apps/frontend/app/atom.xml/route.ts` — Atom 1.0 feed of recently published blog articles.
- `apps/frontend/public/llms.txt` — Informational AI-search overview.
- `apps/frontend/app/not-found.tsx` — Custom branded 404 page.

## Structured Data (JSON-LD)
Generated via `apps/frontend/lib/seo.ts`:
- `Organization` (global layout)
- `Service` (`/services/[slug]`)
- `BlogPosting` & `BreadcrumbList` (`/blog/[slug]`)
- `WebSite` helper available for search action

## Google Search Console Setup
1. Sign in to Google Search Console and add `https://astrumpropel.com` as a Domain or URL-prefix property.
2. Copy the HTML meta verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (or save in Admin → **Theme & SEO**).
3. Deploy the site and click **Verify**.
4. Submit `https://astrumpropel.com/sitemap.xml`.
