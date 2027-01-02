'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import CircularGallery from '@/components/CircularGallery';
import { ServiceItem } from '@/lib/data';

const SERVICE_IMAGE_FALLBACKS: Record<string, string> = {
  'it-solutions': '/images/services/it-solutions.webp',
  robotics: '/images/services/robotics.webp',
  'robotics-automation': '/images/services/robotics-automation.webp',
  'pcb-design': '/images/services/pcb-design.webp',
  'pcb-electronics': '/images/services/pcb-electronics.webp',
  'artificial-intelligence': '/images/services/artificial-intelligence.webp',
  'digital-marketing': '/images/services/digital-marketing.webp',
  '3d-printing': '/images/services/3d-printing.jpg',
  'app-development': '/images/services/app-development.webp',
  'web-development': '/images/services/web-development.webp',
  'software-development': '/images/services/web-development.webp',
  'business-support': '/images/services/business-support.webp',
  'digital-business-solutions': '/images/services/business-support.webp',
  'seo-services': '/images/services/seo-services.webp',
};

function getServiceImage(slug: string, override?: string) {
  if (override) return override;
  return SERVICE_IMAGE_FALLBACKS[slug] || '/images/services/it-solutions.webp';
}

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  const count = services.length;
  const [active, setActive] = useState(0);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () => {
      setIsLight(document.documentElement.getAttribute('data-theme') !== 'dark');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const galleryItems = useMemo(
    () =>
      services.map((service) => ({
        image: getServiceImage(service.slug, (service as ServiceItem & { imageUrl?: string }).imageUrl),
        text: service.title,
        description: service.shortDescription,
        alt: service.title,
      })),
    [services],
  );

  if (count === 0) return null;

  const activeService = services[active % count] || services[0];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#020807] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle emerald ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#007F6B]/14 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Header Row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
              Our Capabilities
            </p>
            <h2 className="font-display mt-2 text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl">
              Technology Solutions <span className="text-emerald-glow">Without Limits.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A5B8B1]">
              One engineering partner across IT, AI, robotics, PCB electronics, 3D printing, and
              digital growth.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#00D6A0]/35 px-4 py-2 text-xs font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#020807]"
            >
              <span>All Services</span>
              <FiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-bleed WebGL2 Circular Gallery */}
      <div className="relative mt-6 h-[380px] w-full sm:mt-8 sm:h-[460px] lg:h-[520px]">
        <CircularGallery
          items={galleryItems}
          bend={2.4}
          textColor={isLight ? '#04241E' : '#F5F5F5'}
          borderRadius={0.06}
          itemSize={0.92}
          itemAspect={0.82}
          gap={0.24}
          wave={0.9}
          fadeEdges={0.12}
          shadow={0.22}
          scrollSpeed={2}
          scrollEase={0.05}
          snap
          autoScroll={0.35}
          openOnClick
          intro
          onActiveChange={(index) => setActive(index)}
        />
      </div>

      {/* Active Service Details & Direct Link */}
      <div className="relative mx-auto mt-2 max-w-7xl px-5 sm:px-8">
        <div className="glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              {String((active % count) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} — Active Capability
            </p>
            <h3 className="font-display mt-1 text-lg font-semibold text-white sm:text-xl">
              {activeService.title}
            </h3>
            <p className="mt-1 line-clamp-2 max-w-2xl text-xs leading-relaxed text-[#A5B8B1] sm:text-sm">
              {activeService.shortDescription}
            </p>
          </div>
          <Link
            href={`/services/${activeService.slug}`}
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] shadow-[0_0_24px_rgba(0,214,160,0.22)] transition hover:bg-[#19e6b3] sm:text-sm"
          >
            <span>Explore {activeService.title}</span>
            <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Crawlable SEO links for all services */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {services.map((service, idx) => {
            const isActive = idx === active % count;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
                  isActive
                    ? 'border-[#00D6A0] bg-[#00D6A0]/15 text-[#00D6A0]'
                    : 'border-[#00D6A0]/15 text-[#A5B8B1] hover:border-[#00D6A0]/45 hover:text-white'
                }`}
              >
                {service.title}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
