'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import OrbitImages from '@/components/OrbitImages';
import { ServiceIcon } from '@/components/ServiceIcon';
import { WHY_CHOOSE_US } from '@/lib/data';

const ORBIT_CAPABILITIES = [
  { src: '/images/services/robotics.webp', alt: 'Robotics & Automation' },
  { src: '/images/services/pcb-design.webp', alt: 'PCB & Electronics' },
  { src: '/images/services/artificial-intelligence.webp', alt: 'Artificial Intelligence' },
  { src: '/images/services/web-development.webp', alt: 'Web Development' },
  { src: '/images/services/app-development.webp', alt: 'App Development' },
  { src: '/images/services/digital-marketing.webp', alt: 'Digital Marketing' },
  { src: '/images/services/it-solutions.webp', alt: 'IT Solutions' },
  { src: '/images/services/3d-printing.jpg', alt: '3D Printing' },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-x-clip border-t border-white/10 bg-[#020807] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
              Our Edge
            </p>
            <h2 className="font-display mt-2.5 text-3xl leading-[1.08] font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Why Businesses Choose{' '}
              <span className="text-emerald-glow">AstrumPropel.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A5B8B1]">
            One unified engineering partner built for clarity, reliability, and long-term technical
            excellence.
          </p>
        </div>

        {/* React Bits OrbitImages Showcase */}
        <div className="mt-10 sm:mt-12">
          <OrbitImages
            images={ORBIT_CAPABILITIES}
            shape="ellipse"
            baseWidth={1200}
            radiusX={500}
            radiusY={135}
            rotation={-6}
            duration={32}
            itemSize={120}
            itemRadius={20}
            depth={0.68}
            shadow={0.45}
            hoverScale={1.12}
            hoverSpeed={0.2}
            showPath
            pathColor="rgba(0, 168, 126, 0.35)"
            pathWidth={1.5}
            pathDash={8}
            centerContent={
              <div className="glass-panel flex items-center gap-2.5 rounded-full border border-[#00D6A0]/35 px-5 py-2.5 shadow-lg backdrop-blur-md">
                <div className="relative h-6 w-6">
                  <Image
                    src="/images/astrumpropel-logo.png"
                    alt="AstrumPropel"
                    fill
                    sizes="24px"
                    loading="lazy"
                    className="logo-dark object-contain"
                  />
                  <Image
                    src="/images/astrumpropel-logo-green.png"
                    alt="AstrumPropel"
                    fill
                    sizes="24px"
                    loading="lazy"
                    className="logo-light object-contain"
                  />
                </div>
                <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
                  One <span className="text-[#00D6A0]">Partner</span>
                </span>
              </div>
            }
          />
        </div>

        {/* Compact Architectural Grid — Hairline Editorial Rows on Mobile / Crisp 3x2 Cells on Desktop */}
        <div className="mt-10 grid divide-y divide-[#00D6A0]/15 border-t border-b border-[#00D6A0]/15 sm:mt-12 sm:grid-cols-2 sm:divide-y-0 sm:border-r sm:border-l lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group relative flex items-start gap-4 bg-[#020807] py-5 transition-colors duration-300 hover:bg-[#041512]/80 sm:flex-col sm:gap-0 sm:border-r sm:border-b sm:border-[#00D6A0]/15 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute top-6 right-6 hidden h-1.5 w-1.5 rounded-full bg-[#00D6A0]/30 transition-all duration-300 group-hover:scale-125 group-hover:bg-[#00D6A0] sm:block"
              />

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/25 bg-[#00D6A0]/12 text-[#00D6A0] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                <ServiceIcon iconKey={item.iconKey} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </div>

              <div className="min-w-0 flex-1 sm:mt-5">
                <h3 className="font-display text-base font-semibold tracking-tight text-white transition group-hover:text-[#00D6A0] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5B8B1] sm:mt-2 sm:text-sm">
                  {item.description}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[#00D6A0] transition-transform duration-300 group-hover:scale-x-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
