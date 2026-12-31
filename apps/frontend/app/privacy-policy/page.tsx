import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how AstrumPropel collects, uses, and protects your information.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">Legal</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Privacy <span className="text-emerald-glow">Policy</span>
        </h1>
        <p className="mt-3 text-xs text-[#A5B8B1]">Last updated: December 31, 2026</p>

        <div className="glass-panel mt-10 space-y-6 rounded-3xl p-7 text-sm leading-relaxed text-[#A5B8B1] sm:p-10">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">1. Information We Collect</h2>
            <p className="mt-2">
              We collect only the information you voluntarily provide through our contact form,
              newsletter signup, appointment requests, support tickets, blog comments, or career
              applications (such as your name, email address, phone number, company name, and
              message).
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">2. How We Use Information</h2>
            <p className="mt-2">
              Your information is used strictly to respond to project inquiries, deliver requested
              services, provide customer support, send optional newsletter updates, and improve site
              usability. We do not sell your personal information.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">3. Third-Party Services</h2>
            <p className="mt-2">
              Depending on configuration, AstrumPropel integrates with MongoDB for data storage,
              Cloudinary for media delivery, Web3Forms and Gmail SMTP for inquiry notifications, and
              optional Google Analytics when enabled.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">4. Cookies</h2>
            <p className="mt-2">
              Please review our{' '}
              <Link href="/cookie-policy" className="text-[#00D6A0] underline">
                Cookie Policy
              </Link>{' '}
              for details on essential and optional cookies and how to manage your preferences.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">5. Your Rights &amp; Contact</h2>
            <p className="mt-2">
              You may request access, correction, or deletion of your submitted personal information
              by emailing{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#00D6A0] underline">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
