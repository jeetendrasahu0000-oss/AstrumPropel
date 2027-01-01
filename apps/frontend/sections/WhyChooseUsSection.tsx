'use client';

import { motion } from 'framer-motion';
import { ServiceIcon } from '@/components/ServiceIcon';
import { WHY_CHOOSE_US } from '@/lib/data';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative border-t border-white/10 bg-[#020807] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Clean Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
            Our Edge
          </p>
          <h2 className="why-choose-heading font-display mt-3 pb-1 text-3xl leading-[1.15] font-semibold tracking-tight text-white sm:text-5xl">
            Why Businesses Choose{' '}
            <span className="text-emerald-glow">AstrumPropel.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
            One unified engineering partner built for clarity, reliability, and long-term technical
            excellence.
          </p>
        </div>

        {/* Clean Crisp 3x2 Feature Cards (NO numbers, NO gray slab) */}
        <div className="why-choose-grid mt-10 grid border-t border-white/10 sm:mt-14 sm:grid-cols-2 sm:gap-px sm:border sm:bg-white/10 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="why-choose-card group relative grid grid-cols-[auto_1fr] gap-x-4 overflow-hidden border-b border-white/10 py-5 transition-colors duration-300 hover:bg-white/[0.03] sm:block sm:border-b-0 sm:bg-[#020807] sm:p-8"
            >
              <div className="inline-flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#00D6A0]/15 text-[#00D6A0] transition-transform duration-300 group-hover:scale-110">
                <ServiceIcon iconKey={item.iconKey} className="h-5 w-5" />
              </div>

              <h3 className="font-display self-center text-lg sm:mt-6 sm:text-xl font-semibold text-white transition group-hover:text-[#00D6A0]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A5B8B1]">
                {item.description}
              </p>

              {/* Subtle bottom emerald hover bar */}
              <div
                aria-hidden="true"
                className="absolute right-8 bottom-0 left-8 h-[2px] origin-center scale-x-0 rounded-full bg-[#00D6A0] transition-transform duration-300 group-hover:scale-x-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
