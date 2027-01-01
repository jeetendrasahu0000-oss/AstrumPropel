'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { ServiceIcon } from '@/components/ServiceIcon';
import { ServiceItem } from '@/lib/data';

const SERVICE_IMAGE_FALLBACKS: Record<string, string> = {
  'it-solutions': '/images/services/it-solutions.webp',
  robotics: '/images/services/robotics.webp',
  'robotics-automation': '/images/services/robotics.webp',
  'pcb-design': '/images/services/pcb-design.webp',
  'pcb-electronics': '/images/services/pcb-design.webp',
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

function getServiceImage(slug: string, light: boolean, override?: string) {
  if (override) return override;
  const base = SERVICE_IMAGE_FALLBACKS[slug] || '/images/services/it-solutions.webp';
  return light ? base.replace('/images/services/', '/images/services-light/') : base;
}

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-[#020807] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle atmospheric emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[480px] w-[480px] rounded-full bg-[#003F35]/20 blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-[1400px] gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN — Sticky on desktop */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[96px]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A5B8B1]">
              (Capabilities 26&copy;)
            </p>
            <h2 className="font-display mt-3 text-[2.1rem] leading-[1.06] font-semibold tracking-tight text-white sm:mt-5 sm:text-5xl xl:text-[3.4rem]">
              Technology <span className="text-[#A5B8B1]/70">Solutions</span>
              <br />
              Without <span className="text-emerald-glow">Limits.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5B8B1] sm:mt-6 sm:text-base">
              One technology partner. Endless possibilities across IT, AI, robotics, PCB
              electronics, and digital innovation.
            </p>

            <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8 lg:block">
              <Link
                href="/services"
                className="group inline-flex w-full max-w-[230px] items-center justify-between border-b border-white/30 pb-2.5 text-sm font-medium text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0] sm:max-w-[260px]"
              >
                <span>Explore all services</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <span className="shrink-0 text-[10px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase lg:hidden">
                Swipe &rarr;
              </span>
            </div>

            <p className="mt-6 hidden text-[11px] tracking-[0.2em] text-[#A5B8B1]/55 uppercase lg:block">
              Scroll to stack capabilities ↓
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN — Mobile horizontal snap-scroll carousel / Desktop sticky stacking */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:col-span-8 lg:mx-0 lg:block lg:space-y-16 lg:overflow-visible lg:px-0 lg:pb-12">
          {services.map((service, index) => {
            const darkImg = getServiceImage(service.slug, false, service.imageUrl);
            const lightImg = getServiceImage(service.slug, true, service.imageUrl);
            const stickyTop = 84 + Math.min(index, 5) * 12;

            return (
              <div
                key={service.slug}
                style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
                className="group relative w-[84vw] max-w-[360px] shrink-0 snap-center will-change-transform transform-gpu sm:w-[68vw] sm:max-w-[460px] lg:sticky lg:w-auto lg:max-w-none lg:shrink"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="block overflow-hidden rounded-[1.6rem] border border-[#00D6A0]/22 bg-[#041512] shadow-[0_14px_38px_rgba(0,0,0,0.32)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#00D6A0]/55 lg:rounded-[2rem] lg:shadow-[0_-24px_70px_rgba(0,0,0,0.68)]"
                >
                  <div className="relative h-[290px] w-full overflow-hidden sm:h-[360px] lg:h-[460px]">
                    <Image
                      src={darkImg}
                      alt={`${service.title} — AstrumPropel`}
                      fill
                      sizes="(max-width: 1024px) 84vw, 64vw"
                      className="logo-dark object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <Image
                      src={lightImg}
                      alt={`${service.title} — AstrumPropel`}
                      fill
                      sizes="(max-width: 1024px) 84vw, 64vw"
                      className="logo-light object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />

                    {/* Gradient overlay for readable text */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020807]/90 via-[#020807]/25 to-transparent"
                    />

                    {/* Top Right Icon */}
                    <div className="absolute top-4 right-4 lg:top-5 lg:right-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6A0]/35 bg-[#020807]/65 text-[#00D6A0] backdrop-blur-md transition-transform duration-500 group-hover:scale-105 lg:h-11 lg:w-11">
                        <ServiceIcon iconKey={service.iconKey} className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
                      </div>
                    </div>

                    {/* Desktop Center Hover Pill */}
                    <div className="pointer-events-none absolute inset-0 hidden items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:flex">
                      <span className="rounded-full border border-white/25 bg-black/75 px-5 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                        View Service &rarr;
                      </span>
                    </div>

                    {/* Bottom Content Overlay */}
                    <div className="absolute right-0 bottom-0 left-0 flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-end sm:gap-4 sm:p-8">
                      <div className="max-w-lg">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A5B8B1] sm:mt-2 sm:text-sm">
                          {service.shortDescription}
                        </p>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#00D6A0]/45 bg-[#020807]/80 px-4 py-2 text-xs font-semibold text-[#00D6A0] backdrop-blur-md transition group-hover:bg-[#00D6A0] group-hover:text-[#020807] sm:gap-2 sm:px-5 sm:py-2.5">
                        <span>Explore</span>
                        <FiArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
