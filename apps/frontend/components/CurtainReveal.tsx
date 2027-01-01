'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'ap_curtain_reveal_seen';

export function CurtainReveal() {
  const [visible, setVisible] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors (private browsing)
    }

    setVisible(true);

    // Brief brand pause, then smooth split curtain reveal
    const openTimer = window.setTimeout(() => setOpening(true), 420);
    const doneTimer = window.setTimeout(() => setVisible(false), 1450);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
        >
          {/* Left Curtain Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: opening ? '-100%' : '0%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-full w-1/2 bg-gradient-to-br from-[#020807] via-[#041512] to-[#002822]"
          >
            {/* Subtle glowing right edge seam */}
            <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#00D6A0]/70 to-transparent" />
          </motion.div>

          {/* Right Curtain Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: opening ? '100%' : '0%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-full w-1/2 bg-gradient-to-bl from-[#020807] via-[#041512] to-[#002822]"
          >
            {/* Subtle glowing left edge seam */}
            <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#00D6A0]/70 to-transparent" />
          </motion.div>

          {/* Center Brand Emblem — fades & lifts as curtains open */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: opening ? 0 : 1,
              scale: opening ? 1.04 : 1,
              y: opening ? -14 : 0,
            }}
            transition={{ duration: opening ? 0.35 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center"
          >
            <div className="relative h-14 w-14 drop-shadow-[0_0_24px_rgba(0,214,160,0.45)] sm:h-16 sm:w-16">
              <Image
                src="/images/astrumpropel-logo.png"
                alt=""
                fill
                sizes="64px"
                className="object-contain"
                priority
              />
            </div>
            <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Astrum<span className="text-[#00D6A0]">Propel</span>
            </p>
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#A5B8B1] uppercase">
              Engineering Tomorrow
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
