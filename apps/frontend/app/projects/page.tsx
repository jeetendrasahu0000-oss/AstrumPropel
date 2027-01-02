import type { Metadata } from 'next';
import { getProjects } from '@/lib/api';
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
      <ProjectsSection projects={projects} />
      <ContactSection />
    </div>
  );
}
