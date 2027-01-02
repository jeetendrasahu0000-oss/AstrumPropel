import type { Metadata } from 'next';
import { FiAward, FiCompass, FiCpu, FiLayers, FiShield } from 'react-icons/fi';
import { AboutHeroFilmstrip } from '@/components/AboutHeroFilmstrip';
import TechText from '@/components/TechText';
import { AboutSection } from '@/sections/AboutSection';
import { WhyChooseUsSection } from '@/sections/WhyChooseUsSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { ContactSection } from '@/sections/ContactSection';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about AstrumPropel — our mission, vision, core values, and engineering philosophy across IT, electronics, AI, and robotics.',
  alternates: { canonical: '/about' },
};

const CORE_VALUES = [
  {
    number: '01',
    title: 'Precision Engineering',
    description:
      'Clean architecture across software APIs, embedded firmware, PCB layouts, and mechanical CAD.',
    icon: FiCpu,
  },
  {
    number: '02',
    title: 'Practical Innovation',
    description:
      'Emerging technologies like AI and robotics applied where they create measurable real-world utility.',
    icon: FiLayers,
  },
  {
    number: '03',
    title: 'Transparent Collaboration',
    description:
      'Clear milestones, honest technical trade-offs, and maintainable handover documentation.',
    icon: FiShield,
  },
  {
    number: '04',
    title: 'Long-Term Thinking',
    description:
      'Scalable foundations built to grow with your business rather than requiring costly rewrites.',
    icon: FiCompass,
  },
  {
    number: '05',
    title: 'Ownership & Craft',
    description:
      'Every prototype, board revision, and deployment is treated with real engineering pride.',
    icon: FiAward,
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'About', url: `${SITE_CONFIG.url}/about` },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AboutHeroFilmstrip />
      <AboutSection compact={false} />

      {/* Core Values & Philosophy with Interactive TechText */}
      <section className="relative overflow-hidden border-t border-[#00D6A0]/15 bg-[#020807] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#007F6B]/12 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
              Core Values &amp; Philosophy
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
              How We Think About <span className="text-emerald-glow">Technology.</span>
            </h2>
          </div>

          {/* Interactive Blueprint TechText Wordmark */}
          <div className="mt-6 h-[170px] w-full text-white sm:h-[220px] lg:h-[260px]">
            <TechText
              text="Technology."
              fontFamily="Outfit, sans-serif"
              fontWeight={600}
              fontSize={150}
              color="currentColor"
              accentColor="#00D6A0"
              reveal="letter"
              dashLength={5}
              dashGap={3}
              specks={16}
              intro="metrics"
              introDuration={1.8}
              clickKick
              draggable
              guides
              sweep
              speed={0.9}
            />
          </div>

          {/* 5 Open Borderless Core Values Columns */}
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="group relative flex flex-col pt-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#00D6A0]/60 via-[#00D6A0]/15 to-transparent transition-all duration-300 group-hover:from-[#00D6A0]"
                  />
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00D6A0]/12 text-[#00D6A0] transition-all duration-300 group-hover:bg-[#00D6A0] group-hover:text-[#02110b] group-hover:shadow-[0_0_20px_rgba(0,214,160,0.35)]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-2xl font-light text-[#00D6A0]/30 transition-colors duration-300 group-hover:text-[#00D6A0]">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#00D6A0]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5B8B1]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
