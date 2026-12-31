# Business Requirements — AstrumPropel

## Business Objectives

1. Establish an authoritative, international digital presence for **AstrumPropel** (`https://astrumpropel.com`).
2. Generate qualified inquiries across IT, electronics, PCB design, AI, robotics, software, 3D printing, and digital marketing.
3. Empower non-technical administrators to manage website copy, theme colors, blog articles, media, SEO metadata, and inquiries without deploying code.
4. Maintain factual integrity: never display fabricated testimonials, fake client logos, unverified ratings, or invented business statistics.

## Core Commercial Workflows

- **Lead Capture:** Public Contact Form → NestJS `/api/contact` → MongoDB (`contact_inquiries`) → optional Web3Forms sync + optional Gmail SMTP notification.
- **Content Marketing & SEO:** Editorial articles created in Tiptap → saved in MongoDB (`blog_posts`) → published immediately or scheduled → indexed automatically in `/sitemap.xml`, `/feed.xml`, and `/atom.xml`.
- **Media Asset Governance:** Images and videos uploaded via backend-signed Cloudinary uploads → organized under `astrumpropel/*` folders → tracked in MongoDB (`media`).
- **Modular Communications:** `ApiTxtModule` ready to integrate WhatsApp/SMS/OTP/KYC workflows once the owner approves exact endpoints and API credentials.
