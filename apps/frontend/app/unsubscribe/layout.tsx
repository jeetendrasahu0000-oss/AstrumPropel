import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Unsubscribe from Newsletter',
  description: 'Manage your AstrumPropel newsletter subscription preferences.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function UnsubscribeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
