import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Read the Terms and Conditions governing use of AstrumPropel services and website.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">Legal</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Terms &amp; <span className="text-emerald-glow">Conditions</span>
        </h1>
        <p className="mt-3 text-xs text-[#A5B8B1]">Last updated: December 31, 2026</p>

        <div className="glass-panel mt-10 space-y-6 rounded-3xl p-7 text-sm leading-relaxed text-[#A5B8B1] sm:p-10">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using <strong className="text-white">AstrumPropel</strong> (
              {SITE_CONFIG.url}), you agree to be bound by these Terms &amp; Conditions. If you do
              not agree, please discontinue use of the website.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">2. Services &amp; Proposals</h2>
            <p className="mt-2">
              Information on this website regarding IT solutions, robotics, PCB design, AI, 3D
              printing, web/app development, and digital marketing is provided for general
              informational purposes. Specific deliverables, timelines, and pricing are governed by
              mutually signed statements of work or quotations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">3. Intellectual Property</h2>
            <p className="mt-2">
              All branding, logo marks, visual designs, text, and original software displayed on
              this website remain the intellectual property of AstrumPropel unless otherwise stated.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">4. User Submissions</h2>
            <p className="mt-2">
              When submitting inquiries, support tickets, blog comments, or job applications, you
              agree to provide accurate information and refrain from submitting unlawful or harmful
              content.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">5. Limitation of Liability</h2>
            <p className="mt-2">
              AstrumPropel strives to keep website information accurate and available but does not
              warrant uninterrupted access or assume liability for indirect damages arising from use
              of the site.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-white">6. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#00D6A0] underline">
                {SITE_CONFIG.email}
              </a>{' '}
              or via our{' '}
              <Link href="/contact" className="text-[#00D6A0] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
