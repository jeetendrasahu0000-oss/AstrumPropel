'use client';

import { usePathname } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SupportAssistant } from '@/components/SupportAssistant';
import { CookieConsent } from '@/components/CookieConsent';
import { CurtainReveal } from '@/components/CurtainReveal';

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <main className="min-h-screen bg-[#020807]">{children}</main>;
  }

  return (
    <>
      <CurtainReveal />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <a
        href="https://wa.me/916261478315"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp at +91 62614 78315"
        title="Chat on WhatsApp"
        className="fixed bottom-24 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg shadow-black/30 transition hover:scale-105 hover:bg-[#1ebe5b] sm:bottom-28 sm:right-6"
      >
        <FaWhatsapp />
      </a>
      <SupportAssistant />
      <CookieConsent />
    </>
  );
}
