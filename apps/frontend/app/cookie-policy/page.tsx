import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Understand how AstrumPropel uses essential and optional cookies.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePolicyPage() {
  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">Legal</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Cookie <span className="text-emerald-glow">Policy</span>
        </h1>
        <p className="mt-3 text-xs text-[#A5B8B1]">Last updated: December 31, 2026</p>

        <div className="glass-panel mt-10 space-y-6 rounded-3xl p-7 text-sm leading-relaxed text-[#A5B8B1] sm:p-10">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">1. What Are Cookies?</h2>
            <p className="mt-2">
              Cookies and browser local storage are small pieces of data saved on your device to
              remember preferences, maintain secure sessions, and help improve website performance.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">2. Categories We Use</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Essential Cookies / Storage:</strong> Remember your
                cookie consent preference and keep core features functional.
              </li>
              <li>
                <strong className="text-white">Optional Analytics Cookies:</strong> Used only when
                configured and accepted to understand aggregate traffic patterns.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">3. Managing Preferences</h2>
            <p className="mt-2">
              You can accept all cookies or restrict to essential storage using our cookie banner
              when visiting the site, or clear cookies anytime in your browser settings.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">4. Questions</h2>
            <p className="mt-2">
              Contact us at{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#00D6A0] underline">
                {SITE_CONFIG.email}
              </a>{' '}
              or review our{' '}
              <Link href="/privacy-policy" className="text-[#00D6A0] underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
