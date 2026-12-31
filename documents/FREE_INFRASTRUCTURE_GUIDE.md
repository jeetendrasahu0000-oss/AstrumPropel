# Free Infrastructure & Services Guide — AstrumPropel

This guide prepares **AstrumPropel** (`https://astrumpropel.com`) to run with a **target monthly cost of \$0 / ₹0** using free-tier services while preserving full local development on `localhost`.

> **Important Billing Rule:** Free-tier limits and pricing can change at any time. Always confirm official pricing pages before enabling any service, and never activate paid plans or pay-as-you-go add-ons without explicit approval.

---

## 1. Local Development Baseline (Always \$0)
- **Frontend:** `http://localhost:3000` (Next.js 15)
- **Admin CMS:** `http://localhost:3000/admin`
- **Backend API:** `http://localhost:4000/api` (NestJS 10)
- **MongoDB:** `mongodb://127.0.0.1:27017/astrumpropel` (Local MongoDB 8.0)

---

## 2. Prepared Free-Tier Cloud Services

### A. AWS Amplify (Frontend Hosting — Prepared via `amplify.yml`)
- **Official Pricing:** https://aws.amazon.com/amplify/pricing/
- **Setup Notes:** Connect the GitHub repository only when ready. `amplify.yml` is pre-configured with `appRoot: apps/frontend`. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_URL` in Amplify Environment Variables.
- **Billing Precaution:** Monitor build minutes, bandwidth, and SSR compute usage in AWS Billing Console and set a \$1 AWS Budget alert. Do **not** attach paid add-ons or paid backend resources.
- **Disconnect:** Disconnect repository/delete app inside AWS Amplify Console.

### B. MongoDB Atlas — M0 Free Cluster
- **Official Website:** https://www.mongodb.com/products/platform/atlas-database
- **Setup Notes:** Select **M0 Free** tier only. Keep local MongoDB (`127.0.0.1:27017/astrumpropel`) as primary dev DB. Update `DATABASE_URL` in `apps/backend/.env` only when testing Atlas.
- **Billing Precaution:** Never enable automated paid backups or cluster auto-scaling.
- **Disconnect:** Revert `DATABASE_URL` to `mongodb://127.0.0.1:27017/astrumpropel`.

### C. Cloudinary — Free Plan
- **Official Pricing:** https://cloudinary.com/pricing
- **Configured Env Vars (backend-only secret):** `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- **Public Env Var:** `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- **Usage Precaution:** Optimize images using automatic format (`f_auto`) and quality (`q_auto`); avoid storing unnecessary raw large videos.
- **Disconnect:** Remove `CLOUDINARY_*` values from `.env`; `CloudinaryService` gracefully disables uploads.

### D. Cloudflare — Free Plan (DNS / CDN / SSL)
- **Official Plans:** https://www.cloudflare.com/plans/
- **Setup Notes:** Free DNS, Universal SSL/TLS, basic caching, and DDoS protection. Do **not** change live DNS records without explicit approval. Never enable paid Workers or R2 storage.
- **Disconnect:** Point domain nameservers back to registrar DNS.

### E. Web3Forms — Free Plan
- **Official Website:** https://web3forms.com/
- **Configured Env Var:** `WEB3FORMS_ACCESS_KEY` (stored strictly in `apps/backend/.env`)
- **Behavior:** Server-side forwarding inside `ContactService`. If the API fails or key is removed, inquiries remain safely stored in MongoDB.

### F. Gmail SMTP (App Password)
- **Configured Env Vars:** `EMAIL_USER`, `EMAIL_PASS` (Google App Password, never account password), `CONTACT_NOTIFICATION_TO`.
- **Limitation:** Gmail imposes daily sending limits and is not an unlimited transactional email relay.

### G. Free Google & Bing SEO Tools
- Google Search Console, Google Analytics 4, Google Tag Manager, Bing Webmaster Tools, PageSpeed Insights, Rich Results Test.
- Conditional GA4/GTM scripts load in `apps/frontend/app/layout.tsx` only when real measurement IDs are provided.

---

## 3. Free Development Tools
- GitHub Free (version control)
- Visual Studio Code
- Postman (API testing)
- MongoDB Compass / Local MongoDB 8.0
- Docker Desktop (optional local DB container via `docker-compose.yml`)

---

## 4. Security Precautions
- Never commit `.env` or `.env.local` (both are gitignored).
- Never expose `CLOUDINARY_API_SECRET`, `JWT_SECRET`, `EMAIL_PASS`, `WEB3FORMS_ACCESS_KEY`, or `APITXT_AUTH_KEY` in frontend code.
- Check live integration health inside authenticated endpoint `GET /api/enterprise/integrations/health`.
