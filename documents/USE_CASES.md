# Use Cases — AstrumPropel

## UC-001: Explore Services & Case Studies
- **Actor:** Public Website Visitor
- **Description:** Browse AstrumPropel's 9 service categories and filterable demonstration projects.
- **Preconditions:** Frontend is accessible; API or fallback data available.
- **Main Flow:** Visitor opens `/` → clicks Services or Projects → selects category filter → navigates to `/services/[slug]` or `/projects/[slug]`.
- **Alternative Flow:** Visitor navigates directly via `/sitemap.xml` or search engine link.
- **Exception Flow:** Invalid slug returns custom branded 404 (`app/not-found.tsx`).
- **Postconditions:** Visitor views full capability details and a pre-selected inquiry CTA.
- **Security Considerations:** Only `published: true` documents are served publicly.

## UC-002: Submit Project Inquiry
- **Actor:** Public Website Visitor
- **Description:** Submit project requirements through the contact form.
- **Preconditions:** Contact page or homepage Contact section loaded.
- **Main Flow:** Visitor fills form → client submits `POST /api/contact` → NestJS validates DTO → checks honeypot → stores in MongoDB `contact_inquiries` → triggers optional Web3Forms & Gmail SMTP notifications → returns success message.
- **Alternative Flow:** Optional integrations disabled → inquiry is still safely stored in MongoDB.
- **Exception Flow:** Validation errors return HTTP 400 with field feedback; bot honeypot silently discarded.
- **Postconditions:** Inquiry appears inside Admin Dashboard → Inquiries.
- **Security Considerations:** Server-side DTO validation, honeypot spam trap, no secrets exposed in frontend.

## UC-003: Publish or Schedule Blog Article (Tiptap)
- **Actor:** Content Manager / Admin User
- **Description:** Create, format, optimize for SEO, and publish or schedule a blog article.
- **Preconditions:** Authenticated JWT session in `/admin`.
- **Main Flow:** Admin opens **Blog (Tiptap)** → enters title, slug, excerpt, category, SEO fields → composes content in Tiptap → selects `PUBLISHED` or `SCHEDULED` → saves via `POST /api/blog`.
- **Alternative Flow:** Save as `DRAFT` to keep private.
- **Exception Flow:** Missing required fields or expired JWT prompts re-authentication/correction.
- **Postconditions:** Published posts appear on `/blog`, `/blog/[slug]`, `/sitemap.xml`, `/feed.xml`, and `/atom.xml`. Scheduled posts auto-publish via NestJS `@Cron(EVERY_MINUTE)`.
- **Security Considerations:** Protected by `JwtAuthGuard`; drafts excluded from public endpoints and sitemaps.

## UC-004: Upload & Manage Cloudinary Media
- **Actor:** Admin User / Content Manager
- **Description:** Upload images/videos securely to Cloudinary and manage metadata in MongoDB.
- **Preconditions:** Valid JWT session and Cloudinary env vars configured in `apps/backend/.env`.
- **Main Flow:** Admin selects folder → chooses file → frontend calls `POST /api/media/signature` → uploads directly to Cloudinary API → persists metadata via `POST /api/media`.
- **Exception Flow:** Unconfigured Cloudinary returns HTTP 400 explaining required env vars.
- **Postconditions:** Asset appears in Media Library with Copy URL and Delete controls.
- **Security Considerations:** `CLOUDINARY_API_SECRET` never leaves the backend.

## UC-005: Update Global Theme, Company Info & SEO
- **Actor:** Super Admin
- **Description:** Update brand name, tagline, contact details, colors, hero heading, and search verification codes.
- **Preconditions:** Authenticated JWT session.
- **Main Flow:** Admin navigates to **Theme & SEO** → modifies fields → submits `PATCH /api/cms/settings` → change persisted in `website_settings` and logged in `activity_logs`.
- **Postconditions:** Settings persisted in MongoDB; optional `POST /api/revalidate` refreshes Next.js cache.
- **Security Considerations:** Protected endpoint; audit-logged.
