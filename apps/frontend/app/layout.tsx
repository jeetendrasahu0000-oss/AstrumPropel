import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { PublicShell } from '@/components/PublicShell';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { SITE_CONFIG, buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/seo';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#020807',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'AstrumPropel',
    'IT Services Company',
    'AI Development Company',
    'Robotics Solutions',
    'PCB Design Services',
    'Electronics Development',
    'Web Development Services',
    'App Development Company',
    '3D Printing Services',
    'Digital Marketing Services',
    'Business Automation Solutions',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: '/images/astrumpropel-brand-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'AstrumPropel — IT, Electronics, AI & Robotics',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ['/images/astrumpropel-brand-banner.jpg'],
  },
  icons: {
    icon: '/images/astrumpropel-icon.png',
    apple: '/images/astrumpropel-icon.png',
  },
  manifest: '/manifest.webmanifest',
  verification: {
    ...(SITE_CONFIG.googleVerification ? { google: SITE_CONFIG.googleVerification } : {}),
    ...(SITE_CONFIG.bingVerification ? { other: { 'msvalidate.01': SITE_CONFIG.bingVerification } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();
  const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  return (
    <html lang="en" data-theme="light" className={outfit.variable}>
      <body className="font-sans bg-[#020807] text-white min-h-screen flex flex-col">
        <GoogleAnalytics measurementId={ga4Id} />
        {/* Global SVG Liquid Distortion Filter */}
        <svg className="hidden" aria-hidden="true">
          <defs>
            <filter id="liquid-glass">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.018"
                numOctaves="2"
                seed="4"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="6"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />

        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
