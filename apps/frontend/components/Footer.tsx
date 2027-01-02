'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiMail, FiPhone, FiMapPin, FiArrowRight, FiCheck } from 'react-icons/fi';
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import { SITE_CONFIG } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

const COMPANY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'IT Solutions', href: '/services/information-technology' },
  { label: 'Robotics & Automation', href: '/services/robotics-automation' },
  { label: 'PCB & Electronics', href: '/services/electronics-pcb-design' },
  { label: 'Artificial Intelligence', href: '/services/artificial-intelligence' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'SEO Services', href: '/services/seo-services' },
  { label: '3D Printing', href: '/services/3d-printing' },
  { label: 'App Development', href: '/services/app-development' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Business Support', href: '/solutions' },
];

const EXPLORE_LINKS = [
  { label: 'All Services', href: '/services' },
  { label: 'Integrated Solutions', href: '/solutions' },
  { label: 'Projects Portfolio', href: '/projects' },
  { label: 'Robotics Store', href: '/store' },
  { label: 'College Projects', href: '/college-projects' },
  { label: 'Request a Quote', href: '/quote' },
  { label: 'Customer Portal', href: '/portal' },
];

const RESOURCE_LINKS = [
  { label: 'Blog & Insights', href: '/blog' },
  { label: 'Knowledge Base', href: '/knowledge-base' },
  { label: 'FAQ', href: '/faq' },
  { label: 'RSS Feed', href: '/feed.xml' },
  { label: 'Atom Feed', href: '/atom.xml' },
  { label: 'XML Sitemap', href: '/sitemap.xml' },
];

const LEGAL_LINKS = [
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error('Unable to subscribe right now.');
      setStatus('success');
      trackEvent('newsletter_subscribe');
      setFeedback('Subscribed to AstrumPropel updates.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Could not reach the server. Please try again later.');
    }
  };

  return (
    <footer className="relative border-t border-[#00D6A0]/15 bg-[#020807] pt-12 pb-8 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00D6A0]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="emerald-radial pointer-events-none absolute inset-x-0 top-0 h-64 opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid gap-8 border-b border-white/10 pb-8 sm:pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-10 w-10">
                <Image
                  src="/images/astrumpropel-logo.png"
                  alt="AstrumPropel Logo"
                  fill
                  sizes="40px"
                  loading="lazy"
                  className="logo-dark object-contain"
                />
                <Image
                  src="/images/astrumpropel-logo-green.png"
                  alt="AstrumPropel Logo"
                  fill
                  sizes="40px"
                  loading="lazy"
                  className="logo-light object-contain"
                />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight text-white">
                Astrum<span className="text-[#00D6A0]">Propel</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5B8B1]">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { label: 'Instagram', href: SITE_CONFIG.socials.instagram || '/contact', icon: FaInstagram },
                { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin || '/contact', icon: FaLinkedinIn },
                { label: 'Facebook', href: SITE_CONFIG.socials.facebook || '/contact', icon: FaFacebookF },
                { label: 'YouTube', href: SITE_CONFIG.socials.youtube || '/contact', icon: FaYoutube },
                { label: 'X', href: SITE_CONFIG.socials.x || 'https://x.com/astrumpropel', icon: FaXTwitter },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D6A0]/20 bg-[#041512]/70 text-[#A5B8B1] transition hover:border-[#00D6A0]/60 hover:text-[#00D6A0]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Newsletter
            </h3>
            <p className="mt-2 text-xs text-[#A5B8B1]">
              Get updates on new articles, engineering insights, and capabilities.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex items-center gap-2 rounded-xl border border-[#00D6A0]/20 bg-[#041512]/70 p-1.5">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent px-2.5 py-1.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  aria-label="Subscribe"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00D6A0] text-[#020807] transition hover:bg-[#00f0b4] disabled:opacity-60"
                >
                  {status === 'success' ? <FiCheck className="h-4 w-4" /> : <FiArrowRight className="h-4 w-4" />}
                </button>
              </div>
              {feedback && (
                <p className={`mt-2 text-xs ${status === 'error' ? 'text-red-400' : 'text-[#00D6A0]'}`}>
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Middle Row: 2-column compact grid on mobile / 5 columns on desktop */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 py-8 sm:gap-y-8 lg:grid-cols-5 lg:gap-8 lg:py-10">
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#A5B8B1] sm:text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Our Services
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#A5B8B1] sm:text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#A5B8B1] sm:text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Resources
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#A5B8B1] sm:text-sm">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  {link.href.endsWith('.xml') ? (
                    <a href={link.href} className="transition hover:text-white">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#A5B8B1] sm:text-sm">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 rounded-2xl border border-[#00D6A0]/15 bg-[#041512]/50 p-4 lg:col-span-1 lg:rounded-none lg:border-none lg:bg-transparent lg:p-0">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              Contact &amp; Offices
            </h3>
            <ul className="mt-3 space-y-2.5 text-[13px] text-[#A5B8B1] sm:text-sm">
              <li className="flex items-start gap-2.5">
                <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D6A0]" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all transition hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-[#00D6A0]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 lg:flex-col">
                  {SITE_CONFIG.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="transition hover:text-white"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D6A0]" />
                <ul className="flex flex-wrap gap-1.5 text-xs lg:block lg:space-y-1 lg:leading-relaxed">
                  {SITE_CONFIG.locations.map((loc) => (
                    <li
                      key={loc}
                      className="rounded-full border border-[#00D6A0]/20 bg-[#020807]/60 px-2.5 py-0.5 lg:rounded-none lg:border-none lg:bg-transparent lg:p-0"
                    >
                      {loc}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar (NO Admin / Private links) */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A5B8B1]/75 sm:flex-row">
          <p>&copy; 2026 AstrumPropel. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="transition hover:text-[#00D6A0]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition hover:text-[#00D6A0]">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="transition hover:text-[#00D6A0]">
              Cookie Policy
            </Link>
            <Link href="/portal" className="transition hover:text-[#00D6A0]">
              Client Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
