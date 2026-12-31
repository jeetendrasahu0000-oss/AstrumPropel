# Project Requirements — AstrumPropel

Requirements are assigned unique traceable IDs (`FR-xxx`, `NFR-xxx`, `SEC-xxx`).

## Functional Requirements (FR)

| ID | Requirement | Status |
|---|---|---|
| FR-001 | Public responsive website with emerald glassmorphism UI and HTML5 Canvas water effects | Implemented |
| FR-002 | Dynamic Services catalog (9 categories) with SEO detail pages (`/services/[slug]`) | Implemented |
| FR-003 | Projects portfolio with category filtering and case study pages (`/projects/[slug]`) | Implemented |
| FR-004 | Contact inquiry submission persisted in MongoDB with optional Web3Forms & Gmail SMTP notifications | Implemented |
| FR-005 | Newsletter subscription endpoint (`POST /api/newsletter`) with duplicate-safe upsert | Implemented |
| FR-006 | Full Blog CMS (`/blog`, `/blog/[slug]`) with search, category filter, reading time, and moderated comments | Implemented |
| FR-007 | Tiptap rich-text blog editor inside Admin Dashboard with draft/publish/schedule support | Implemented |
| FR-008 | Automatic scheduled blog publishing via NestJS `@Cron` scheduler | Implemented |
| FR-009 | Cloudinary signed media upload API and MongoDB metadata registry | Implemented |
| FR-010 | Dynamic CMS pages (`Pages` + `PageRevisions`) and global `WebsiteSettings` | Implemented |
| FR-011 | Technical SEO: `robots.txt`, dynamic `sitemap.xml`, `manifest.webmanifest`, `/feed.xml`, `/atom.xml`, `/llms.txt`, JSON-LD | Implemented |
| FR-012 | Modular APITxT integration adapter (`https://apitxt.com`) without hardcoded credentials | Implemented |

## Non-Functional Requirements (NFR)

| ID | Requirement | Notes |
|---|---|---|
| NFR-001 | Responsive across desktop, laptop, tablet, Android, and iPhone | Tailwind CSS v4 grid/flex layouts, no horizontal overflow |
| NFR-002 | Optimized Core Web Vitals (LCP, INP, CLS) | Next.js `Image`, lazy-loaded Tiptap, lightweight Canvas loop |
| NFR-003 | Motion accessibility | Respects `prefers-reduced-motion` in CSS and `WaterCanvas.tsx` |
| NFR-004 | Modular maintainability | npm workspaces monorepo (`apps/frontend`, `apps/backend`, `packages/shared`) |
| NFR-005 | Zero hardcoded secrets | All credentials loaded from environment variables |

## Security Requirements (SEC)

| ID | Requirement | Implementation |
|---|---|---|
| SEC-001 | Admin routes protected by JWT authentication | `JwtAuthGuard` on `/api/admin/*`, `/api/media/*`, write routes on `/api/blog/*` and `/api/cms/*` |
| SEC-002 | Secure password hashing | `bcryptjs` with cost factor 12 for seeded admin accounts |
| SEC-003 | Strict request DTO validation | NestJS global `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`) |
| SEC-004 | Spam protection on public contact form | Honeypot field (`website`) silently discards automated submissions |
| SEC-005 | Server-only secrets | `CLOUDINARY_API_SECRET`, `JWT_SECRET`, `GMAIL_APP_PASSWORD`, `WEB3FORMS_ACCESS_KEY` stay exclusively in backend |
| SEC-006 | Rate limiting | `@nestjs/throttler` configured globally (120 req / 60s) |
| SEC-007 | Security HTTP headers | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` in `next.config.mjs` |
