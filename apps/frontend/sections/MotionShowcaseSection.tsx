'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import {
  ButtonToTick,
  DrawnUnderline,
  FloatingShapes,
  GrowingCard,
  ShrinkingHeadline,
  SoftShake,
  TabGlide,
} from '@/components/ui/MotionEffects';

const GALLERY_ITEMS = [
  {
    title: 'Robotics',
    desc: 'Autonomous systems & IoT prototypes',
    href: '/services/robotics',
    img: '/images/services/robotics.webp',
  },
  {
    title: 'PCB Design',
    desc: 'Multi-layer embedded hardware',
    href: '/services/pcb-design',
    img: '/images/services/pcb-design.webp',
  },
  {
    title: 'AI Systems',
    desc: 'Chatbots, vision & automation',
    href: '/services/artificial-intelligence',
    img: '/images/services/artificial-intelligence.webp',
  },
  {
    title: 'Web & App',
    desc: 'Next.js, SaaS & mobile platforms',
    href: '/services/web-development',
    img: '/images/services/web-development.webp',
  },
];

const DISCIPLINES = ['Hardware', 'Software', 'Growth'] as const;

const DISCIPLINE_COPY: Record<(typeof DISCIPLINES)[number], { title: string; detail: string; href: string }> = {
  Hardware: {
    title: 'From Breadboard to Production PCB',
    detail: 'Robotics prototyping, custom PCB fabrication support, IoT sensors, and 3D printed enclosures engineered together.',
    href: '/store',
  },
  Software: {
    title: 'Full-Stack Web, Mobile & AI Platforms',
    detail: 'Modern Next.js web apps, NestJS APIs, MongoDB architectures, custom CRMs, and intelligent AI chatbots.',
    href: '/services/web-development',
  },
  Growth: {
    title: 'Technical SEO & Performance Marketing',
    detail: 'Clean architecture, structured data, search visibility, and high-converting digital campaigns built to compound.',
    href: '/services/seo-services',
  },
};

export function MotionShowcaseSection() {
  const [activeTab, setActiveTab] = useState<(typeof DISCIPLINES)[number]>('Hardware');
  const [activePanel, setActivePanel] = useState(0);
  const [shakeCount, setShakeCount] = useState(0);

  const info = DISCIPLINE_COPY[activeTab];

  return (
    <section className="relative overflow-hidden border-t border-[#00D6A0]/15 bg-[#020807] py-14 sm:py-20 lg:py-24">
      {/* 7. Floating Geometric Shapes */}
      <FloatingShapes />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* 2. Shrinking Headline + 3. Drawn Underline */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
            Engineering Craft
          </p>
          <ShrinkingHeadline className="font-display mt-3 text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl">
            Built to <DrawnUnderline>Move</DrawnUnderline> With You.
          </ShrinkingHeadline>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A5B8B1]">
            Explore our core engineering disciplines — hardware, software, and organic growth —
            designed for clarity, speed, and real-world scale.
          </p>
        </div>

        {/* 5. Gallery Stretch (Desktop) / Clean 2x2 Grid (Mobile) + 8. Gray reveal */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:h-[320px] sm:gap-3.5">
          {GALLERY_ITEMS.map((item, idx) => {
            const expanded = activePanel === idx;
            return (
              <Link
                key={item.title}
                href={item.href}
                onMouseEnter={() => setActivePanel(idx)}
                onFocus={() => setActivePanel(idx)}
                className={`group relative h-[160px] overflow-hidden rounded-2xl border border-[#00D6A0]/25 bg-[#041512] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-full sm:rounded-3xl ${
                  expanded ? 'sm:flex-[3.2]' : 'sm:flex-1'
                }`}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, 40vw"
                  className={`object-cover object-center transition-all duration-700 ${
                    expanded
                      ? 'scale-105 grayscale-0'
                      : 'grayscale-0 sm:grayscale sm:contrast-110 sm:group-hover:grayscale-0'
                  }`}
                />
                {/* Explicit dark gradient scrim so text stays readable in both Light & Dark themes */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(2, 8, 7, 0.90) 0%, rgba(2, 8, 7, 0.30) 55%, rgba(2, 8, 7, 0) 100%)',
                  }}
                />
                <div className="absolute right-0 bottom-0 left-0 p-3.5 sm:p-5">
                  <h3
                    style={{ color: '#FFFFFF' }}
                    className="font-display text-sm font-semibold leading-tight sm:text-lg"
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{ color: '#D1E3DC' }}
                    className={`mt-1 text-[11px] leading-snug sm:text-xs ${
                      expanded ? 'block' : 'block sm:hidden'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 1. Growing Card + 6. Tab Glide + 4. Button to Tick + 5. Soft Shake */}
        <GrowingCard className="glass-panel mt-8 rounded-3xl border border-[#00D6A0]/25 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <TabGlide
                tabs={DISCIPLINES}
                active={activeTab}
                onChange={setActiveTab}
                layoutGroup="discipline-glide"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {info.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A5B8B1]">
                  {info.detail}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SoftShake trigger={shakeCount}>
                <ButtonToTick
                  label="Copy +91 62614 78315"
                  doneLabel="Number Copied"
                  onAction={() => {
                    setShakeCount((c) => c + 1);
                    if (typeof navigator !== 'undefined' && navigator.clipboard) {
                      navigator.clipboard.writeText('+91 62614 78315').catch(() => {});
                    }
                  }}
                />
              </SoftShake>
              <Link
                href={info.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00D6A0]/35 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
              >
                <span>Explore</span>
                <FiArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </GrowingCard>
      </div>
    </section>
  );
}
