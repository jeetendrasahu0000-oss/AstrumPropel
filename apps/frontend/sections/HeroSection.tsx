'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';
import { ParticleWordmark } from '@/components/ParticleWordmark';

const PILLARS = ['Innovation', 'Technology', 'Intelligence', 'Excellence'];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#020807] pt-[65px] pb-16">
      {/* Subtle deep emerald & cool sapphire-teal atmospheric aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 50% 42%, rgba(0, 127, 107, 0.16) 0%, rgba(0, 63, 53, 0.12) 40%, rgba(2, 8, 7, 0) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#007F6B]/14 blur-[140px]"
      />

      <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center px-4 text-center sm:px-8">
        {/* Dominant Interactive Particle Wordmark */}
        <h1 className="sr-only">AstrumPropel — Engineering Tomorrow. Empowering Innovation.</h1>
        <div className="relative h-[190px] w-full sm:h-[260px] md:h-[310px] lg:h-[360px]">
          <ParticleWordmark text="ASTRUMPROPEL" />
        </div>

        {/* Subtle interactive cue */}
        <p className="mt-1 text-[10px] tracking-[0.28em] text-[#A5B8B1]/60 uppercase">
          Move cursor or touch across the wordmark
        </p>

        {/* Supporting Headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="font-display mt-7 text-xl font-medium tracking-tight text-white sm:text-2xl lg:text-3xl"
        >
          Engineering Tomorrow.{' '}
          <span className="text-emerald-glow">Empowering Innovation.</span>
        </motion.p>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A5B8B1] sm:text-base"
        >
          We build intelligent technology solutions that transform ideas into powerful digital
          experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#00D6A0] px-7 py-3.5 text-sm font-semibold text-[#020807] shadow-[0_0_32px_rgba(0,214,160,0.28)] transition-all duration-300 hover:bg-[#19e6b3] hover:shadow-[0_0_44px_rgba(0,214,160,0.45)]"
          >
            <span>Explore Our Services</span>
            <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#00D6A0]/35 bg-[#041512]/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#00D6A0] hover:bg-[#003F35]/60"
          >
            <span>Start a Project</span>
          </Link>
        </motion.div>

        {/* Brand Pillars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.42 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6"
        >
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar}
              className="flex items-center gap-3 text-[11px] tracking-[0.2em] text-[#A5B8B1] uppercase"
            >
              {index > 0 && <span className="h-1 w-1 rounded-full bg-[#00D6A0]/60" />}
              <span>{pillar}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#A5B8B1] transition hover:text-[#00D6A0] sm:flex"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiChevronDown className="h-4 w-4 text-[#00D6A0]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
