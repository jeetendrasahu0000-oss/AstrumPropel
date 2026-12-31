import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

interface CmsSection {
  id?: string;
  type?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  enabled?: boolean;
}

interface CmsPageData {
  title: string;
  slug: string;
  description?: string;
  sections?: CmsSection[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    noindex?: boolean;
  };
}

async function fetchCmsPage(slug: string): Promise<CmsPageData | null> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/cms/pages/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await fetchCmsPage(slug);
  if (!page) return { title: 'Page Not Found' };

  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription || page.description || SITE_CONFIG.description,
    alternates: { canonical: page.seo?.canonicalUrl || `/${page.slug}` },
    ...(page.seo?.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await fetchCmsPage(slug);
  if (!page) notFound();

  const sections = (page.sections || []).filter((s) => s.enabled !== false);

  return (
    <article className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
          AstrumPropel
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          {page.title}
        </h1>
        {page.description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5B8B1]">
            {page.description}
          </p>
        )}

        {sections.length > 0 && (
          <div className="mt-12 space-y-8">
            {sections.map((section, idx) => (
              <div
                key={section.id || idx}
                className="glass-panel rounded-3xl p-7 sm:p-10"
              >
                {section.heading && (
                  <h2 className="font-display text-2xl font-semibold text-white">
                    {section.heading}
                  </h2>
                )}
                {section.subheading && (
                  <p className="mt-2 text-sm text-[#00D6A0]">{section.subheading}</p>
                )}
                {section.body && (
                  <p className="mt-4 text-sm leading-relaxed text-[#A5B8B1] whitespace-pre-line">
                    {section.body}
                  </p>
                )}
                {section.ctaLabel && section.ctaHref && (
                  <Link
                    href={section.ctaHref}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]"
                  >
                    <span>{section.ctaLabel}</span>
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
