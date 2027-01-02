'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CardNav, { type CardNavItem } from '@/components/CardNav';
import { ThemeToggle } from '@/components/ThemeToggle';

const NAV_ITEMS: CardNavItem[] = [
  {
    label: 'Company',
    description: 'Engineering excellence across IT, AI, robotics, and electronics.',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About AstrumPropel', href: '/about' },
      { label: 'How We Work', href: '/how-we-work' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Customer Portal', href: '/portal' },
    ],
  },
  {
    label: 'Services',
    description: 'End-to-end hardware, software, AI, and digital growth capabilities.',
    links: [
      { label: 'All Services', href: '/services' },
      { label: 'IT Solutions', href: '/services/it-solutions' },
      { label: 'Robotics & Automation', href: '/services/robotics' },
      { label: 'PCB & Electronics', href: '/services/pcb-design' },
      { label: 'Artificial Intelligence', href: '/services/artificial-intelligence' },
      { label: 'App & Web Dev', href: '/services/web-development' },
      { label: '3D Printing', href: '/services/3d-printing' },
      { label: 'Digital Marketing & SEO', href: '/services/digital-marketing' },
      { label: 'Business Support', href: '/services/business-support' },
    ],
  },
  {
    label: 'Explore',
    description: 'Portfolio, robotics store, academic support, and insights.',
    bgColor: 'linear-gradient(160deg, #063d31 0%, #031c17 100%)',
    textColor: '#f4f4f5',
    links: [
      { label: 'Integrated Solutions', href: '/solutions' },
      { label: 'Projects Portfolio', href: '/projects' },
      { label: 'Robotics Store', href: '/store' },
      { label: 'College Projects', href: '/college-projects' },
      { label: 'Blog & Insights', href: '/blog' },
      { label: 'Knowledge Base', href: '/knowledge-base' },
      { label: 'Request a Quote', href: '/quote' },
    ],
  },
];

export function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () => {
      setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const logoElement = (
    <span className="inline-flex items-center gap-2">
      <span className="relative block h-7 w-7 overflow-hidden rounded-md">
        <Image
          src="/images/astrumpropel-logo-green.png"
          alt="AstrumPropel"
          fill
          sizes="28px"
          className="object-contain"
          priority
        />
      </span>
      <span className="font-display text-base font-bold tracking-tight sm:text-lg">
        Astrum<span className="text-[#00D6A0]">Propel</span>
      </span>
    </span>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto flex max-w-[1000px] items-start gap-2.5 sm:gap-3">
        <div className="min-w-0 flex-1">
          <CardNav
            logo={logoElement}
            logoAlt="AstrumPropel Home"
            logoHref="/"
            items={NAV_ITEMS}
            cta={{ label: 'Contact', href: '/contact' }}
            theme={theme}
            surface="glass"
            openOn="click"
            cardEffect="rise"
            stagger={0.08}
            bounce={0.2}
            speed={1}
            cardHeight={220}
            maxWidth={920}
            accentColor="#00D6A0"
            linkComponent={Link}
            ariaLabel="Primary navigation"
          />
        </div>
        <div className="pt-[10px]">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
