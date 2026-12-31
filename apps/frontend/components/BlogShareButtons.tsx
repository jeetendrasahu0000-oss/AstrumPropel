'use client';

import Link from 'next/link';
import { FaWhatsapp, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6';
import { FiLink, FiCheck } from 'react-icons/fi';
import { useState } from 'react';

export function BlogShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  const copy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
      <span className="text-xs font-semibold tracking-wider text-[#A5B8B1] uppercase">
        Share Article:
      </span>
      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on WhatsApp"
        className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/25 bg-[#041512] px-3.5 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
      >
        <FaWhatsapp className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on Facebook"
        className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/25 bg-[#041512] px-3.5 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
      >
        <FaFacebookF className="h-3.5 w-3.5" />
        <span>Facebook</span>
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/25 bg-[#041512] px-3.5 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
      >
        <FaLinkedinIn className="h-3.5 w-3.5" />
        <span>LinkedIn</span>
      </a>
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
