import type { Metadata } from 'next';
import { getProjects } from '@/lib/api';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { ContactSection } from '@/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore AstrumPropel demonstration projects and reference architectures across AI, robotics, PCB electronics, web, mobile, and 3D printing.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="pt-20">
      <ProjectsSection projects={projects} />
      <ContactSection />
    </div>
  );
}
