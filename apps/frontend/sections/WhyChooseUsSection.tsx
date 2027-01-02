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

        {/* Open Borderless Editorial Columns — Spacious & Clean */}
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex flex-col pt-6"
            >
              {/* Soft Top Hairline Accent */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#00D6A0]/45 via-[#00D6A0]/15 to-transparent transition-all duration-500 group-hover:from-[#00D6A0] group-hover:via-[#00D6A0]/50"
              />

              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00D6A0]/12 text-[#00D6A0] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#00D6A0] group-hover:text-[#02110b] group-hover:shadow-[0_0_24px_rgba(0,214,160,0.35)]">
                  <ServiceIcon iconKey={item.iconKey} className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#00D6A0]/60">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-display mt-5 text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#00D6A0] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5B8B1]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
