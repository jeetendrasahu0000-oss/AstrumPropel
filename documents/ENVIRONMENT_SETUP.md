# Environment Setup — AstrumPropel

Copy `.env.example` to `apps/backend/.env` and `apps/frontend/.env.local`. Never commit `.env` files.

| Variable | Scope | Required | Purpose |
|---|---|---|---|
| `DATABASE_URL` | Backend | Yes | MongoDB connection string (`mongodb://127.0.0.1:27017/astrumpropel`) |
| `PORT` | Backend | No | NestJS port (default `4000`) |
| `CORS_ORIGINS` | Backend | Yes | Comma-separated allowed origins |
| `JWT_SECRET` | Backend | Yes | Access token signing secret (≥32 chars) |
| `JWT_REFRESH_SECRET` | Backend | Yes | Refresh token signing secret (≥32 chars) |
| `ADMIN_SEED_EMAIL` | Seed | Optional | Initial `SUPER_ADMIN` email for `npm run db:seed` |
| `ADMIN_SEED_PASSWORD` | Seed | Optional | Initial `SUPER_ADMIN` password (≥10 chars) |
| `CLOUDINARY_CLOUD_NAME` | Backend | For Media | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Backend | For Media | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Backend | For Media | Cloudinary API secret (server-only) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Frontend | Optional | Public Cloudinary cloud name |
| `REVALIDATE_SECRET` | Frontend | Recommended | Protects `POST /api/revalidate` |
| `WEB3FORMS_ACCESS_KEY` | Backend | Optional | Server-side Web3Forms contact forwarding |
| `GMAIL_USER` | Backend | Optional | Gmail sender address for inquiry notifications |
| `GMAIL_APP_PASSWORD` | Backend | Optional | Google App Password (never account password) |
| `CONTACT_NOTIFICATION_TO` | Backend | Optional | Recipient email for new inquiries |
| `APITXT_ENABLED` | Backend | Optional | `"true"` to enable APITxT adapter |
| `APITXT_API_KEY` | Backend | Optional | APITxT API key from `https://apitxt.com` |
| `NEXT_PUBLIC_SITE_URL` | Frontend | Yes | Canonical URL (`https://astrumpropel.com`) |
| `NEXT_PUBLIC_API_URL` | Frontend | Yes | Backend API base (`http://localhost:4000/api`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Frontend | Optional | Google Search Console token |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Frontend | Optional | Bing Webmaster Tools token |
