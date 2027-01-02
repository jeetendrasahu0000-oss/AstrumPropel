'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiPlus, FiCornerRightDown, FiArrowUpRight } from 'react-icons/fi';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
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

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
              >
                <SpotlightCard className="group h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-3xl font-light text-[#00D6A0]">
                      {item.step}
                    </span>
                    <span className="rounded-full border border-[#00D6A0]/25 bg-[#00D6A0]/10 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-[#00D6A0] uppercase">
                      Stage {idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-semibold text-white transition group-hover:text-[#00D6A0]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#A5B8B1]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
