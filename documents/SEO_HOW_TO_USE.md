# AstrumPropel — SEO How To Use Manual

This beginner-friendly guide explains how to manage, monitor, and improve Search Engine Optimization (SEO) for **AstrumPropel** (`https://astrumpropel.com`) using the implemented **Admin Dashboard** (`/admin`) without editing source code.

---

## 1. SEO Basics

- **What is SEO?** Search Engine Optimization helps people discover your website naturally on Google and other search engines without paying for ads.
- **How Google discovers AstrumPropel:** Google finds pages through links and your XML sitemap (`https://astrumpropel.com/sitemap.xml`).
- **Crawling, Indexing, and Ranking:**
  1. **Crawling:** Googlebot visits URLs allowed by `/robots.txt`.
  2. **Indexing:** Google reads your content, headings, and metadata and stores eligible pages.
  3. **Ranking:** Google shows the most helpful, fast, relevant pages when users search.
- **Core SEO Types:**
  - **On-Page SEO:** Clear titles, headings (`H1`, `H2`, `H3`), helpful content, and internal links.
  - **Technical SEO:** HTTPS, canonical URLs, `robots.txt`, `sitemap.xml`, fast page loads, and structured data (JSON-LD).
  - **Off-Page SEO:** Legitimate mentions and links from reputable sites (never buy fake backlinks).
  - **Local SEO:** Accurate real-world business address, phone, and hours configured only when verified.
  - **Image SEO:** Descriptive filenames, clear `alt` text, WebP/AVIF via Cloudinary, and lazy loading.
  - **Content SEO:** Original, genuinely helpful blog articles answering real customer questions.

---

## 2. Admin Dashboard SEO Guide (`/admin`)

1. Sign in at `https://astrumpropel.com/admin` (locally: `http://localhost:3000/admin`).
2. **Global Verification & Site Settings:** Open **Theme & SEO** in the sidebar:
   - Enter your **Google Search Console Verification Code**.
   - Enter your **Bing Verification Code**.
   - Confirm **Company Name**, **Tagline**, **Official Email**, and **Phone**.
   - Click **Save Global Settings**.
3. **Blog Article SEO:** Open **Blog (Tiptap)** in the sidebar:
   - Fill **Blog Title** (clear, descriptive).
   - Enter **URL Slug** (lowercase, words separated by hyphens — leave blank to auto-generate).
   - Enter **Short excerpt / summary** (used for cards and search description fallback).
   - Fill **SEO Meta Title** and **Focus Keyword**.
   - Choose **Draft**, **Publish Now**, or **Schedule Publication**.
   - Click **Save Blog Post**.
4. **Dynamic CMS Pages:** Open **CMS Pages** to create `DRAFT` or `PUBLISHED` pages with clean slugs.

> Note: Fields like robots disallow rules (`['/admin/', '/api/', '/dashboard/', '/private/']`), `www` → apex redirect, and JSON-LD schemas are already automated inside Next.js so you cannot accidentally break them.

---

## 3. Page-Wise SEO Examples for AstrumPropel

| Page | URL | Example Title | Practical Focus |
|---|---|---|---|
| Homepage | `/` | `AstrumPropel — Engineering Tomorrow. Empowering Innovation.` | Brand overview across IT, AI, robotics, electronics |
| About | `/about` | `About Us \| AstrumPropel` | Mission, vision, values, engineering philosophy |
| Services | `/services` | `Services \| AstrumPropel` | Overview of all 9 capabilities |
| AI Service | `/services/artificial-intelligence` | `Artificial Intelligence \| AstrumPropel` | AI automation, computer vision, chatbots |
| Robotics | `/services/robotics` | `Robotics & Automation \| AstrumPropel` | Industrial robotics, IoT, embedded systems |
| PCB Design | `/services/pcb-design` | `PCB & Electronics \| AstrumPropel` | Multi-layer PCB design, prototyping, Gerbers |
| Web Dev | `/services/web-development` | `Web Development \| AstrumPropel` | Next.js, NestJS, SaaS, e-commerce |
| Projects | `/projects` | `Projects \| AstrumPropel` | Filterable case studies & demos |
| Blog | `/blog` | `Blog — Insights That Propel Innovation \| AstrumPropel` | Editorial hub, categories, RSS feed |
| Careers | `/careers` | `Careers \| AstrumPropel` | Open roles listed from MongoDB |
| Knowledge Base | `/knowledge-base` | `Knowledge Base \| AstrumPropel` | Searchable client FAQs and guides |
| Contact | `/contact` | `Contact \| AstrumPropel` | Project inquiry form |

---

## 4. Keyword Research (Simple Method)

- **Search Intent:** Match what the reader wants (*Informational* like "what is PCB design", *Commercial* like "custom AI development partner", or *Transactional* like "hire Next.js developer").
- **Primary Keyword:** One main topic per page (avoid targeting the exact same primary keyword on two separate pages — that causes *keyword cannibalization*).
- **Secondary & Long-Tail Keywords:** Specific phrases naturally included inside subheadings (`H2`/`H3`) and paragraphs.
- **Example Topics (no fabricated search volumes):**
  - IT: *"business IT infrastructure support"*, *"cloud migration consulting"*
  - AI: *"custom computer vision inspection"*, *"AI workflow automation for SMEs"*
  - Robotics: *"embedded robotic prototyping"*, *"industrial IoT telemetry"*
  - PCB: *"4-layer PCB design checklist"*, *"DFM Gerber review"*
  - Web: *"Next.js full-stack web development"*
  - Marketing: *"technical SEO for B2B websites"*

Use Google Search Console, Google Keyword Planner, or Google Trends to check real demand for your target region before choosing keywords.

---

## 5. Blog SEO Publishing Guide

1. Write a clear, honest headline (around 50–65 characters).
2. Keep the slug short and readable (e.g., `/blog/pcb-design-complete-guide`).
3. Use `H2` for major sections and `H3` for sub-points inside the Tiptap editor.
4. Link naturally to relevant service pages (e.g., `/services/pcb-design`).
5. Cite authoritative external sources when referencing standards or specs.
6. Set descriptive `alt` text for every image uploaded via Cloudinary.
7. Publish only reviewed articles; keep unfinished drafts set to `DRAFT`.
8. AstrumPropel automatically emits `BlogPosting` and `BreadcrumbList` JSON-LD, updates `/sitemap.xml`, and adds published posts to `/feed.xml` and `/atom.xml`.

---

## 6. Technical SEO Verification

| Check | URL / Location | Expected Result |
|---|---|---|
| Robots file | `https://astrumpropel.com/robots.txt` | Allows public site, disallows `/admin/`, `/api/`, `/dashboard/`, `/private/` |
| XML Sitemap | `https://astrumpropel.com/sitemap.xml` | Lists only canonical, published URLs |
| RSS / Atom | `/feed.xml`, `/atom.xml` | Lists recently published blog articles |
| PWA Manifest | `/manifest.webmanifest` | Valid JSON with icons and `#020807` / `#003F35` colors |
| Custom 404 | Any nonexistent URL | Returns branded 404 page |
| Canonical Redirect | `https://www.astrumpropel.com` | Permanent redirect to `https://astrumpropel.com` |
| Security Headers | HTTP response headers | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` |

---

## 7. Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property** and enter `https://astrumpropel.com`.
3. Choose **HTML tag** verification and copy the `content` code.
4. Paste it into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (or Admin → **Theme & SEO**).
5. Deploy your site and click **Verify**.
6. Under **Sitemaps**, submit `sitemap.xml` (full URL: `https://astrumpropel.com/sitemap.xml`).
7. Use **URL Inspection** after publishing important pages to check crawlability and request indexing.

---

## 8. Google Analytics (GA4) Setup

1. Create a GA4 property at [Google Analytics](https://analytics.google.com).
2. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. Store it in `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in your production frontend environment.
4. Monitor **Acquisition → Traffic acquisition** to track organic search traffic, top landing pages, and inquiry conversions.

---

## 9. Image SEO with Cloudinary

- Use descriptive filenames before uploading (e.g., `stm32-sensor-pcb-prototype.jpg` instead of `IMG_001.jpg`).
- Upload into the matching `astrumpropel/*` folder in **Admin → Cloudinary Media**.
- Always write concise, meaningful `alt` text describing the image.
- Keep hero visuals lightweight and let Next.js `Image` / Cloudinary deliver optimized WebP/AVIF formats.

---

## 10. SEO Maintenance Checklists

### Before Publishing Any Page or Blog Post
- [ ] Unique title & clear excerpt/description
- [ ] Short, lowercase, hyphenated URL slug
- [ ] One clear `H1`, logical `H2`/`H3` structure
- [ ] Internal link to at least one related service or article
- [ ] Descriptive `alt` text on images
- [ ] Proofread for accuracy and original value
- [ ] Status set to `PUBLISHED` (or valid `SCHEDULED` date)

### Weekly
- [ ] Check Google Search Console for indexing errors
- [ ] Review newly submitted contact inquiries and blog comments

### Monthly
- [ ] Refresh outdated articles with updated technical notes
- [ ] Check broken links and Core Web Vitals (PageSpeed Insights)
- [ ] Confirm `/sitemap.xml` reflects all new published content

---

## 11. SEO Troubleshooting Table

| Issue | Likely Cause | Fix |
|---|---|---|
| Page not indexed | Still `DRAFT`, blocked in robots, or very new | Set status to `PUBLISHED` and inspect URL in Search Console |
| Sitemap missing new post | Post is `DRAFT` or API cache hasn't refreshed | Publish post and wait for ISR (`5m`) or call `POST /api/revalidate` |
| Duplicate URLs | Accessing via both `www` and non-`www` | Confirm `www` redirects permanently to `https://astrumpropel.com` |
| Slow page load | Uncompressed large image | Upload optimized image via Cloudinary and verify WebP/AVIF |
| Missing metadata | Blank `excerpt` or `SEO Meta Title` | Complete title & excerpt in **Admin → Blog (Tiptap)** |

---

## 12. SEO Best Practices

- Never stuff keywords unnaturally into headings or paragraphs.
- Never publish duplicate copied articles.
- Never buy fake backlinks or publish fabricated reviews/ratings.
- Never guarantee #1 rankings in Google — focus consistently on clarity, speed, originality, and usefulness.

---

## 13. Official References

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Structured Data Gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google Search Console Help](https://support.google.com/webmasters)
