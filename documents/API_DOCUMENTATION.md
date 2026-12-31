# API Documentation — AstrumPropel REST API

Base URL (local): `http://localhost:4000/api`

Standard success envelope:
```json
{
  "success": true,
  "data": {}
}
```

## Public Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Service and MongoDB connection status |
| `GET` | `/api/services` | List published services ordered by `order` |
| `GET` | `/api/services/:slug` | Get a published service by slug |
| `GET` | `/api/projects?category=` | List published projects (optional category filter) |
| `GET` | `/api/projects/:slug` | Get a published project by slug |
| `GET` | `/api/blog?category=&search=&tag=&page=&limit=` | Paginated published blog posts |
| `GET` | `/api/blog/categories` | List active blog categories |
| `GET` | `/api/blog/tags` | List blog tags |
| `GET` | `/api/blog/authors` | List blog authors |
| `GET` | `/api/blog/:slug` | Get published article with approved comments & related posts |
| `POST` | `/api/blog/comments` | Submit a moderated comment (`approved: false`) |
| `POST` | `/api/contact` | Submit project inquiry (MongoDB + optional Web3Forms/Gmail) |
| `POST` | `/api/newsletter` | Subscribe email (duplicate-safe upsert) |
| `GET` | `/api/cms/settings` | Fetch public global `WebsiteSettings` |
| `GET` | `/api/cms/pages` | List published CMS pages |
| `GET` | `/api/cms/pages/:slug` | Fetch published CMS page |
| `GET` | `/api/cms/redirects` | Fetch active redirects |
| `GET` | `/api/cms/testimonials` | Fetch published testimonials |
| `GET` | `/api/cms/careers` | Fetch published job listings |

### Example: `POST /api/contact`
```json
{
  "fullName": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "+91 98000 00000",
  "companyName": "Example Labs",
  "serviceRequired": "Artificial Intelligence",
  "budget": "$10,000 – $25,000 / ₹8L – ₹20L",
  "message": "We want to build a custom PCB visual inspection workflow."
}
```

## Authentication Endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Exchange email/password for JWT `accessToken` + `refreshToken` |
| `GET` | `/api/auth/me` | Bearer JWT | Return current authenticated admin user |

## Protected Admin Endpoints (`Authorization: Bearer <token>`)

- **Overview & Inquiries:** `GET /api/admin/overview`, `GET /api/admin/inquiries`, `PATCH /api/admin/inquiries/:id`, `GET /api/admin/subscribers`
- **Services CRUD:** `GET/POST /api/admin/services`, `PATCH/DELETE /api/admin/services/:id`
- **Projects CRUD:** `GET/POST /api/admin/projects`, `PATCH/DELETE /api/admin/projects/:id`
- **Blog CMS:** `GET /api/blog/admin/all`, `GET /api/blog/analytics`, `POST /api/blog`, `PATCH/DELETE /api/blog/:id`, `POST /api/blog/categories`, `DELETE /api/blog/categories/:id`, `POST /api/blog/tags`, `GET /api/blog/comments/admin`, `PATCH /api/blog/comments/:id/approve`, `DELETE /api/blog/comments/:id`
- **Cloudinary Media:** `GET /api/media`, `POST /api/media/signature`, `POST /api/media`, `PATCH /api/media/:id`, `DELETE /api/media/:id`
- **CMS Core & CRM:** `PATCH /api/cms/settings`, `GET /api/cms/pages/admin/all`, `POST /api/cms/pages`, `PATCH/DELETE /api/cms/pages/:id`, `GET /api/cms/pages/:id/revisions`, `POST/DELETE /api/cms/redirects`, `GET/POST /api/cms/customers`, `GET /api/cms/quotations`, `GET /api/cms/tickets`, `GET /api/cms/applications`, `GET /api/cms/activity-logs`
- **APITxT Status:** `GET /api/apitxt/status`
- **Enterprise Modules (`/api/enterprise/*`):**
  - Public: `GET /api/enterprise/status`, `GET /api/enterprise/kb?search=`, `POST /api/enterprise/assistant`, `POST /api/enterprise/appointments`, `POST /api/enterprise/tickets`, `POST /api/enterprise/careers/:careerId/apply`
  - Protected: `GET/POST /api/enterprise/leads`, `PATCH /api/enterprise/leads/:id`, `GET/POST /api/enterprise/invoices`, `GET /api/enterprise/appointments`, `POST /api/enterprise/kb`, `GET /api/enterprise/notifications`, `PATCH /api/enterprise/notifications/:id/read`, `GET /api/enterprise/integrations/health`, `GET /api/enterprise/seo/health`, `GET /api/enterprise/analytics`, `GET /api/enterprise/security/events`, `GET /api/enterprise/backups`
