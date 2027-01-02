import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { GlassCard } from '@/components/GlassCard';
import { ServiceIcon } from '@/components/ServiceIcon';
import { ContactSection } from '@/sections/ContactSection';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'Integrated technology solutions by AstrumPropel combining AI, robotics, PCB hardware, full-stack software, and digital growth.',
  alternates: { canonical: '/solutions' },
};

const SOLUTIONS = [
  {
    iconKey: 'brain',
    title: 'Intelligent Automation Suites',
    description:
      'Combine custom AI models, workflow automation, and web dashboards to eliminate repetitive manual operations across teams.',
    href: '/services/artificial-intelligence',
  },
  {
    iconKey: 'robot',
    title: 'Connected Robotics & IoT',
    description:
      'End-to-end embedded firmware, custom sensor PCBs, 3D-printed enclosures, and real-time cloud telemetry consoles.',
    href: '/services/robotics',
  },
  {
    iconKey: 'code',
    title: 'Startup Product Engineering',
    description:
      'Go from concept to launch with responsive Next.js web platforms, mobile apps, NestJS APIs, and scalable PostgreSQL architecture.',
    href: '/services/web-development',
  },
  {
    iconKey: 'trending',
    title: 'Digital Growth & Brand Systems',
    description:
      'Technical SEO, structured web architecture, performance marketing, and cohesive brand identity built for visibility.',
    href: '/services/digital-marketing',
  },
];

export default function SolutionsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Solutions', url: `${SITE_CONFIG.url}/solutions` },
  ]);

  return (
    <div className="pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative bg-[#020807] pb-20">
        <div
          aria-hidden="true"
          className="emerald-radial pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 opacity-60"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Integrated Solutions
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Where Hardware, Software &amp;{' '}
              <span className="text-emerald-glow">Intelligence Converge.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A5B8B1]">
              Many ambitious products cross multiple disciplines. AstrumPropel unites them under
              one engineering roof so your systems work seamlessly together.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SOLUTIONS.map((sol) => (
              <GlassCard key={sol.title} className="group p-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/55 text-[#00D6A0]">
                  <ServiceIcon iconKey={sol.iconKey} className="h-6 w-6" />
                </div>
                <h2 className="font-display mt-6 text-2xl font-semibold text-white">{sol.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A5B8B1]">{sol.description}</p>
                <Link
                  href={sol.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#00D6A0] transition group-hover:text-white"
                >
                  <span>Explore capability</span>
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
