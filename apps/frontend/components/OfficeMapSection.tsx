'use client';

import { useState } from 'react';
import { FiMapPin, FiArrowUpRight, FiPhone } from 'react-icons/fi';

interface Office {
  id: string;
  city: string;
  area: string;
  query: string;
  phone: string;
  tag: string;
}

const OFFICES: Office[] = [
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    area: 'Electronic City, Bengaluru, Karnataka',
    query: 'Electronic City, Bengaluru, Karnataka',
    phone: '+91 62614 78315',
    tag: 'Tech Hub',
  },
  {
    id: 'indore',
    city: 'Indore',
    area: 'Bhawarkua, Indore, Madhya Pradesh',
    query: 'Bhawarkua, Indore, Madhya Pradesh',
    phone: '+91 74151 45429',
    tag: 'Operations',
  },
  {
    id: 'noida',
    city: 'Delhi NCR (Noida)',
    area: 'Gaur City Mall, Greater Noida West',
    query: 'Gaur City Mall, Greater Noida West',
    phone: '+91 62614 78315',
    tag: 'Regional Office',
  },
];

export function OfficeMapSection() {
  const [active, setActive] = useState<Office>(OFFICES[0]);
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(active.query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(active.query)}`;

  return (
    <section className="relative border-t border-white/10 bg-[#020807] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Find Us On Map
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Our Presence Across <span className="text-emerald-glow">India.</span>
            </h2>
          </div>
          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#00D6A0] transition hover:text-white"
          >
            <span>Open {active.city} in Google Maps</span>
            <FiArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Office Selector Cards */}
          <div className="space-y-4 lg:col-span-4">
            {OFFICES.map((office) => {
              const selected = active.id === office.id;
              return (
                <button
                  key={office.id}
                  type="button"
                  onClick={() => setActive(office)}
                  className={`glass-panel w-full rounded-2xl border p-5 text-left transition ${
                    selected
                      ? 'border-[#00D6A0] ring-1 ring-[#00D6A0]/40'
                      : 'border-[#00D6A0]/15 hover:border-[#00D6A0]/45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          selected
                            ? 'bg-[#00D6A0] text-[#020807]'
                            : 'border border-[#00D6A0]/25 bg-[#003F35]/40 text-[#00D6A0]'
                        }`}
                      >
                        <FiMapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          {office.city}
                        </h3>
                        <p className="text-[10px] font-semibold tracking-widest text-[#00D6A0] uppercase">
                          {office.tag}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#A5B8B1]">{office.area}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#A5B8B1]">
                    <FiPhone className="h-3 w-3 text-[#00D6A0]" />
                    <span>{office.phone}</span>
                  </p>
                </button>
              );
            })}
          </div>

          {/* Embedded Google Map Frame */}
          <div className="lg:col-span-8">
            <div className="glass-panel relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#00D6A0]/25 p-2 sm:h-[460px]">
              <iframe
                key={active.id}
                title={`AstrumPropel ${active.city} Office Map`}
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full rounded-[1.25rem] border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
