'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';
import GooeyNav, { type GooeyNavItem } from '@/components/GooeyNav';
import CardNav, { type CardNavItem } from '@/components/CardNav';
import { ThemeToggle } from '@/components/ThemeToggle';

const DESKTOP_LINKS: GooeyNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Store', href: '/store' },
  { label: 'Blog', href: '/blog' },
];

const CARD_NAV_ITEMS: CardNavItem[] = [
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
  const pathname = usePathname();
  const router = useRouter();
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

  const activeIndex = useMemo(() => {
    if (!pathname || pathname === '/') return 0;
    const idx = DESKTOP_LINKS.findIndex(
      (item, i) => i > 0 && item.href && pathname.startsWith(item.href),
    );
    return idx >= 0 ? idx : 0;
  }, [pathname]);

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
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Desktop — Sleek GooeyNav Center Pill Header */}
      <div
        className="hidden h-[80px] backdrop-blur-xl lg:block"
        style={{
          background:
            theme === 'dark' ? 'rgba(2, 8, 7, 0.72)' : 'rgba(248, 252, 250, 0.82)',
        }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6">
        <Link
          href="/"
          aria-label="AstrumPropel Home"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6A0] rounded-lg"
        >
          <span className="relative block h-9 w-9 overflow-hidden rounded-lg">
            <Image
              src="/images/astrumpropel-logo-green.png"
              alt="AstrumPropel Logo"
              fill
              sizes="36px"
              className="object-contain"
              priority
            />
          </span>
          <span
            className="font-display text-xl font-bold tracking-tight"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#04241E' }}
          >
            Astrum<span className="text-[#00D6A0]">Propel</span>
          </span>
        </Link>

        <GooeyNav
          items={DESKTOP_LINKS}
          activeIndex={activeIndex}
          theme={theme}
          color="#00D6A0"
          activeTextColor="#02110b"
          colors={['#00D6A0', '#19e6b3', '#00a87e']}
          size="md"
          frame
          particleCount={14}
          spread={52}
          animationTime={580}
          timeVariance={240}
          gooeyness={0.55}
          wobble={0.45}
          hoverEffect
          onChange={(_idx, item) => {
            if (item.href) router.push(item.href);
          }}
        />

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex h-[40px] items-center gap-1.5 rounded-full bg-[#00D6A0] px-5 text-sm font-semibold text-[#02110b] shadow-[0_0_24px_rgba(0,214,160,0.28)] transition hover:bg-[#19e6b3]"
          >
            <span>Contact</span>
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        </div>
      </div>

      {/* Mobile / Tablet — Floating CardNav Expandable Menu */}
      <div className="pointer-events-none px-3 pt-3 sm:px-6 lg:hidden">
        <div className="pointer-events-auto mx-auto flex max-w-[760px] items-start gap-2.5">
          <div className="min-w-0 flex-1">
            <CardNav
              logo={logoElement}
              logoAlt="AstrumPropel Home"
              logoHref="/"
              items={CARD_NAV_ITEMS}
              cta={{ label: 'Contact', href: '/contact' }}
              theme={theme}
              surface="glass"
              openOn="click"
              cardEffect="rise"
              stagger={0.08}
              bounce={0.2}
              speed={1}
              cardHeight={180}
              maxWidth={720}
              accentColor="#00D6A0"
              linkComponent={Link}
              ariaLabel="Mobile navigation"
            />
          </div>
          <div className="pt-[10px]">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
