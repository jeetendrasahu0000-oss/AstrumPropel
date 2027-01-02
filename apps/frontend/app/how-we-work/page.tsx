import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { ProcessSection } from '@/sections/ProcessSection';
import { ContactSection } from '@/sections/ContactSection';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'How We Work',
  description:
    'Discover AstrumPropel’s 6-step engineering process: Discover, Strategize, Design, Develop, Deliver, and Support.',
  alternates: { canonical: '/how-we-work' },
};

export default function HowWeWorkPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'How We Work', url: `${SITE_CONFIG.url}/how-we-work` },
  ]);

  return (
    <div className="pt-[76px] sm:pt-[84px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero Banner with Professional Visual */}
      <section className="relative overflow-hidden bg-[#020807] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="emerald-radial pointer-events-none absolute top-0 left-1/2 h-[480px] w-[860px] -translate-x-1/2 opacity-60"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Engineering Workflow
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight font-semibold text-white sm:text-5xl">
              How We Turn Ambitious Ideas Into{' '}
              <span className="text-emerald-glow">Reality.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A5B8B1]">
              From discovery workshops and circuit schematics to production software and ongoing
              technical support, AstrumPropel follows a disciplined, transparent 6-stage process.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
              >
                <span>Start Your Project</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/35 bg-[#041512]/70 px-6 py-3 text-sm font-semibold text-white hover:border-[#00D6A0]"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] bg-[#041512]">
                <Image
                  src="/images/how-we-work.jpg"
                  alt="AstrumPropel engineering workflow and futuristic blueprint collaboration"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="logo-dark object-cover object-center"
                />
                <Image
                  src="/images/how-we-work-light.jpg"
                  alt="AstrumPropel engineering workflow and futuristic blueprint collaboration"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="logo-light object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#020807]/65 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <ContactSection />
    </div>
  );
}
