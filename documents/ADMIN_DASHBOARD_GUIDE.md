# Admin Dashboard Guide — AstrumPropel CMS

URL: `http://localhost:3000/admin` (production: `https://astrumpropel.com/admin`)

Sign in with the account seeded via `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` (`npm run db:seed`).

## Sidebar Sections

1. **Overview:** Live MongoDB counts for Services, Projects, Blog Posts, Media Assets, CMS Pages, Inquiries, and Subscribers.
2. **Blog (Tiptap):** Create, draft, publish immediately, or schedule blog articles using the Tiptap rich-text editor; manage SEO meta title/focus keyword; delete posts; approve moderated comments.
3. **Cloudinary Media:** Choose a folder under `astrumpropel/*`, upload images/videos via backend-signed Cloudinary uploads, copy secure URLs, and delete assets from both Cloudinary and MongoDB.
4. **CMS Pages:** Create and track dynamic draft/published CMS pages.
5. **Theme & SEO:** Update company name, tagline, official email/phone, hero heading, theme color tokens (`primaryBg`, `electricGreen`), and Google/Bing site verification codes.
6. **Services & Projects:** View and manage service categories and project portfolio entries.
7. **Inquiries:** Review submitted contact form inquiries from MongoDB.
8. **Activity Logs:** Inspect recent administrative changes recorded in `activity_logs`.
