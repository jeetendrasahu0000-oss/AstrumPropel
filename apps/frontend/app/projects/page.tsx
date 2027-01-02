import type { Metadata } from 'next';
import { getProjects } from '@/lib/api';
import FlexCarousel from '@/components/FlexCarousel';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { ContactSection } from '@/sections/ContactSection';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore AstrumPropel demonstration projects and reference architectures across AI, robotics, PCB electronics, web, mobile, and 3D printing.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Projects', url: `${SITE_CONFIG.url}/projects` },
  ]);

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-[#00D6A0]/12 pt-8 pb-6 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
            Interactive Engineering Gallery
          </p>
          <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Capabilities <span className="text-emerald-glow">In Motion.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A5B8B1]">
            Drag, swipe, or click any discipline to focus in on our robotics, PCB electronics, AI,
            software, and growth engineering capabilities.
          </p>
        </div>
        <div className="relative mt-4 h-[340px] w-full sm:h-[440px] lg:h-[520px]">
          <FlexCarousel
            preset="liquid"
            intro="rise"
            fit="landscape"
            cardHeight={0.56}
            gap={16}
            radius={14}
            squeeze={0.2}
            focusOnClick
            captions
            captureWheel={false}
            autoplay
            interval={4.5}
          />
        </div>
      </section>
      <ProjectsSection projects={projects} />
      <ContactSection />
    </div>
  );
}
