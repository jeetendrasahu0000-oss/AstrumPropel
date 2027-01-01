'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiBookOpen,
  FiBox,
  FiBriefcase,
  FiChevronDown,
  FiCode,
  FiCpu,
  FiFolder,
  FiGrid,
  FiHelpCircle,
  FiLayers,
  FiMenu,
  FiMonitor,
  FiSearch,
  FiShoppingBag,
  FiTrendingUp,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { RiRobot2Line } from 'react-icons/ri';
import { HiOutlineAcademicCap } from 'react-icons/hi2';
import type { IconType } from 'react-icons';
import { ThemeToggle } from '@/components/ThemeToggle';

interface DropdownItem {
  label: string;
  href: string;
  icon: IconType;
  description: string;
}

const SERVICE_LINKS: DropdownItem[] = [
  {
    label: 'All Services',
    href: '/services',
    icon: FiGrid,
    description: 'Explore our full capability suite',
  },
  {
    label: 'IT Solutions',
    href: '/services/it-solutions',
    icon: FiMonitor,
    description: 'Cloud, infrastructure & consulting',
  },
  {
    label: 'Robotics & Automation',
    href: '/services/robotics',
    icon: RiRobot2Line,
    description: 'Industrial bots, IoT & prototypes',
  },
  {
    label: 'PCB & Electronics',
    href: '/services/pcb-design',
    icon: FiCpu,
    description: 'Circuit design & embedded boards',
  },
  {
    label: 'Artificial Intelligence',
    href: '/services/artificial-intelligence',
    icon: FiLayers,
    description: 'ML models, vision & automation',
  },
  {
    label: 'Digital Marketing',
    href: '/services/digital-marketing',
    icon: FiTrendingUp,
    description: 'SEO, ads, branding & growth',
  },
  {
    label: 'SEO Services',
    href: '/services/seo-services',
    icon: FiSearch,
    description: 'Technical, local & organic SEO',
  },
  {
    label: '3D Printing',
    href: '/services/3d-printing',
    icon: FiBox,
    description: 'CAD modeling & rapid prototyping',
  },
  {
    label: 'App & Web Development',
    href: '/services/web-development',
    icon: FiCode,
    description: 'Web apps, SaaS & mobile builds',
  },
  {
    label: 'Business Support',
    href: '/services/business-support',
    icon: FiBriefcase,
    description: 'Startup & digital transformation',
  },
];

const EXPLORE_LINKS: DropdownItem[] = [
  {
    label: 'Integrated Solutions',
    href: '/solutions',
    icon: FiLayers,
    description: 'End-to-end engineering stacks',
  },
  {
    label: 'Projects Portfolio',
    href: '/projects',
    icon: FiFolder,
    description: 'Case studies & live builds',
  },
  {
    label: 'Robotics Store',
    href: '/store',
    icon: FiShoppingBag,
    description: 'Kits, PCBs & custom hardware',
  },
  {
    label: 'College Projects',
    href: '/college-projects',
    icon: HiOutlineAcademicCap,
    description: 'B.Tech, M.Tech & Diploma support',
  },
  {
    label: 'Knowledge Base',
    href: '/knowledge-base',
    icon: FiBookOpen,
    description: 'Docs & technical answers',
  },
  {
    label: 'FAQ',
    href: '/faq',
    icon: FiHelpCircle,
    description: 'Common questions answered',
  },
  {
    label: 'Customer Portal',
    href: '/portal',
    icon: FiUser,
    description: 'Tickets, status & appointments',
  },
];

type DropdownKey = 'services' | 'explore' | null;

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const isExploreActive = EXPLORE_LINKS.some((item) => isActive(item.href));

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 right-0 left-0 z-50 h-[76px] border-b transition-all duration-300 sm:h-[84px] ${
        scrolled
          ? 'border-slate-200/80 bg-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl'
          : 'border-slate-200/60 bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* AstrumPropel Logo */}
        <Link
          href="/"
          aria-label="AstrumPropel Home"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 rounded-lg"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/astrumpropel-logo-green.png"
              alt="AstrumPropel Logo"
              fill
              sizes="36px"
              className="object-contain"
              priority
            />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Astrum<span className="text-emerald-600">Propel</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              isActive('/')
                ? 'bg-emerald-50 text-emerald-600'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              isActive('/about')
                ? 'bg-emerald-50 text-emerald-600'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'services'}
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                isActive('/services') || openMenu === 'services'
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <span>Services</span>
              <FiChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === 'services' ? 'rotate-180 text-emerald-600' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'services' && (
                <motion.div
                  role="menu"
                  aria-label="Services menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute top-full left-0 z-50 mt-2.5 w-[310px] rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.14)]"
                >
                  {SERVICE_LINKS.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                          active ? 'bg-emerald-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[14px] font-semibold leading-tight ${
                              active ? 'text-emerald-600' : 'text-slate-900 group-hover:text-emerald-600'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block truncate text-[12px] text-slate-500">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Explore Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('explore')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'explore'}
              onClick={() => setOpenMenu(openMenu === 'explore' ? null : 'explore')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                isExploreActive || openMenu === 'explore'
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <span>Explore</span>
              <FiChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === 'explore' ? 'rotate-180 text-emerald-600' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'explore' && (
                <motion.div
                  role="menu"
                  aria-label="Explore menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute top-full right-0 z-50 mt-2.5 w-[310px] rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.14)]"
                >
                  {EXPLORE_LINKS.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                          active ? 'bg-emerald-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[14px] font-semibold leading-tight ${
                              active ? 'text-emerald-600' : 'text-slate-900 group-hover:text-emerald-600'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block truncate text-[12px] text-slate-500">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/blog"
            className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              isActive('/blog')
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            Blog
          </Link>
        </nav>

        {/* Desktop Right Actions — Single Contact CTA */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <span>Contact</span>
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-50"
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Expandable Services & Explore Accordions */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[76px] z-40 max-h-[calc(100vh-76px)] overflow-y-auto border-t border-slate-200 bg-white p-4 shadow-2xl sm:top-[84px] lg:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col gap-1">
              <Link
                href="/"
                className={`rounded-xl px-4 py-3 text-[15px] font-semibold ${
                  isActive('/') ? 'bg-emerald-50 text-emerald-600' : 'text-slate-900 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`rounded-xl px-4 py-3 text-[15px] font-semibold ${
                  isActive('/about')
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'text-slate-900 hover:bg-slate-50'
                }`}
              >
                About
              </Link>

              {/* Services Accordion */}
              <div className="rounded-xl border border-slate-200/80">
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'services'}
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                  }
                  className="flex w-full items-center justify-between px-4 py-3 text-[15px] font-semibold text-slate-900"
                >
                  <span>Services</span>
                  <FiChevronDown
                    className={`h-4.5 w-4.5 text-emerald-600 transition-transform ${
                      mobileAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'services' && (
                  <div className="space-y-1 border-t border-slate-100 p-2">
                    {SERVICE_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Explore Accordion */}
              <div className="rounded-xl border border-slate-200/80">
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'explore'}
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'explore' ? null : 'explore')
                  }
                  className="flex w-full items-center justify-between px-4 py-3 text-[15px] font-semibold text-slate-900"
                >
                  <span>Explore</span>
                  <FiChevronDown
                    className={`h-4.5 w-4.5 text-emerald-600 transition-transform ${
                      mobileAccordion === 'explore' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'explore' && (
                  <div className="space-y-1 border-t border-slate-100 p-2">
                    {EXPLORE_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                className={`rounded-xl px-4 py-3 text-[15px] font-semibold ${
                  isActive('/blog')
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-900 hover:bg-slate-50'
                }`}
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <span>Contact</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
