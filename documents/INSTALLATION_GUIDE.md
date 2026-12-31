# Installation Guide — AstrumPropel

## Prerequisites
- Node.js `v20+` (verified with `v22.17.1`)
- npm `v10+`
- MongoDB 7+ (local installation or Docker Desktop)

## Steps
1. **Install dependencies from the project root:**
   ```bash
   npm install
   ```
2. **Start MongoDB locally:**
   ```bash
   docker compose up -d
   ```
   Or start your local `mongod` service listening on `127.0.0.1:27017`.
3. **Configure environment files:**
   - Copy `.env.example` → `apps/backend/.env`
   - Copy `.env.example` → `apps/frontend/.env.local`
   - Set `DATABASE_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`.
4. **Seed initial collections & Super Admin:**
   ```bash
   npm run db:seed
   ```
5. **Start both dev servers:**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:3000`
   - Blog: `http://localhost:3000/blog`
   - Admin CMS: `http://localhost:3000/admin`
   - Backend API: `http://localhost:4000/api/health`
