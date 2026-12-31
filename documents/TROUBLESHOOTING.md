# Troubleshooting — AstrumPropel

## 1. `database: "unavailable"` on `/api/health`
- Ensure MongoDB is running on `127.0.0.1:27017` (`docker compose up -d` or start `mongod`).
- Verify `DATABASE_URL` in `apps/backend/.env`.

## 2. Google Fonts error during `next build`
- `next/font/google` fetches `Inter` and `Space Grotesk` at build time. Ensure outbound internet access when building `apps/frontend`.

## 3. Admin login fails
- Confirm `npm run db:seed` ran with `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` (≥10 characters).
- Verify `NEXT_PUBLIC_API_URL` points to the running NestJS server (`http://localhost:4000/api`).

## 4. Cloudinary upload returns HTTP 400
- Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `apps/backend/.env` and restart NestJS.
