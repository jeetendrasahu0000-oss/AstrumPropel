'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { ServiceIcon } from '@/components/ServiceIcon';
import { ServiceItem } from '@/lib/data';

const SERVICE_IMAGE_FALLBACKS: Record<string, string> = {
  'it-solutions': '/images/services/it-solutions.webp',
  robotics: '/images/services/robotics.webp',
  'pcb-design': '/images/services/pcb-design.webp',
  'artificial-intelligence': '/images/services/artificial-intelligence.webp',
  'digital-marketing': '/images/services/digital-marketing.webp',
  '3d-printing': '/images/services/3d-printing.jpg',
  'app-development': '/images/services/app-development.webp',
  'web-development': '/images/services/web-development.webp',
  'business-support': '/images/services/business-support.webp', 'robotics-automation': '/images/services/robotics.webp', 'pcb-electronics': '/images/services/pcb-design.webp', 'software-development': '/images/services/web-development.webp', 'digital-business-solutions': '/images/services/business-support.webp', 'seo-services': '/images/services/seo-services.webp',
};

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  return (
    <section id="services" className="relative bg-[#020807] py-14 sm:py-20 lg:py-24">
      {/* Subtle atmospheric emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[520px] w-[520px] rounded-full bg-[#003F35]/22 blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN — FREEZES (Sticky) while right cards stack over each other */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[120px]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A5B8B1]">
              (Capabilities 26&copy;)
            </p>
            <h2 className="font-display mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-5xl xl:text-[3.4rem]">
              Technology{' '}
              <span className="text-[#A5B8B1]/70">Solutions</span>
              <br />
              Without{' '}
              <span className="text-emerald-glow">Limits.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
              One technology partner. Endless possibilities across IT, AI, robotics, PCB
              electronics, and digital innovation.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex w-full max-w-[260px] items-center justify-between border-b border-white/30 pb-3 text-sm font-medium text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
            >
              <span>Explore all services</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <p className="mt-6 hidden text-[11px] tracking-[0.2em] text-[#A5B8B1]/55 uppercase lg:block">
              Scroll to stack capabilities ↓
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN — Sticky Stacking Cards (silky smooth glide) */}
        <p className="-mb-8 text-right text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-300/70 lg:hidden">Swipe →<span className="mt-2 flex justify-end gap-1.5" aria-hidden="true"><span className="h-1.5 w-6 rounded-full bg-emerald-400" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400/40" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400/40" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400/40" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400/40" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400/40" /></span></p><div className="-mx-5 flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:block lg:space-y-20 lg:overflow-visible lg:px-0 lg:pb-16 lg:col-span-8">
          {services.map((service, index) => {
            const imgSrc =
              service.imageUrl ||
              SERVICE_IMAGE_FALLBACKS[service.slug] ||
              '/images/services/it-solutions.webp';

            // Staggered sticky top offset for effortless layered stacking
            const stickyTop = 94 + Math.min(index, 5) * 12;

            return (
              <div
                key={service.slug}
                style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
                className="group relative w-[85%] shrink-0 snap-center will-change-transform transform-gpu sm:w-[70%] lg:w-auto lg:sticky"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="block overflow-hidden rounded-[2rem] border border-[#00D6A0]/22 bg-[#041512] shadow-[0_-24px_70px_rgba(0,0,0,0.68)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#00D6A0]/55 hover:-translate-y-0.5"
                >
                  <div className="relative h-[430px] sm:h-[460px] w-full overflow-hidden sm:h-[430px] lg:h-[480px]">
                    <Image
                      src={imgSrc}
                      alt={`${service.title} — AstrumPropel`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 64vw"
                      className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <Image
                      src={service.imageUrl || `/images/services-light/${service.slug}.${service.slug === '3d-printing' ? 'jpg' : 'webp'}`}
                      alt={`${service.title} — AstrumPropel`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 64vw"
                      className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />

                    {/* Deep editorial gradient overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020807] via-[#020807]/25 to-transparent"
                    />

                    {/* Top Right Icon Only (counting badge removed) */}
                    <div className="absolute top-5 right-5 flex items-center justify-end">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00D6A0]/35 bg-[#020807]/65 text-[#00D6A0] backdrop-blur-md transition-transform duration-500 group-hover:scale-105">
                        <ServiceIcon iconKey={service.iconKey} className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Center Hover Pill */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="rounded-full border border-white/25 bg-black/75 px-5 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                        View Service &rarr;
                      </span>
                    </div>

                    {/* Bottom Content Overlay */}
                    <div className="absolute right-0 bottom-0 left-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
                      <div className="max-w-lg">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A5B8B1]">
                          {service.shortDescription}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#00D6A0]/45 bg-[#020807]/80 px-5 py-2.5 text-xs font-semibold text-[#00D6A0] backdrop-blur-md transition group-hover:bg-[#00D6A0] group-hover:text-[#020807]">
                        <span>Explore</span>
                        <FiArrowUpRight className="h-4 w-4" />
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
