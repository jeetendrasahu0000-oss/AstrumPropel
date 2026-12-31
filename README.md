# AstrumPropel

> **"Engineering Tomorrow. Empowering Innovation."**

Commercial IT, Electronics, Robotics, Artificial Intelligence, Software Development & Digital Solutions platform for **AstrumPropel** (`https://astrumpropel.com`).

Built as an npm workspaces monorepo using **Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Tiptap, NestJS 10, MongoDB, Mongoose, and Cloudinary**.

---

## Documentation

Complete engineering, architecture, database, API, CMS, Cloudinary, SEO, testing, and deployment documentation lives in [`documents/`](./documents/README.md).
- Beginner-friendly SEO User Manual: [`documents/SEO_HOW_TO_USE.md`](./documents/SEO_HOW_TO_USE.md)
- Free-Tier Infrastructure & Cost Report (\$0 target): [`documents/FREE_INFRASTRUCTURE_GUIDE.md`](./documents/FREE_INFRASTRUCTURE_GUIDE.md) | [`documents/INFRASTRUCTURE_COST_REPORT.md`](./documents/INFRASTRUCTURE_COST_REPORT.md)
- Public Enterprise Routes: `/portal` (Support Tickets & Appointments), `/knowledge-base`, `/careers`, plus floating Support Assistant widget.

## Project Structure

```text
AstrumPropel/
├── apps/
│   ├── frontend/          # Next.js 15 public website, /blog, /admin CMS
│   └── backend/           # NestJS 10 REST API, Mongoose, Cloudinary, Nodemailer
├── packages/
│   └── shared/            # Shared TypeScript types & brand palette
├── documents/             # Complete project documentation suite
├── .env.example
├── docker-compose.yml     # Local MongoDB 7 container
└── package.json
```

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `apps/backend/.env` and `apps/frontend/.env.local`. Configure `DATABASE_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, and optional `CLOUDINARY_*`, `WEB3FORMS_ACCESS_KEY`, `GMAIL_*`, and `APITXT_*` values.

### 3. Start Local MongoDB
```bash
docker compose up -d
```

### 4. Seed Initial Data & Super Admin
```bash
npm run db:seed
```

### 5. Run Development Servers
```bash
npm run dev
```

- **Frontend:** `http://localhost:3000`
- **Blog:** `http://localhost:3000/blog`
- **Admin CMS:** `http://localhost:3000/admin`
- **Backend API:** `http://localhost:4000/api`
- **Health Check:** `http://localhost:4000/api/health`

### 6. Production Build
```bash
npm run build
```

## Version
`v2.0.0` — MongoDB + Mongoose + Cloudinary + Tiptap CMS + Technical SEO (`https://astrumpropel.com`). See [`documents/CHANGELOG.md`](./documents/CHANGELOG.md) and [`documents/RELEASE_NOTES.md`](./documents/RELEASE_NOTES.md).
