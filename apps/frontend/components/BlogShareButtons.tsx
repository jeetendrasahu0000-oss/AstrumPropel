'use client';

import { useState } from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { FiCheck, FiLink } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

export function BlogShareButtons({ url, title: _title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  const socialLinks = [
    { label: 'Instagram', href: SITE_CONFIG.socials.instagram, icon: FaInstagram },
    { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, icon: FaLinkedinIn },
    { label: 'Facebook', href: SITE_CONFIG.socials.facebook, icon: FaFacebookF },
    { label: 'YouTube', href: SITE_CONFIG.socials.youtube, icon: FaYoutube },
    { label: 'X', href: SITE_CONFIG.socials.x, icon: FaXTwitter },
    { label: 'WhatsApp', href: 'https://wa.me/916261478315', icon: FaWhatsapp },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
      <span className="text-xs font-semibold tracking-wider text-[#A5B8B1] uppercase">
        Follow &amp; Connect:
      </span>
      {socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`AstrumPropel on ${item.label}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/25 bg-[#041512] px-3.5 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{item.label}</span>
          </a>
        );
      })}
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#041512] px-3.5 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-white"
      >
        {copied ? <FiCheck className="h-3.5 w-3.5 text-[#00D6A0]" /> : <FiLink className="h-3.5 w-3.5" />}
        <span>{copied ? 'Copied' : 'Copy Link'}</span>
      </button>
    </div>
  );
}
