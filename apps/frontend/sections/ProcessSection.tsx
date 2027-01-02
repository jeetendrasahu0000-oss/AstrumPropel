'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiPlus, FiCornerRightDown, FiArrowUpRight } from 'react-icons/fi';
import { PROCESS_STEPS } from '@/lib/data';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-[#020807] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between border-b border-white/15 pb-5 text-xs tracking-wide text-[#A5B8B1]">
          <div className="flex items-center gap-2 font-medium text-white">
            <FiPlus className="h-3.5 w-3.5 text-[#00D6A0]" />
            <span>How We Work</span>
          </div>
          <span className="hidden font-mono text-[11px] text-[#A5B8B1]/75 sm:inline">
            06 Stages
          </span>
          <a
            href="#contact"
            aria-label="Scroll to contact"
            className="text-white/60 transition hover:text-[#00D6A0]"
          >
            <FiCornerRightDown className="h-4 w-4" />
          </a>
        </div>

        {/* Sticky Left / Flowing Hairline Steps Right */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[120px]">
              <h2 className="font-display text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl">
                Our Engineering{' '}
                <span className="text-emerald-glow">Process.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A5B8B1]">
                A disciplined, transparent cadence from first discovery conversation to production
                launch and continuous technical support.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex w-full max-w-[240px] items-center justify-between border-b border-white/30 pb-3 text-sm font-medium text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
              >
                <span>Start your project</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Open Borderless Vertical Engineering Timeline */}
          <div className="relative pl-10 sm:pl-14 lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[15px] w-px bg-gradient-to-b from-[#00D6A0] via-[#00D6A0]/35 to-transparent sm:left-[19px]"
            />
            <div className="space-y-10 sm:space-y-12">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group relative"
                >
                  {/* Glowing Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#020807] font-mono text-[11px] font-semibold text-[#00D6A0] ring-1 ring-[#00D6A0]/45 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00D6A0] group-hover:text-[#02110b] group-hover:shadow-[0_0_20px_rgba(0,214,160,0.45)] sm:-left-14 sm:h-10 sm:w-10 sm:text-xs"
                  >
                    {item.step}
                  </span>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#00D6A0] sm:text-3xl">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#00D6A0]/65 uppercase">
                      Phase {idx + 1} / {PROCESS_STEPS.length}
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
