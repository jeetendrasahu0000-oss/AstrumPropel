import type { Metadata } from 'next';
import Link from 'next/link';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { ContactSection } from '@/sections/ContactSection';
import { OfficeMapSection } from '@/components/OfficeMapSection';
import { SignalMapBackground } from '@/components/SignalMapBackground';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact AstrumPropel',
  description:
    'Start your IT, AI, robotics, PCB, electronics, web, mobile, 3D printing, or college project with AstrumPropel across Indore, Bengaluru, Bhopal, Chhatarpur, and Noida.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Contact', url: `${SITE_CONFIG.url}/contact` },
  ]);

  return (
    <div className="pt-[76px] sm:pt-[84px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Signal Map Hero Banner — Split layout so text & map NEVER collide */}
      <section className="relative overflow-hidden border-b border-[#00D6A0]/20 bg-[#020807] py-12 sm:py-16">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left — Razor-sharp Text */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
                Connect With AstrumPropel
              </p>
              <h1 className="font-display mt-2.5 text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl">
                Global Vision.{' '}
                <span className="text-emerald-glow">Direct Engineering Support.</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
                Reach our teams across India for software, AI, robotics, PCB hardware, 3D printing,
                store orders, and engineering college project guidance.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
                <Link
                  href="/quote"
                  className="rounded-full bg-[#00D6A0] px-5 py-2.5 font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
                >
                  Request Detailed Quote &rarr;
                </Link>
                <Link
                  href="/college-projects"
                  className="rounded-full border border-[#00D6A0]/30 px-4 py-2.5 font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0]/10"
                >
                  College Project Support
                </Link>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#A5B8B1]">
                <FiClock className="h-3.5 w-3.5 text-[#00D6A0]" />
                Mon – Sat · 10:00 AM – 7:00 PM IST
              </p>
            </div>

            {/* Right — Dedicated Unobstructed Black/Gray Animated World Map */}
            <div className="relative h-[220px] w-full overflow-hidden rounded-3xl border border-slate-300/40 bg-slate-500/5 sm:h-[290px] lg:col-span-7">
              <SignalMapBackground />
            </div>
          </div>

          {/* Enriched Quick Contact Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="tel:+916261478315"
              className="glass-panel flex items-center gap-3 rounded-2xl border border-[#00D6A0]/20 p-4 transition hover:border-[#00D6A0]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D6A0]/15 text-[#00D6A0]">
                <FiPhone className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-wider text-[#00D6A0] uppercase">
                  Call Direct
                </span>
                <span className="block truncate text-xs font-semibold text-white">
                  +91 62614 78315
                </span>
                <span className="block truncate text-[11px] text-[#A5B8B1]">
                  +91 74151 45429
                </span>
              </span>
            </a>

            <a
              href="https://wa.me/916261478315?text=Hello%20AstrumPropel%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center gap-3 rounded-2xl border border-[#25D366]/30 p-4 transition hover:border-[#25D366]/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <FaWhatsapp className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-wider text-[#25D366] uppercase">
                  WhatsApp
                </span>
                <span className="block truncate text-xs font-semibold text-white">
                  Chat Now
                </span>
                <span className="block truncate text-[11px] text-[#A5B8B1]">
                  Fast project reply
                </span>
              </span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="glass-panel flex items-center gap-3 rounded-2xl border border-[#00D6A0]/20 p-4 transition hover:border-[#00D6A0]/55"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D6A0]/15 text-[#00D6A0]">
                <FiMail className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-wider text-[#00D6A0] uppercase">
                  Email
                </span>
                <span className="block truncate text-xs font-semibold text-white">
                  {SITE_CONFIG.email}
                </span>
                <span className="block truncate text-[11px] text-[#A5B8B1]">
                  Quotes &amp; partnerships
                </span>
              </span>
            </a>

            <div className="glass-panel flex items-center gap-3 rounded-2xl border border-[#00D6A0]/20 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D6A0]/15 text-[#00D6A0]">
                <FiMapPin className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-wider text-[#00D6A0] uppercase">
                  5 India Hubs
                </span>
                <span className="block truncate text-xs font-semibold text-white">
                  Indore · Bengaluru · Noida
                </span>
                <span className="block truncate text-[11px] text-[#A5B8B1]">
                  Bhopal · Chhatarpur (MP)
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <OfficeMapSection />
    </div>
  );
}
