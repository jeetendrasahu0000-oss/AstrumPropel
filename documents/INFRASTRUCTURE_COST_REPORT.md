# Infrastructure Cost & Usage Report — AstrumPropel

> **Target Monthly Cost:** \$0 / ₹0  
> **Status:** Local development active; cloud services prepared only (no paid resources created, no production deployment executed).

| Service | Plan | Expected Monthly Cost | Usage Limit / Notes |
|---|---|---|---|
| **Local Frontend / Backend / MongoDB** | Localhost | \$0 | Runs on local computer (`:3000`, `:4000`, `:27017`) |
| **AWS Amplify** | Free Tier / Basic | \$0 (within allowance) | Check official allowance at https://aws.amazon.com/amplify/pricing/ |
| **MongoDB Atlas** | M0 Free Cluster | \$0 | Check official allowance at https://www.mongodb.com/products/platform/atlas-database |
| **Cloudinary** | Free | \$0 | Check official credit/storage/bandwidth allowance at https://cloudinary.com/pricing |
| **Cloudflare** | Free | \$0 | Free DNS, CDN, SSL/TLS, basic security at https://www.cloudflare.com/plans/ |
| **Web3Forms** | Free | \$0 | Check monthly submission allowance at https://web3forms.com/ |
| **Gmail SMTP** | Standard Gmail + App Password | \$0 | Subject to Google daily sending limits (not unlimited) |
| **Google SEO Tools (GSC / GA4 / PSI)** | Free | \$0 | Standard Google usage policies apply |
| **GitHub** | Free | \$0 | Standard Free repository/collaboration limits |

## Potential Separate Charges (Not Activated)
- **Domain Registration / Renewal:** `astrumpropel.com` registrar fees are billed separately by your domain registrar.
- **NestJS Always-On Backend Hosting:** AWS Amplify is prepared for the **Next.js frontend** only. When deploying NestJS (`apps/backend`) publicly, evaluate a separate free-tier host carefully and confirm it does not require paid billing before enabling.
- **Overages:** Exceeding free-tier limits on AWS Amplify, Cloudinary, or Web3Forms can restrict usage or incur charges if a payment method/pay-as-you-go plan is attached.

*Free-tier pricing and allowances are controlled by each vendor and are not guaranteed to remain permanent.*
