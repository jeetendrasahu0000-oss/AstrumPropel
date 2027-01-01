import type { Metadata } from 'next';
import Link from 'next/link';
import { FiCheck } from 'react-icons/fi';
import { QuoteWizard } from '@/components/QuoteWizard';
import { SITE_CONFIG, buildBreadcrumbJsonLd, buildServiceJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Request a Project Quotation',
  description:
    'Get a custom quotation from AstrumPropel for Robotics, PCB Design, IoT, AI Solutions, Web & App Development, Digital Marketing, 3D Printing, or Engineering College Projects.',
  alternates: { canonical: '/quote' },
};

const INCLUDED = [
  'Clear scope breakdown & milestone plan',
  'Transparent hardware & software cost estimate',
  'Realistic delivery timeline with support options',
  'Direct consultation via email, call, or WhatsApp',
];

export default function QuotePage() {
  const serviceJsonLd = buildServiceJsonLd(
    'Custom Technology & Robotics Quotation',
    'Request tailored project estimates for IT, Robotics, PCB, AI, Web/App Development, and Engineering College Projects.',
    'quote',
  );
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Request Quote', url: `${SITE_CONFIG.url}/quote` },
  ]);

  return (
    <section className="min-h-screen bg-[#020807] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
            Free Estimate
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Get a Custom <span className="text-emerald-glow">Quotation.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
            Tell us about your hardware, robotics, software, or college project in 3 quick steps.
            Our team responds with a structured, no-obligation estimate.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-[#A5B8B1]">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00D6A0]/15 text-[#00D6A0]">
                  <FiCheck className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3 text-xs">
            <Link
              href="/store"
              className="rounded-full border border-[#00D6A0]/30 px-4 py-2 font-medium text-[#00D6A0] hover:bg-[#00D6A0] hover:text-[#020807]"
            >
              Browse Robotics Store &rarr;
            </Link>
            <Link
              href="/college-projects"
              className="rounded-full border border-white/15 px-4 py-2 font-medium text-[#A5B8B1] hover:text-white"
            >
              College Projects &rarr;
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuoteWizard />
        </div>
      </div>
    </section>
  );
}
