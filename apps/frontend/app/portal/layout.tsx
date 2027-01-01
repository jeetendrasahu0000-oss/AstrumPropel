import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Portal',
  description: 'AstrumPropel client portal for support tickets, appointments, and project updates.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
