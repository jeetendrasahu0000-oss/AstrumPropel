# CMS Documentation — AstrumPropel

## Dynamic Content Architecture
- **Global Settings (`website_settings`):** Central document (`key: "global"`) storing `company`, `theme`, `homepage`, `navigation`, `footer`, and `seo`.
- **Pages & Revisions (`pages`, `page_revisions`):** Every update via `PATCH /api/cms/pages/:id` automatically snapshots the previous version into `page_revisions`.
- **Blog Publishing Lifecycle:**
  - `DRAFT` — Visible only in authenticated admin views.
  - `PUBLISHED` — Publicly accessible at `/blog/[slug]`, included in `/sitemap.xml`, `/feed.xml`, and `/atom.xml`.
  - `SCHEDULED` — Automatically promoted to `PUBLISHED` by `BlogService.publishScheduledPosts()` (`@Cron(EVERY_MINUTE)`) once `scheduledFor <= now`.
- **On-Demand Cache Revalidation:** Call `POST https://astrumpropel.com/api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>` and JSON body `{ "path": "/" }`.
