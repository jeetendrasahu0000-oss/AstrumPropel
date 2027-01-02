'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiPlus, FiCornerRightDown, FiArrowUpRight, FiCompass, FiCpu, FiLayers, FiShield, FiTrendingUp } from 'react-icons/fi';

const STATS = [
  { value: '9+', label: 'Technology Service Categories' },
  { value: '5', label: 'India Engineering Hubs' },
  { value: 'End-to-End', label: 'Digital & Hardware Solutions' },
];

const CORE_PILLARS = [
  {
    title: 'First-Principles Engineering',
    description: 'Every system is architected for reliability, clean maintainability, and real-world load.',
    icon: FiCompass,
  },
  {
    title: 'Hardware + Software Fusion',
    description: 'From custom PCBs and firmware to cloud dashboards and mobile apps under one roof.',
    icon: FiCpu,
  },
  {
    title: 'AI-Native Architecture',
    description: 'Workflow automation, chatbots, and intelligent pipelines integrated where they create real value.',
    icon: FiLayers,
  },
  {
    title: 'Transparent Execution',
    description: 'Clear milestones, versioned repositories, and honest communication at every stage.',
    icon: FiShield,
  },
  {
    title: 'Long-Term Growth Support',
    description: 'Post-launch maintenance, technical SEO, and continuous iteration after deployment.',
    icon: FiTrendingUp,
  },
];

export function AboutSection({ compact = true }: { compact?: boolean }) {
  return (
    <section id="about" className="relative bg-[#020807] py-14 sm:py-20 lg:py-24">
      {/* Subtle diagonal edge accent (inspired by editorial showcase transitions) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#041512] to-[#020807]"
        style={{ clipPath: 'polygon(0 0, 100% 65%, 100% 0)' }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Top Meta Bar: "+ About Us" | "©2026" | "↴" */}
        <div className="flex items-center justify-between border-b border-white/15 pb-5 text-xs tracking-wide text-[#A5B8B1]">
          <div className="flex items-center gap-2 font-medium text-white">
            <FiPlus className="h-3.5 w-3.5 text-[#00D6A0]" />
            <span>About Us</span>
          </div>
          <span className="hidden font-mono text-[11px] text-[#A5B8B1]/75 sm:inline">
            &copy;2026
          </span>
          <a
            href="#why-choose-us"
            aria-label="Continue scrolling"
            className="text-white/60 transition hover:text-[#00D6A0]"
          >
            <FiCornerRightDown className="h-4 w-4" />
          </a>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Rail: Brand Visual + Hairline Mission / Vision */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#00D6A0]/20 bg-[#041512]">
              <Image
                src="/images/astrumpropel-brand-banner.jpg"
                alt="AstrumPropel — IT & Robotics"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="logo-dark object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <Image
                src="/images/astrumpropel-brand-banner-light.jpg"
                alt="AstrumPropel — IT & Robotics"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="logo-light object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="logo-dark absolute inset-0 bg-gradient-to-t from-[#020807]/55 via-transparent to-transparent"
              />
            </div>

            <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#00D6A0] uppercase">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B8B1]">
                  Empower startups and enterprises with intelligent, reliable, and scalable
                  technology engineered from first principles.
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#00D6A0] uppercase">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B8B1]">
                  Build an enduring international technology brand where software, hardware, and
                  automation converge seamlessly.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Wide Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col justify-between lg:col-span-8"
          >
            <div>
              <h2 className="font-display text-3xl leading-[1.15] font-medium tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
                AstrumPropel Engineers the{' '}
                <span className="text-emerald-glow">Intelligent Systems</span> Behind Brands That
                Are Built for Tomorrow.
              </h2>

              <p className="mt-8 max-w-3xl text-xl leading-relaxed font-light text-[#A5B8B1] sm:text-2xl">
                We design, build, and support the software, AI, robotics, electronics, and digital
                infrastructure that turn ambitious ideas into dependable, real-world products.
              </p>
            </div>

            {/* Bottom Hairline Stats + Underline Action */}
            <div className="mt-14 border-t border-white/15 pt-10">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-semibold tracking-tight text-[#00D6A0] sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug tracking-wide text-[#A5B8B1]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* 5 Core Engineering Pillars — Open Borderless Editorial List */}
              <div className="mt-12 divide-y divide-white/10 border-t border-white/10">
                {CORE_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="group relative flex flex-col gap-3 py-5 pl-0 transition-all duration-300 hover:pl-4 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 bottom-3 left-0 w-[2px] origin-top scale-y-0 rounded-full bg-[#00D6A0] transition-transform duration-300 group-hover:scale-y-100"
                      />
                      <div className="flex items-center gap-3 sm:w-64 sm:shrink-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D6A0]/12 text-[#00D6A0] transition-colors duration-300 group-hover:bg-[#00D6A0] group-hover:text-[#02110b]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#00D6A0] sm:text-base">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="flex-1 text-xs leading-relaxed text-[#A5B8B1] sm:text-sm">
                        {pillar.description}
                      </p>
                      <span className="hidden font-mono text-[11px] text-[#00D6A0]/50 sm:inline">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {compact && (
                <Link
                  href="/about"
                  className="group mt-10 inline-flex w-full max-w-[290px] items-center justify-between border-b border-white/30 pb-3 text-sm font-medium text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
                >
                  <span>Read our philosophy &amp; values</span>
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
