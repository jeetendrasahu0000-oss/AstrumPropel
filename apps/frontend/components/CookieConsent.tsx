'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShield, FiX } from 'react-icons/fi';

const STORAGE_KEY = 'astrumpropel_cookie_consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 450);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const choose = (value: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(new Event('astrumpropel:cookie-consent'));
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-4xl"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl border border-[#00D6A0]/35 bg-[#020807]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                  <FiShield className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-white">
                    We Value Your Privacy
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5B8B1]">
                    AstrumPropel uses essential cookies to keep the site functional and optional
                    analytics cookies to improve your experience. Read our{' '}
                    <Link href="/cookie-policy" className="text-[#00D6A0] underline hover:text-white">
                      Cookie Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy-policy" className="text-[#00D6A0] underline hover:text-white">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => choose('essential')}
                  className="rounded-full border border-[#00D6A0]/30 bg-[#041512] px-4 py-2 text-xs font-medium text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-white"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => choose('accepted')}
                  className="rounded-full bg-[#00D6A0] px-5 py-2 text-xs font-semibold text-[#020807] shadow-[0_0_20px_rgba(0,214,160,0.3)] transition hover:bg-[#19e6b3]"
                >
                  Accept All Cookies
                </button>
                <button
                  type="button"
                  onClick={() => choose('essential')}
                  aria-label="Close cookie banner"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#A5B8B1] transition hover:text-white"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
