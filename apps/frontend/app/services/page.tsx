import type { Metadata } from 'next';
import { getServices } from '@/lib/api';
import { ServicesSection } from '@/sections/ServicesSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { ContactSection } from '@/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore AstrumPropel services: IT Solutions, Robotics & Automation, PCB & Electronics, AI Development, Digital Marketing, 3D Printing, App & Web Development, and Business Support.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="pt-20">
      <ServicesSection services={services} />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
