import type { Metadata } from 'next';
import { getProjects, getServices } from '@/lib/api';
import { HeroSection } from '@/sections/HeroSection';
import { TrustedMarqueeSection } from '@/sections/TrustedMarqueeSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { AboutSection } from '@/sections/AboutSection';
import { MotionShowcaseSection } from '@/sections/MotionShowcaseSection';
import { WhyChooseUsSection } from '@/sections/WhyChooseUsSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { ContactSection } from '@/sections/ContactSection';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);

  return (
    <>
      <HeroSection />
      <TrustedMarqueeSection />
      <ServicesSection services={services} />
      <AboutSection compact />
      <MotionShowcaseSection />
      <WhyChooseUsSection />
      <ProjectsSection projects={projects} />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
