# Development Guide — AstrumPropel

## Root Scripts (`package.json`)
- `npm run dev` — Run Next.js frontend (`:3000`) and NestJS backend (`:4000`) concurrently
- `npm run dev:frontend` — Frontend only
- `npm run dev:backend` — Backend only
- `npm run build` — Build `packages/shared`, `apps/backend`, and `apps/frontend`
- `npm run build:shared` / `npm run build:backend` / `npm run build:frontend`
- `npm run db:seed` — Run MongoDB seed script (`apps/backend/src/database/seed.ts`)
- `npm run typecheck` — TypeScript check for backend and frontend

## Conventions
- Keep all database models strictly in **Mongoose** under `apps/backend/src/database/schemas/`.
- Keep shared DTOs/colors in `packages/shared/src/index.ts`.
- Keep all animations `prefers-reduced-motion` compliant.
- Update `documents/` whenever APIs, schemas, or env variables change.
