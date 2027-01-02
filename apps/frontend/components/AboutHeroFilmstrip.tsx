'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';

interface StudioPrint {
  src: string;
  label: string;
  tag: string;
  code: string;
}

const STUDIO_PRINTS: StudioPrint[] = [
  {
    src: '/images/services/robotics-automation.webp',
    label: 'Robotics & Automation',
    tag: 'Hardware Lab',
    code: 'AP-01',
  },
  {
    src: '/images/services/pcb-electronics.webp',
    label: 'PCB & Electronics',
    tag: 'Embedded Systems',
    code: 'AP-02',
  },
  {
    src: '/images/services/artificial-intelligence.webp',
    label: 'Artificial Intelligence',
    tag: 'AI Agents & ML',
    code: 'AP-03',
  },
  {
    src: '/images/services/web-development.webp',
    label: 'Web & SaaS Platforms',
    tag: 'Full-Stack',
    code: 'AP-04',
  },
  {
    src: '/images/services/3d-printing.jpg',
    label: '3D Prototyping',
    tag: 'Rapid CAD',
    code: 'AP-05',
  },
];

export function AboutHeroFilmstrip() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#00D6A0]/15 bg-[#020807] pt-24 pb-16 sm:pt-28 sm:pb-24">
      {/* Subtle emerald studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 72% 45%, rgba(0,214,160,0.14), transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left — Editorial Studio Story */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/30 bg-[#00D6A0]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#00D6A0] uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D6A0]" />
            Our Engineering Studio
          </span>

          <h1 className="font-display mt-5 text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Ideas Developed Into{' '}
            <span className="text-emerald-glow">Real-World Systems.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#A5B8B1]">
            AstrumPropel brings together software architecture, embedded PCB engineering, robotics,
            AI automation, and rapid 3D prototyping — turning early concepts into reliable,
            production-ready products across 5 India hubs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-3 text-sm font-semibold text-[#02110b] shadow-[0_0_26px_rgba(0,214,160,0.28)] transition hover:bg-[#19e6b3]"
            >
              <span>Start a Project</span>
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#00D6A0]/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
            >
              <span>View Portfolio</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Right — Developing Studio Prints Stream (About 14-inspired, free) */}
        <div className="relative lg:col-span-7">
          {/* Top Printer / Darkroom Aperture Bar */}
          <div className="relative z-20 mx-auto h-3.5 w-[92%] rounded-full border border-[#00D6A0]/35 bg-[#041512] shadow-[0_12px_35px_rgba(0,0,0,0.65)]">
            <div className="mx-auto mt-[5px] h-[2px] w-[88%] rounded-full bg-gradient-to-r from-transparent via-[#00D6A0] to-transparent opacity-80" />
          </div>

          {/* Horizontal Developing Print Grid */}
          <div className="relative -mt-1 overflow-hidden pt-5 pb-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
              {STUDIO_PRINTS.map((print, idx) => (
                <motion.figure
                  key={print.code}
                  initial={
                    reduce
                      ? false
                      : {
                          y: -52,
                          opacity: 0,
                          rotate: idx % 2 === 0 ? -3 : 3,
                          filter: 'grayscale(100%) blur(6px) contrast(0.8)',
                        }
                  }
                  animate={{
                    y: 0,
                    opacity: 1,
                    rotate: idx % 2 === 0 ? -1.5 : 1.5,
                    filter: 'grayscale(0%) blur(0px) contrast(1)',
                  }}
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -6, rotate: 0, scale: 1.03, zIndex: 20 }
                  }
                  transition={{
                    duration: 1.1,
                    delay: 0.15 + idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                    filter: { duration: 1.5, delay: 0.25 + idx * 0.16, ease: 'easeOut' },
                  }}
                  className={`group relative overflow-hidden rounded-2xl border border-[#00D6A0]/25 bg-[#041512] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ${
                    idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#020807]">
                    <Image
                      src={print.src}
                      alt={print.label}
                      fill
                      sizes="(max-width: 640px) 45vw, 240px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60"
                    />
                    <span className="absolute top-2 right-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#00D6A0] backdrop-blur-sm">
                      {print.code}
                    </span>
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <span className="truncate text-xs font-semibold text-white">
                      {print.label}
                    </span>
                    <span className="shrink-0 text-[10px] text-[#00D6A0]">
                      {print.tag}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
