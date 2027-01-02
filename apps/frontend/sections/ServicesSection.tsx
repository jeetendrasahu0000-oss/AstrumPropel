'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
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
  const count = services.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setActive((curr) => (curr - 1 + count) % count);
  }, [count]);

  const next = useCallback(() => {
    setActive((curr) => (curr + 1) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(next, 4200);
    return () => window.clearInterval(id);
  }, [paused, count, next]);

  if (count === 0) return null;

  const getOffset = (index: number) => {
    let diff = index - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
            <button
              type="button"
              onClick={prev}
              aria-label="Previous service"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6A0]/30 bg-[#041512]/80 text-white transition hover:border-[#00D6A0] hover:bg-[#00D6A0] hover:text-[#020807]"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next service"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6A0]/30 bg-[#041512]/80 text-white transition hover:border-[#00D6A0] hover:bg-[#00D6A0] hover:text-[#020807]"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
            <Link
              href="/services"
              className="group ml-1 hidden items-center gap-1.5 rounded-full border border-[#00D6A0]/35 px-4 py-2 text-xs font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#020807] sm:inline-flex"
            >
              <span>All Services</span>
              <FiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* 3D Skewed Perspective Carousel Stage */}
        <div
          className="relative mt-10 h-[370px] w-full sm:mt-12 sm:h-[430px]"
          style={{ perspective: '1250px' }}
        >
          {services.map((service, index) => {
            const offset = getOffset(index);
            const abs = Math.abs(offset);
            const isVisible = abs <= 2;
            const isCenter = offset === 0;

            const darkImg = getServiceImage(service.slug, false, service.imageUrl);
            const lightImg = getServiceImage(service.slug, true, service.imageUrl);

            // 3D skewed fan geometry
            const translateX = offset * 62; // percentage shift
            const rotateY = offset * -18;
            const skewY = offset * 2.2;
            const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.7;
            const opacity = isCenter ? 1 : abs === 1 ? 0.72 : abs === 2 ? 0.34 : 0;
            const zIndex = 30 - abs * 10;

            return (
              <motion.div
                key={service.slug}
                initial={false}
                animate={{
                  x: `${translateX}%`,
                  rotateY,
                  skewY,
                  scale,
                  opacity,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 30, mass: 0.9 }}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) next();
                  else if (info.offset.x > 50) prev();
                }}
                onClick={() => {
                  if (!isCenter) setActive(index);
                }}
                className={`absolute top-0 left-1/2 h-full w-[82vw] max-w-[400px] -translate-x-1/2 sm:w-[440px] sm:max-w-none lg:w-[480px] ${
                  isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                }`}
              >
                <div
                  className={`group relative h-full w-full overflow-hidden rounded-[2rem] border bg-[#041512] transition-shadow duration-500 ${
                    isCenter
                      ? 'border-[#00D6A0]/55 shadow-[0_28px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(0,214,160,0.16)]'
                      : 'border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  <Image
                    src={darkImg}
                    alt={`${service.title} — AstrumPropel`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 82vw, 480px"
                    className="logo-dark object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <Image
                    src={lightImg}
                    alt={`${service.title} — AstrumPropel`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 82vw, 480px"
                    className="logo-light object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Depth shade on inactive side cards */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isCenter ? 'bg-[#020807]/0' : 'bg-[#020807]/45'
                    }`}
                  />

                  {/* Bottom editorial gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#020807]/95 via-[#020807]/30 to-transparent"
                  />

                  {/* Top Icon Badge */}
                  <div className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#00D6A0]/35 bg-[#020807]/70 text-[#00D6A0] backdrop-blur-md">
                    <ServiceIcon iconKey={service.iconKey} className="h-5 w-5" />
                  </div>

                  {/* Card Caption (subtle blur on side cards) */}
                  <div
                    className={`absolute right-0 bottom-0 left-0 p-6 transition-all duration-300 ${
                      isCenter ? 'blur-0' : 'blur-[1.5px]'
                    }`}
                  >
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A5B8B1] sm:text-sm">
                      {service.shortDescription}
                    </p>

                    {isCenter ? (
                      <Link
                        href={`/services/${service.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#00D6A0] px-5 py-2 text-xs font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
                      >
                        <span>Explore Service</span>
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="mt-4 inline-block text-[11px] font-medium text-[#00D6A0]/90">
                        Click to focus &rarr;
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dot Progress Indicators */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {services.map((service, idx) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show ${service.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === active ? 'w-8 bg-[#00D6A0]' : 'w-2 bg-[#A5B8B1]/35 hover:bg-[#00D6A0]/60'
              }`}
            />
          ))}
        </div>

        <div className="mt-5 text-center sm:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00D6A0]/35 px-5 py-2 text-xs font-semibold text-[#00D6A0]"
          >
            <span>View All Services</span>
            <FiArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
