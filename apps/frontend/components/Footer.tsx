'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiCheck, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { SITE_CONFIG } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

const PRIMARY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Store', href: '/store' },
  { label: 'College Projects', href: '/college-projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Get Quote', href: '/quote' },
  { label: 'Contact', href: '/contact' },
];

const SECONDARY_LINKS = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'Knowledge Base', href: '/knowledge-base' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Portal', href: '/portal' },
  { label: 'RSS', href: '/feed.xml' },
  { label: 'Atom', href: '/atom.xml' },
  { label: 'Sitemap', href: '/sitemap.xml' },
];

const LEGAL_LINKS = [
  { label: 'Terms', href: '/terms-and-conditions' },
  { label: 'Privacy', href: '/privacy-policy' },
  { label: 'Cookies', href: '/cookie-policy' },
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

  const socials = [
    { label: 'Instagram', href: SITE_CONFIG.socials.instagram || '/contact', icon: FaInstagram },
    { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin || '/contact', icon: FaLinkedinIn },
    { label: 'Facebook', href: SITE_CONFIG.socials.facebook || '/contact', icon: FaFacebookF },
    { label: 'YouTube', href: SITE_CONFIG.socials.youtube || '/contact', icon: FaYoutube },
    { label: 'X', href: SITE_CONFIG.socials.x || 'https://x.com/astrumpropel', icon: FaXTwitter },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/916261478315?text=Hello%20AstrumPropel%2C%20I%20would%20like%20to%20connect.',
      icon: FaWhatsapp,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#00D6A0]/15 bg-[#020807] pt-16 pb-10 sm:pt-20 sm:pb-12">
      {/* Subtle Emerald Top Line & Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00D6A0]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="emerald-radial pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        {/* Centered Brand Mark */}
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="relative block h-11 w-11 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/astrumpropel-logo.png"
              alt="AstrumPropel Logo"
              fill
              sizes="44px"
              loading="lazy"
              className="logo-dark object-contain"
            />
            <Image
              src="/images/astrumpropel-logo-green.png"
              alt="AstrumPropel Logo"
              fill
              sizes="44px"
              loading="lazy"
              className="logo-light object-contain"
            />
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            Astrum<span className="text-[#00D6A0]">Propel</span>
          </span>
        </Link>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A5B8B1]">
          {SITE_CONFIG.tagline}
        </p>

        {/* Centered Primary Navigation */}
        <nav aria-label="Footer navigation" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-[#A5B8B1]">
            {PRIMARY_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[#00D6A0]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Centered Social Icons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6A0]/25 bg-[#041512]/70 text-[#A5B8B1] transition hover:-translate-y-0.5 hover:border-[#00D6A0] hover:bg-[#00D6A0]/15 hover:text-[#00D6A0]"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        {/* Centered Compact Newsletter Pill */}
        <form onSubmit={handleSubscribe} className="mt-8 w-full max-w-md">
          <div className="flex items-center gap-1.5 rounded-full border border-[#00D6A0]/25 bg-[#041512]/75 p-1.5 backdrop-blur-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Subscribe with your email..."
              aria-label="Email address for newsletter"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-white placeholder:text-[#A5B8B1]/60 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#00D6A0] px-4 py-2 text-xs font-semibold text-[#02110b] transition hover:bg-[#19e6b3] disabled:opacity-60 sm:px-5"
            >
              {status === 'success' ? (
                <>
                  <FiCheck className="h-3.5 w-3.5" />
                  <span>Joined</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <FiArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
          {feedback && (
            <p
              className={`mt-2 text-xs ${
                status === 'success' ? 'text-[#00D6A0]' : 'text-red-400'
              }`}
            >
              {feedback}
            </p>
          )}
        </form>

        {/* Centered Contact & 5 India Hubs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#A5B8B1]">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-[#00D6A0]"
          >
            <FiMail className="h-3.5 w-3.5 text-[#00D6A0]" />
            <span>{SITE_CONFIG.email}</span>
          </a>
          {SITE_CONFIG.phones.map((num) => (
            <a
              key={num}
              href={`tel:${num.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#00D6A0]"
            >
              <FiPhone className="h-3.5 w-3.5 text-[#00D6A0]" />
              <span>{num}</span>
            </a>
          ))}
        </div>

        <p className="mt-2.5 inline-flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#A5B8B1]/85">
          <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#00D6A0]" />
          <span>{SITE_CONFIG.locations.join(' · ')}</span>
        </p>

        {/* Subtle Secondary & Feed Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-6 text-[11px] text-[#A5B8B1]/70">
          {SECONDARY_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#00D6A0]">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#A5B8B1]/60">
          <span>&copy; {new Date().getFullYear()} AstrumPropel. All rights reserved.</span>
          {LEGAL_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
