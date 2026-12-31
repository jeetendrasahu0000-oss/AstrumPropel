import type { Metadata } from 'next';
import { ContactSection } from '@/sections/ContactSection';
import { OfficeMapSection } from '@/components/OfficeMapSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start your next IT, AI, robotics, PCB, electronics, web, mobile, or 3D printing project with AstrumPropel across Bengaluru, Indore, and Noida.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pt-[65px]">
      <ContactSection />
      <OfficeMapSection />
    </div>
  );
}
