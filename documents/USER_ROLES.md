# User Roles & Permissions — AstrumPropel

Defined in `apps/backend/src/database/schemas/admin-user.schema.ts` (`AdminRole`).

| Role | Description | Key Capabilities |
|---|---|---|
| `SUPER_ADMIN` | Full platform owner | Manage all settings, integrations, admin users, SEO, content, media, CRM, and audit logs |
| `ADMIN` | Operational administrator | Manage pages, services, projects, blog, media, inquiries, customers, and quotations |
| `EDITOR` | Content manager | Create, edit, and publish/schedule blog posts, categories, tags, and media |
| `SEO_MANAGER` | Search & metadata specialist | Manage page/post SEO metadata, redirects, verification codes, and sitemap hygiene |
| `SUPPORT_MANAGER` | Customer support lead | Review contact inquiries, support tickets, and newsletter subscribers |

> **Implementation note:** Currently all administrative APIs require a valid JWT via `JwtAuthGuard`, and `AdminUser.role` is persisted in MongoDB and embedded in JWT payloads to support fine-grained role guards as team size grows.
