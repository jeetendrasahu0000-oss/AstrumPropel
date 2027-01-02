import type { Metadata } from 'next';
import { getServices } from '@/lib/api';
import { ServicesSection } from '@/sections/ServicesSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { ContactSection } from '@/sections/ContactSection';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore AstrumPropel services: IT Solutions, Robotics & Automation, PCB & Electronics, AI Development, Digital Marketing, 3D Printing, App & Web Development, and Business Support.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const services = await getServices();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Services', url: `${SITE_CONFIG.url}/services` },
  ]);

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServicesSection services={services} />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
