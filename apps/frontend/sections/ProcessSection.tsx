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

          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-8">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                className="group relative grid grid-cols-1 gap-4 py-8 pl-0 transition-all duration-300 hover:pl-4 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                {/* Hover Emerald Left Bar */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 bottom-6 left-0 w-[2px] origin-top scale-y-0 bg-[#00D6A0] transition-transform duration-300 group-hover:scale-y-100"
                />

                <span className="font-display text-3xl font-light text-[#00D6A0] sm:col-span-2 sm:text-4xl">
                  {item.step}
                </span>

                <h3 className="font-display text-2xl font-semibold text-white transition group-hover:text-[#00D6A0] sm:col-span-4">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#A5B8B1] sm:col-span-6">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
