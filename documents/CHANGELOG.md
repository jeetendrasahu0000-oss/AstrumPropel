# Changelog — AstrumPropel

## [2.1.0] — 2026-12-31
### Added
- Enterprise Mongoose schemas (`leads`, `invoices`, `appointments`, `knowledge_base`, `notifications`, `security_events`, `backup_records`).
- NestJS `EnterpriseModule` (`/api/enterprise/*`) with real integration health checks, real MongoDB analytics, SEO health check, ticket creation, appointment scheduling, KB search, and FAQ Support Assistant.
- Public frontend routes: `/portal`, `/knowledge-base`, `/careers`, and floating `SupportAssistant` widget.
- Added complete beginner-friendly SEO user manual: `documents/SEO_HOW_TO_USE.md`.

## [2.0.0] — 2026-12-31
### Added
- Migrated entire backend database layer from PostgreSQL/Prisma to **MongoDB + Mongoose**.
- Added 24 Mongoose schemas covering CMS Pages, Revisions, WebsiteSettings, Blog, Comments, Views, Cloudinary Media, CRM (`Customers`, `Quotations`, `SupportTickets`, `Careers`, `JobApplications`), Redirects, and ActivityLogs.
- Added **BlogModule** with search, category filter, reading time, moderated comments, analytics, and `@Cron` scheduled publishing.
- Added **CloudinaryModule** for backend-signed uploads, folder management, and remote asset deletion.
- Added **TiptapEditor** and expanded `/admin` Control Center.
- Added Technical SEO suite for `https://astrumpropel.com`: `manifest.webmanifest`, `llms.txt`, dynamic `sitemap.xml`, `robots.txt`, `/feed.xml`, `/atom.xml`, `/api/revalidate`, and `BlogPosting` / `BreadcrumbList` JSON-LD.
- Added complete engineering documentation under `documents/`.

### Removed
- Removed PostgreSQL and Prisma completely (`apps/backend/prisma/`, `@prisma/client`, `prisma`).

## [1.0.0] — 2026-12-31
### Added
- Initial AstrumPropel monorepo, emerald glassmorphism UI, HTML5 Canvas water effects, transparent brand logo extraction, hero visual, 9 services, 6 demo projects, NestJS API, and modular APITxT adapter.
