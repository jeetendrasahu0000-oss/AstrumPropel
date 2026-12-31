# SEO Troubleshooting — AstrumPropel

| Symptom | Root Cause | Resolution |
|---|---|---|
| New blog post missing from `/sitemap.xml` | Post status is `DRAFT` or ISR cache (5m) hasn't revalidated | Set status to `PUBLISHED` in `/admin` and call `POST /api/revalidate` or wait 5 minutes |
| Google Search Console verification fails | Verification token not set in frontend env or not redeployed | Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and rebuild/redeploy frontend |
| GA4 / GTM scripts not appearing | Env vars intentionally omitted | Set real `NEXT_PUBLIC_GA4_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID` |
| `postsMissingMetaTitle > 0` in `/api/enterprise/seo/health` | Published post has blank `seo.metaTitle` | Fill **SEO Meta Title** in `/admin` → **Blog (Tiptap)** |
| `duplicateBlogTitles` reported | Two published posts share the exact same title | Update one title to be unique and specific |
| Broken image on Cloudinary | Wrong `publicId` or missing Cloudinary config | Verify `CLOUDINARY_*` env vars and `res.cloudinary.com` in `next.config.mjs` |
