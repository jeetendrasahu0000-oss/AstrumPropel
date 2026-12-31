# Authentication & Security — AstrumPropel

## Authentication Flow
- Credentials verified with `bcryptjs` (`compare` against `passwordHash` stored in `admin_users`).
- Successful login (`POST /api/auth/login`) returns a signed JWT `accessToken` and `refreshToken` (hashed in MongoDB `refreshTokenHash`).
- All protected NestJS controllers apply `@UseGuards(JwtAuthGuard)`.

## Security Controls
1. **Input Validation:** Global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true`.
2. **Rate Limiting:** `@nestjs/throttler` (120 requests per 60 seconds).
3. **CORS Restriction:** Allowed origins read strictly from `CORS_ORIGINS`.
4. **Honeypot Spam Protection:** Contact form rejects automated bot submissions that populate the hidden `website` field.
5. **Secret Isolation:** `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CLOUDINARY_API_SECRET`, `GMAIL_APP_PASSWORD`, `WEB3FORMS_ACCESS_KEY`, and `APITXT_API_KEY` are strictly backend environment variables.
6. **HTTP Headers:** Configured in `apps/frontend/next.config.mjs` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
7. **Audit Logging:** Settings and CMS page mutations write records to `activity_logs`.
