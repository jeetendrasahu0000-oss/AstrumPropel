'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import { ThemeToggle } from '@/components/ThemeToggle';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/projects', label: 'Projects' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const SERVICE_LINKS = [{label:'All Services',href:'/services'},{label:'IT Solutions',href:'/services/it-solutions'},{label:'Robotics & Automation',href:'/services/robotics-automation'},{label:'PCB & Electronics',href:'/services/electronics-pcb-design'},{label:'Artificial Intelligence',href:'/services/artificial-intelligence'},{label:'Digital Marketing',href:'/services/digital-marketing'},{label:'3D Printing',href:'/services/3d-printing'},{label:'App Development',href:'/services/app-development'},{label:'Web Development',href:'/services/web-development'},{label:'Business Support',href:'/solutions'}]; const MORE_LINKS = [{label:'Integrated Solutions',href:'/solutions'},{label:'Projects Portfolio',href:'/projects'},{label:'Robotics Store',href:'/store'},{label:'College Projects',href:'/college-projects'},{label:'Customer Portal',href:'/portal'},{label:'Blog & Insights',href:'/blog'},{label:'Knowledge Base',href:'/knowledge-base'},{label:'FAQ',href:'/faq'},{label:'RSS Feed',href:'/feed.xml'},{label:'Atom Feed',href:'/atom.xml'}]; export function Navbar() { const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-3 right-3 left-3 sm:top-4 sm:right-5 sm:left-5 z-50 rounded-full border border-white/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.32),rgba(255,255,255,0.10)_42%,rgba(0,214,160,0.16)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(255,255,255,0.14),inset_1px_0_0_rgba(255,255,255,0.18),0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 ${
        scrolled ? 'bg-[linear-gradient(135deg,rgba(255,255,255,0.42),rgba(255,255,255,0.14)_42%,rgba(0,214,160,0.22)_100%)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[65px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 focus:outline-none">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/astrumpropel-logo.png"
              alt="AstrumPropel Logo"
              fill
              sizes="32px"
              className="logo-dark object-contain"
              priority
            />
            <Image
              src="/images/astrumpropel-logo-green.png"
              alt="AstrumPropel Logo"
              fill
              sizes="32px"
              className="logo-light object-contain"
              priority
            />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            Astrum<span className="text-[#00D6A0]">Propel</span>
          </span>
        </Link>

        {/* Desktop Nav — Clean Borderless */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-[42px] items-center gap-0.5 px-1.5 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active ? 'text-emerald-700 dark:text-white' : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A5B8B1] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#00D6A0]/35 bg-[#003F35]/60"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {(['Services','More'] as const).map((menu) => (<div key={menu} className="relative hidden lg:block" onMouseEnter={() => setOpenMenu(menu)} onMouseLeave={() => setOpenMenu(null)}><button type="button" aria-haspopup="menu" aria-expanded={openMenu === menu} onClick={() => setOpenMenu(openMenu === menu ? null : menu)} className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-900/5 hover:text-neutral-950 dark:text-neutral-200 dark:hover:bg-white/10 dark:hover:text-white">{menu} <FiChevronDown className={`h-4 w-4 transition ${openMenu === menu ? 'rotate-180' : ''}`} /></button>{openMenu === menu && (<div role="menu" className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-foreground/10 bg-white p-2 shadow-xl dark:bg-neutral-900">{(menu === 'Services' ? SERVICE_LINKS : MORE_LINKS).map((item) => (<Link key={item.href + item.label} href={item.href} role="menuitem" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-emerald-50 hover:text-emerald-800 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:hover:text-white">{item.label}</Link>))}</div>)}</div>))} {/* Desktop CTA + Theme Toggle */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex h-[40px] items-center gap-2 rounded-full border border-[#00D6A0]/50 bg-[#003F35]/55 px-4 text-[13px] font-medium text-white shadow-[0_0_24px_rgba(0,214,160,0.16)] backdrop-blur-md transition-all duration-300 hover:border-[#00D6A0] hover:bg-[#007F6B]/55 hover:shadow-[0_0_32px_rgba(0,214,160,0.32)]"
          >
            <span>Let&apos;s Talk</span>
            <FiArrowUpRight className="h-3.5 w-3.5 text-[#00D6A0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D6A0]/25 bg-[#041512]/70 text-white backdrop-blur-md transition hover:border-[#00D6A0]/60"
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[65px] right-4 left-4 overflow-hidden rounded-2xl border border-[#00D6A0]/20 bg-[#041512]/95 p-4 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]'
                        : 'text-[#A5B8B1] hover:bg-[#003F35]/30 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00D6A0] px-4 py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#00f0b4]"
              >
                <span>Let&apos;s Talk</span>
                <FiArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
