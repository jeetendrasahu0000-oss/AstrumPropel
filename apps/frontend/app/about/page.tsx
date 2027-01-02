import type { Metadata } from 'next';
import { AboutHeroFilmstrip } from '@/components/AboutHeroFilmstrip';
import { AboutSection } from '@/sections/AboutSection';
import { WhyChooseUsSection } from '@/sections/WhyChooseUsSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { GlassCard } from '@/components/GlassCard';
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
    title: 'Precision Engineering',
    description: 'Clean architecture across software APIs, embedded firmware, PCB layouts, and mechanical CAD.',
  },
  {
    title: 'Practical Innovation',
    description: 'Emerging technologies like AI and robotics applied where they create measurable real-world utility.',
  },
  {
    title: 'Transparent Collaboration',
    description: 'Clear milestones, honest technical trade-offs, and maintainable handover documentation.',
  },
  {
    title: 'Long-Term Thinking',
    description: 'Scalable foundations built to grow with your business rather than requiring costly rewrites.',
  },
  {
    title: 'Ownership & Craft',
    description: 'Every prototype, board revision, and deployment is treated with real engineering pride.',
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

      <section className="bg-[#020807] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Core Values &amp; Philosophy
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
              How We Think About <span className="text-emerald-glow">Technology.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <GlassCard key={val.title} className="p-6">
                <h3 className="font-display text-lg font-semibold text-white">{val.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5B8B1]">{val.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
