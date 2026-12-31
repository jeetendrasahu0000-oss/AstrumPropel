# Newsletter & Email Automation Guide — AstrumPropel

## Implemented Modules
- **`EmailModule`** (`apps/backend/src/email/email.service.ts`) — Responsive obsidian/emerald branded HTML templates, SMTP/Gmail sending, and MongoDB `email_logs` tracking.
- **`ContactService`** — Saves every inquiry to MongoDB, sends **Thank You Acknowledgement** email to the customer (`Thank You for Contacting AstrumPropel!`), sends **Admin Notification** email with full message & `/admin` link, and forwards to Web3Forms if configured.
- **`NewsletterService`** — Duplicate-safe subscriptions with cryptographic `unsubscribeToken`, automatic **Welcome Email**, one-click `/unsubscribe?token=...` handling, Campaign CRUD, and bulk send strictly to `active: true` subscribers.

## Honest Status Tracking (`email_logs`)
- `PENDING` — Logged before SMTP handoff.
- `SENT` — Accepted by SMTP server (note: SMTP acceptance does not guarantee inbox delivery).
- `FAILED` — Error recorded with `errorMessage`.

## Environment Variables
Reads `SMTP_USER` / `EMAIL_USER` / `GMAIL_USER`, `SMTP_PASSWORD` / `EMAIL_PASS` / `GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM_EMAIL`, `SMTP_FROM_NAME`, and `ADMIN_NOTIFICATION_EMAIL`.
