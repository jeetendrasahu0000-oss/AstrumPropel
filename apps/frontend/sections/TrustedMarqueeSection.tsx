'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiPause, FiPlay, FiPlus, FiCornerRightDown } from 'react-icons/fi';

export interface MarqueeLogo {
  name: string;
  imageUrl?: string;
  subtitle?: string;
}

const DEFAULT_ITEMS: MarqueeLogo[] = [
  { name: 'ARTIFICIAL INTELLIGENCE', subtitle: 'ML & Vision' },
  { name: 'robotics', subtitle: 'Automation' },
  { name: 'PCB Electronics', subtitle: 'Multi-Layer' },
  { name: 'NEXT.JS', subtitle: 'Full-Stack' },
  { name: 'cloud systems', subtitle: 'Infrastructure' },
  { name: '3D PRINTING', subtitle: 'Prototyping' },
  { name: 'mobile apps', subtitle: 'iOS & Android' },
  { name: 'DIGITAL GROWTH', subtitle: 'SEO & Ads' },
];

export function TrustedMarqueeSection({
  title = "Trusted by Brands Building What's Next",
  logos,
}: {
  title?: string;
  logos?: MarqueeLogo[];
}) {
  const [paused, setPaused] = useState(false);
  const items = logos && logos.length > 0 ? logos : DEFAULT_ITEMS;
  const track = [...items, ...items];

  return (
    <section
      aria-label={title}
      className="relative overflow-hidden border-y border-white/10 bg-[#020807] py-7"
    >
      {/* Top Bar: "+ Title" on left, Pause/Play circle + arrow on right */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-6 sm:px-8">
        <div className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-white/90">
          <FiPlus className="h-4 w-4 text-[#00D6A0]" />
          <span>{title}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play scrolling marquee' : 'Pause scrolling marquee'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
          >
            {paused ? <FiPlay className="ml-0.5 h-3.5 w-3.5" /> : <FiPause className="h-3.5 w-3.5" />}
          </button>
          <a
            href="#services"
            aria-label="Scroll to services"
            className="text-white/55 transition hover:text-[#00D6A0]"
          >
            <FiCornerRightDown className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 bottom-0 left-0 z-10 w-20 bg-gradient-to-r from-[#020807] to-transparent sm:w-36"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-0 bottom-0 z-10 w-20 bg-gradient-to-l from-[#020807] to-transparent sm:w-36"
      />

      {/* Open, borderless monochrome editorial scrolling track */}
      <div
        style={{ animationPlayState: paused ? 'paused' : 'running' }}
        className="animate-marquee items-center gap-16 px-8 py-4 sm:gap-24"
      >
        {track.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="group flex shrink-0 items-center gap-3 opacity-55 transition duration-300 hover:opacity-100"
          >
            {item.imageUrl ? (
              <div className="relative h-9 w-28 grayscale transition group-hover:grayscale-0">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center leading-none">
                <span
                  className={`font-display whitespace-nowrap text-xl tracking-tight text-white/95 transition group-hover:text-[#00D6A0] sm:text-2xl ${
                    idx % 2 === 0 ? 'font-bold uppercase tracking-[0.06em]' : 'font-light lowercase tracking-wide'
                  }`}
                >
                  {item.name}
                </span>
                {item.subtitle && (
                  <span className="mt-1 text-[9px] tracking-[0.26em] text-[#A5B8B1]/70 uppercase">
                    {item.subtitle}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
