'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';
import { ParticleWordmark } from '@/components/ParticleWordmark';
import Threads from '@/components/Threads';
import SpecularButton from '@/components/SpecularButton';

export function HeroSection() {
  const router = useRouter();
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative flex min-h-[82svh] flex-col overflow-hidden bg-[#020807] pt-[76px] text-white sm:min-h-[90vh] sm:pt-[84px]">
      {/* Pure emerald atmospheric ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 50% 40%, rgba(0,214,160,0.14), transparent 68%)',
        }}
      />
      {/* Interactive WebGL2 Threads Background (theme-aware contrast) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <Threads
          color={isLight ? '#006b50' : '#00d6a0'}
          accentColor={isLight ? '#009973' : '#0b5c4a'}
          lineCount={isLight ? 85 : 85}
          thickness={isLight ? 0.95 : 0.65}
          softness={isLight ? 0.95 : 1.25}
          amplitude={1.6}
          distance={0.45}
          waves={1.05}
          speed={0.55}
          split={0.04}
          fray={0.5}
          angle={18}
          taper={isLight ? 0.55 : 0.85}
          brightness={isLight ? 1.85 : 1.35}
          parting={0.22}
          enableMouseInteraction
          fade={isLight ? 0.08 : 0.18}
          opacity={isLight ? 0.32 : 0.72}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#020807]"
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-10 pt-8 text-center sm:px-8 sm:pb-14 sm:pt-12">
        {/* Dominant Interactive Particle Wordmark */}
        <h1 className="sr-only">Astrum Propel — Software, PCB Design, Robotics and AI Company in India</h1>
        <div className="relative h-[190px] w-full max-w-6xl sm:h-[280px] lg:h-[340px]">
          <ParticleWordmark text="ASTRUMPROPEL" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-2 max-w-2xl rounded-3xl px-6 py-4 backdrop-blur-md sm:mt-4 sm:px-8 sm:py-5 ${
            isLight
              ? 'border border-[#006b50]/12 bg-white/18 shadow-[0_8px_32px_rgba(4,36,30,0.06)]'
              : 'border border-white/10 bg-white/[0.03] shadow-[0_8px_32px_rgba(0,0,0,0.25)]'
          }`}
        >
          <p
            className="font-display text-lg font-semibold tracking-tight sm:text-2xl"
            style={{ color: isLight ? '#04241E' : '#FFFFFF' }}
          >
            Engineering What Moves{' '}
            <span className={isLight ? 'text-[#007F5F]' : 'text-[#00D6A0]'}>
              The Future Forward.
            </span>
          </p>
          <p
            className="mt-1.5 text-balance text-sm leading-relaxed sm:text-base"
            style={{ color: isLight ? '#183C33' : 'rgba(226, 236, 233, 0.82)' }}
          >
            From custom software and AI automation to robotics, PCB hardware, and digital growth —
            built from first prototype to production scale.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full max-w-xl flex-row items-stretch justify-center gap-2 sm:mt-10 sm:w-auto sm:max-w-none sm:gap-3"
        >
          <Link
            href="/services"
            className="group inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-3 text-[13px] font-semibold text-[#02110b] transition hover:bg-emerald-400 sm:flex-none sm:gap-2 sm:px-7 sm:py-3.5 sm:text-sm"
          >
            Explore Our Services
            <FiArrowRight className="hidden transition-transform group-hover:translate-x-0.5 sm:block" />
          </Link>
          <SpecularButton
            size="md"
            radius={999}
            tint="#04241e"
            tintOpacity={0.96}
            blur={8}
            textColor="#FFFFFF"
            lineColor="#00d6a0"
            baseColor="#1b5e4d"
            intensity={1}
            idleIntensity={0.5}
            shineSize={14}
            shineFade={38}
            thickness={1.4}
            glow={1}
            followMouse
            proximity={250}
            onClick={() => router.push('/contact')}
            className="flex-1 whitespace-nowrap !px-3 !py-3 !text-[13px] sm:flex-none sm:!px-7 sm:!py-3.5 sm:!text-sm"
            style={{ color: '#FFFFFF' }}
          >
            Start a Project
          </SpecularButton>
        </motion.div>

        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 hidden flex-col items-center gap-1 text-white/40 transition hover:text-white/70 sm:mt-12 sm:flex"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <FiChevronDown />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
