import type { Metadata } from 'next';
import Link from 'next/link';
import { FiCpu, FiCode, FiFileText, FiTool } from 'react-icons/fi';
import { CollegeProjectForm } from '@/components/CollegeProjectForm';
import { SITE_CONFIG, buildBreadcrumbJsonLd, buildServiceJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Engineering College Project Support',
  description:
    'End-to-end engineering college project support for B.Tech, M.Tech, and Diploma students — Robotics, IoT, PCB Design, AI/ML, 3D Printing, and Software with full guidance.',
  alternates: { canonical: '/college-projects' },
};

const HIGHLIGHTS = [
  {
    icon: FiCpu,
    title: 'Hardware & Robotics Builds',
    desc: 'Working prototypes using Arduino, ESP32, Raspberry Pi, sensors, motors, and custom PCBs.',
  },
  {
    icon: FiCode,
    title: 'Source Code & AI Models',
    desc: 'Clean, documented firmware, Python/AI models, web dashboards, and mobile apps.',
  },
  {
    icon: FiTool,
    title: '3D Printed Enclosures',
    desc: 'Custom CAD modeling and rapid 3D printed chassis, mounts, and product housings.',
  },
  {
    icon: FiFileText,
    title: 'Documentation & Viva Prep',
    desc: 'Architecture diagrams, circuit schematics, project reports, and 1-on-1 explanation sessions.',
  },
];

export default function CollegeProjectsPage() {
  const serviceJsonLd = buildServiceJsonLd(
    'Engineering College Project Support',
    'End-to-end B.Tech, M.Tech, and Diploma capstone project support in Robotics, IoT, PCB Design, AI/ML, 3D Printing, and Software Development.',
    'college-projects',
  );
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'College Projects', url: `${SITE_CONFIG.url}/college-projects` },
  ]);

  return (
    <section className="min-h-screen bg-[#020807] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
            Student Innovation
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Engineering College{' '}
            <span className="text-emerald-glow">Project Support.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
            From minor builds to final-year B.Tech, M.Tech, and Diploma capstone projects —
            AstrumPropel helps engineering students design, build, test, and present real-world
            robotics, electronics, AI, and software projects.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-panel rounded-2xl border border-[#00D6A0]/20 p-5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00D6A0]/15 text-[#00D6A0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5B8B1]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/store"
              className="inline-flex items-center rounded-full border border-[#00D6A0]/35 px-5 py-2.5 text-xs font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#020807]"
            >
              Browse Ready Robotics Kits &amp; Store &rarr;
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <CollegeProjectForm />
        </div>
      </div>
    </section>
  );
}
