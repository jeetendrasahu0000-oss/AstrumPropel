# System Architecture — AstrumPropel

## High-Level Architecture

```mermaid
flowchart LR
  Visitor["Public Visitor / Browser"] --> Next["Next.js 15 Frontend (apps/frontend :3000)"]
  Admin["Admin User (/admin)"] --> Next
  Next -->|"REST API / JSON"| Nest["NestJS 10 Backend (apps/backend :4000/api)"]
  Nest -->|"Mongoose ODM"| Mongo[("MongoDB (:27017/astrumpropel)")]
  Nest -->|"Signed Upload & Destroy"| Cloud["Cloudinary CDN"]
  Admin -->|"Direct Signed Upload"| Cloud
  Nest -->|"Optional Server-Side Forward"| W3F["Web3Forms API"]
  Nest -->|"Optional SMTP (App Password)"| Gmail["Gmail SMTP"]
  Nest -->|"Optional Modular Adapter"| APITxT["APITxT (apitxt.com)"]
  Nest -->|"POST /api/revalidate"| Next
```

## Monorepo Structure

```text
AstrumPropel/
├── apps/
│   ├── frontend/          # Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Tiptap
│   └── backend/           # NestJS 10, TypeScript, Mongoose, Cloudinary SDK, Nodemailer, @nestjs/schedule
├── packages/
│   └── shared/            # Shared TypeScript DTOs & brand palette constants
├── documents/             # Engineering, CMS, API, DB, SEO, and operational docs
├── .env.example
├── docker-compose.yml     # Local MongoDB 7 container
└── package.json           # npm workspaces root scripts
```

## Communication & Caching Strategy

- Public server components fetch from NestJS (`NEXT_PUBLIC_API_URL`) with Next.js ISR (`revalidate: 60` / `300`).
- If the backend is temporarily unreachable during static build or local preview, core catalog pages (`services`, `projects`) gracefully fall back to safe default definitions.
- On-demand cache invalidation is exposed via `POST /api/revalidate` protected by `REVALIDATE_SECRET`.
- Global API error handling and DTO validation run through NestJS `ValidationPipe`.
