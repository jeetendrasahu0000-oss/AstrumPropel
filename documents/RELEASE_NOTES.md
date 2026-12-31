# Release Notes — AstrumPropel

## Release v2.0.0 — Dynamic CMS, MongoDB, Cloudinary & Technical SEO

### Breaking Changes
- **Database Migration:** PostgreSQL and Prisma ORM have been **completely removed**. All persistence now uses **MongoDB (`mongodb://127.0.0.1:27017/astrumpropel`) + Mongoose**.
- Seed command changed from `npm run prisma:seed` to `npm run db:seed`.

### Highlights
- Complete Blog CMS powered by **Tiptap** with Draft / Publish / Scheduled (`@Cron`) workflows and moderated comments.
- **Cloudinary** signed uploads with folder taxonomy and MongoDB metadata sync.
- Centralized **Admin Control Center** (`/admin`) for Blog, Media, CMS Pages, Theme & SEO, Services, Projects, Inquiries, and Activity Logs.
- Production Technical SEO targeting `https://astrumpropel.com` (dynamic sitemap, RSS/Atom feeds, PWA manifest, JSON-LD, `www` → apex redirect, security headers, and `/api/revalidate`).
