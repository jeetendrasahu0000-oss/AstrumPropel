import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'SEO Services – Improve Your Google Rankings with Astrum Propel',
  description: 'Complete SEO services by Astrum Propel: website, local, technical, on-page and off-page SEO, keyword and competitor research, ecommerce SEO, content, audits and Google Business Profile optimization in Bengaluru, Electronic City, Karnataka and across India.',
  alternates: { canonical: 'https://astrumpropel.com/services/seo-services' },
  openGraph: { title: 'SEO Services – Improve Your Google Rankings with Astrum Propel', description: 'Website, local, technical, ecommerce and content SEO services in Bengaluru, Electronic City, Karnataka and India.', url: 'https://astrumpropel.com/services/seo-services', type: 'website' },
};

const services = [
  ['Complete Website SEO', 'End-to-end search optimization for service, corporate and lead-generation websites, from structure and metadata to internal linking and conversion paths.'],
  ['Local SEO', 'Location pages, local intent keywords and consistent business information for customers searching in Bengaluru, Electronic City, Karnataka and other service areas.'],
  ['Technical SEO', 'Crawlability, indexation, sitemaps, canonicals, structured data, Core Web Vitals, mobile usability and site architecture fixes.'],
  ['On-Page SEO', 'Titles, headings, content relevance, image alt text, internal links and search-intent alignment for priority landing pages.'],
  ['Off-Page SEO', 'Relevant, quality-focused authority building and digital PR outreach. We do not use spam, fake reviews or guaranteed-ranking claims.'],
  ['Keyword and Competitor Research', 'Keyword mapping by intent and funnel stage, with competitor gap analysis to prioritize realistic opportunities.'],
  ['Ecommerce SEO', 'Category, product and faceted-navigation optimization, product schema and content that helps shoppers find the right items.'],
  ['SEO Content', 'Service pages, guides and blog content planned around real customer questions and approved before publishing.'],
  ['SEO Audit', 'A prioritized audit of technical, on-page, content, local and authority issues with clear next steps.'],
  ['Google Business Profile Optimization', 'Categories, services, photos, posts, Q&A and review-response guidance for stronger local visibility.'],
];

const faqs = [
  ['Do you guarantee Google rankings?', 'No. No ethical SEO provider can guarantee a specific Google ranking. We focus on technical quality, relevant content, local signals and measurable visibility improvements.'],
  ['Which locations do you serve?', 'Astrum Propel serves Bengaluru including Electronic City, Karnataka and clients across India, with delivery teams in Bengaluru, Noida and Bhopal.'],
  ['What does an SEO audit include?', 'Technical health, indexation, page speed, on-page content, internal linking, local presence, structured data and competitor gaps, prioritized by impact.'],
  ['Can you help an ecommerce store?', 'Yes. We optimize category and product pages, product structured data, internal linking and content for ecommerce search intent.'],
];

export default function SeoServicesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: 'SEO Services', serviceType: 'Search Engine Optimization', provider: { '@type': 'Organization', name: 'Astrum Propel', url: 'https://astrumpropel.com' }, areaServed: ['Bengaluru', 'Electronic City', 'Karnataka', 'India'], url: 'https://astrumpropel.com/services/seo-services' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://astrumpropel.com/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://astrumpropel.com/services' }, { '@type': 'ListItem', position: 3, name: 'SEO Services', item: 'https://astrumpropel.com/services/seo-services' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return (
    <main className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p className="text-sm font-semibold uppercase tracking-widest text-[#00D6A0]">SEO Services</p>
      <h1 className="mt-3 text-4xl font-bold leading-[1.15] sm:text-5xl">SEO Services – Improve Your Google Rankings with Astrum Propel</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8">Astrum Propel provides complete website SEO for businesses in Bengaluru, Electronic City, Karnataka and across India. We combine technical SEO, local SEO, content and authority building to improve qualified visibility — without fake data, spam tactics or guaranteed-ranking claims.</p>
      <div className="mt-8 flex flex-wrap gap-4"><Link href="/contact" className="rounded-full bg-[#00D6A0] px-6 py-3 font-semibold text-black">Request an SEO Audit</Link><Link href="/services/digital-marketing" className="rounded-full border px-6 py-3 font-semibold">Digital Marketing Services</Link></div>
      <section className="mt-16"><h2 className="text-3xl font-bold leading-[1.15]">What Our SEO Services Include</h2><div className="mt-8 grid gap-5 sm:grid-cols-2">{services.map(([title, text]) => (<article key={title} className="glass-panel rounded-3xl p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7">{text}</p></article>))}</div></section>
      <section className="mt-16"><h2 className="text-3xl font-bold leading-[1.15]">SEO for Bengaluru, Electronic City, Karnataka and India</h2><p className="mt-4 max-w-3xl leading-8">Whether customers search near Electronic City, across Bengaluru or anywhere in India, we align service pages, Google Business Profile information and local content with real service areas. Related services include <Link href="/services/web-development" className="underline">web development</Link>, <Link href="/services/software-development" className="underline">software development</Link> and <Link href="/services/app-development" className="underline">app development</Link>.</p></section>
      <section className="mt-16"><h2 className="text-3xl font-bold leading-[1.15]">Frequently Asked Questions</h2><div className="mt-6 space-y-5">{faqs.map(([q, a]) => (<div key={q}><h3 className="text-lg font-semibold">{q}</h3><p className="mt-2 leading-7">{a}</p></div>))}</div></section>
    </main>
  );
}
