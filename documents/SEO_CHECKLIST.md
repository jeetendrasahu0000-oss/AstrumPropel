# SEO Verification Checklist — AstrumPropel

## Automated / Endpoint Checks
- [ ] `GET /robots.txt` returns `200` and references `sitemap.xml`
- [ ] `GET /sitemap.xml` returns valid XML with only canonical, published URLs
- [ ] `GET /feed.xml` and `GET /atom.xml` return valid XML feeds
- [ ] `GET /manifest.webmanifest` returns valid PWA JSON
- [ ] `GET /api/enterprise/seo/health` (with Bearer JWT) reports zero critical issues
- [ ] Nonexistent URL returns custom branded 404 page

## Content & On-Page Checks
- [ ] Every public page has one clear `H1` and logical `H2`/`H3` structure
- [ ] Unique titles and descriptions across routes
- [ ] All uploaded images carry descriptive `alt` text
- [ ] No drafts or `/admin` routes appear in `/sitemap.xml`
- [ ] Real company details only (no fabricated reviews, ratings, or addresses)

## Production Launch Checks
- [ ] `NEXT_PUBLIC_SITE_URL="https://astrumpropel.com"`
- [ ] HTTPS active; `www` redirects permanently to apex domain
- [ ] Google Search Console & Bing verification codes configured in env
- [ ] `sitemap.xml` submitted in Google Search Console
