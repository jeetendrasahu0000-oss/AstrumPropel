# Admin Analytics Implementation Report — AstrumPropel

## Implemented Stack
- **Charts:** `recharts` (`BarChart`, `PieChart` / Donut, `ResponsiveContainer`, interactive `Tooltip`, `Legend`) inside `apps/frontend/components/admin/AnalyticsPanel.tsx`.
- **Backend Aggregation API:** `apps/backend/src/analytics/` using real MongoDB aggregation pipelines (`$match`, `$group`, `$sort`, `$sum`):
  - `GET /api/admin/analytics/overview?days=30`
  - `GET /api/admin/analytics/breakdown?days=30`
- Both endpoints are protected by `JwtAuthGuard`.

## Real Data Sources (Zero Fabricated Metrics)
- `services`, `projects`, `blog_posts`, `contact_inquiries`, `newsletter_subscribers`, `media`, and `email_logs` collections in MongoDB.
- Date filters supported: `Last 7 Days`, `Last 30 Days`, `Last 90 Days`, `This Year`.
- **CSV Export** downloads real current summary rows directly from MongoDB.
- Honest warning banner shown when external **Google Analytics 4** (`NEXT_PUBLIC_GA4_MEASUREMENT_ID`) is not configured — never displays fake visitor graphs.
- Honest email labeling: `SENT` indicates SMTP acceptance, not guaranteed inbox delivery.
