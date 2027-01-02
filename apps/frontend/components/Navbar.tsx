'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import GooeyNav, { type GooeyNavItem } from '@/components/GooeyNav';
import FlowingMenu, { type FlowingMenuItem } from '@/components/FlowingMenu';
import { ThemeToggle } from '@/components/ThemeToggle';

const DESKTOP_LINKS: GooeyNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Store', href: '/store' },
  { label: 'Blog', href: '/blog' },
];

const DRAWER_ITEMS: FlowingMenuItem[] = [
  {
    text: 'Home',
    link: '/',
    meta: 'Overview',
    image: '/images/services/it-solutions.webp',
  },
  {
    text: 'About',
    link: '/about',
    meta: 'Story',
    image: '/images/services/business-support.webp',
  },
  {
    text: 'Services',
    link: '/services',
    meta: '9 Disciplines',
    image: '/images/services/robotics-automation.webp',
  },
  {
    text: 'Projects',
    link: '/projects',
    meta: 'Portfolio',
    image: '/images/services/pcb-electronics.webp',
  },
  {
    text: 'Store',
    link: '/store',
    meta: 'Robotics Kits',
    image: '/images/services/3d-printing.jpg',
  },
  {
    text: 'College Projects',
    link: '/college-projects',
    meta: 'Academic',
    image: '/images/services/artificial-intelligence.webp',
  },
  {
    text: 'Blog & Insights',
    link: '/blog',
    meta: 'Articles',
    image: '/images/services/seo-services.webp',
  },
  {
    text: 'Contact',
    link: '/contact',
    meta: 'Let’s Talk',
    image: '/images/services/digital-marketing.webp',
  },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const activeIndex = useMemo(() => {
    if (!pathname || pathname === '/') return 0;
    const idx = DESKTOP_LINKS.findIndex(
      (item, i) => i > 0 && item.href && pathname.startsWith(item.href),
    );
    return idx >= 0 ? idx : 0;
  }, [pathname]);

  const drawerActiveIndex = useMemo(() => {
    if (!pathname || pathname === '/') return 0;
    const idx = DRAWER_ITEMS.findIndex(
      (item, i) => i > 0 && item.link && pathname.startsWith(item.link),
    );
    return idx >= 0 ? idx : undefined;
  }, [pathname]);

  const isDark = theme === 'dark';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Desktop — 1200px GooeyNav Center Pill Header */}
        <div
          className="hidden h-[80px] backdrop-blur-xl lg:block"
          style={{
            background: isDark ? 'rgba(2, 8, 7, 0.72)' : 'rgba(248, 252, 250, 0.84)',
          }}
        >
          <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-6">
            <Link
              href="/"
              aria-label="AstrumPropel Home"
              className="flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6A0]"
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
                style={{ color: isDark ? '#FFFFFF' : '#04241E' }}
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

        {/* Mobile / Tablet — Clean Compact Top Bar */}
        <div
          className="flex h-[70px] items-center justify-between px-4 backdrop-blur-xl sm:px-6 lg:hidden"
          style={{
            background: isDark ? 'rgba(2, 8, 7, 0.84)' : 'rgba(248, 252, 250, 0.9)',
          }}
        >
          <Link
            href="/"
            aria-label="AstrumPropel Home"
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
          >
            <span className="relative block h-8 w-8 overflow-hidden rounded-lg">
              <Image
                src="/images/astrumpropel-logo-green.png"
                alt="AstrumPropel Logo"
                fill
                sizes="32px"
                className="object-contain"
                priority
              />
            </span>
            <span
              className="font-display text-lg font-bold tracking-tight"
              style={{ color: isDark ? '#FFFFFF' : '#04241E' }}
            >
              Astrum<span className="text-[#00D6A0]">Propel</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-[40px] items-center gap-2 rounded-full border border-[#00D6A0]/35 px-4 text-sm font-semibold transition hover:border-[#00D6A0]"
              style={{
                background: isDark ? 'rgba(4, 21, 18, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                color: isDark ? '#FFFFFF' : '#04241E',
              }}
            >
              <FiMenu className="h-4 w-4 text-[#00D6A0]" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Spacious Full-Height Slide-Over FlowingMenu Sidebar Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col border-l border-[#00D6A0]/20 shadow-2xl"
              style={{
                backgroundColor: isDark ? '#020807' : '#F4F9F7',
                color: isDark ? '#FFFFFF' : '#04241E',
              }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#00D6A0]/15 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <span className="relative block h-8 w-8 overflow-hidden rounded-lg">
                    <Image
                      src="/images/astrumpropel-logo-green.png"
                      alt="AstrumPropel"
                      fill
                      sizes="32px"
                      className="object-contain"
                    />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold leading-none">
                      Astrum<span className="text-[#00D6A0]">Propel</span>
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.2em] text-[#00D6A0] uppercase">
                      Navigation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6A0]/30 text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#02110b]"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              {/* Spacious FlowingMenu Links */}
              <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
                <div className="h-full min-h-[520px]">
                  <FlowingMenu
                    items={DRAWER_ITEMS}
                    speed={58}
                    stretch={0.55}
                    magnet={0.22}
                    followCursor={0.35}
                    textColor={isDark ? '#FFFFFF' : '#04241E'}
                    bgColor={isDark ? '#020807' : '#F4F9F7'}
                    marqueeBgColor="#00D6A0"
                    marqueeTextColor="#02110b"
                    borderColor={isDark ? 'rgba(0, 214, 160, 0.16)' : 'rgba(4, 36, 30, 0.12)'}
                    align="left"
                    showIndex
                    showArrow
                    dimInactive
                    activeIndex={drawerActiveIndex}
                    onItemClick={(item, _idx, e) => {
                      if (item.link) {
                        e.preventDefault();
                        setDrawerOpen(false);
                        router.push(item.link);
                      }
                    }}
                  />
                </div>
              </div>

              {/* Drawer Footer CTA Strip */}
              <div className="flex items-center gap-3 border-t border-[#00D6A0]/15 px-6 py-5">
                <Link
                  href="/quote"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#00D6A0] px-5 py-3 text-sm font-semibold text-[#02110b] transition hover:bg-[#19e6b3]"
                >
                  <span>Request a Quote</span>
                  <FiArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://wa.me/916261478315?text=Hello%20AstrumPropel%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:brightness-110"
                >
                  <FaWhatsapp className="h-5 w-5" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
