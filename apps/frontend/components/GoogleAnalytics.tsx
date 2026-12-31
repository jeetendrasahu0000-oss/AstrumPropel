'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

const CONSENT_KEY = 'astrumpropel_cookie_consent';

export function GoogleAnalytics({ measurementId }: { measurementId?: string }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!measurementId || isAdmin) return;

    const applyConsent = () => {
      try {
        const accepted = window.localStorage.getItem(CONSENT_KEY) === 'accepted';
        if (typeof window.gtag === 'function') {
          window.gtag('consent', 'update', {
            analytics_storage: accepted ? 'granted' : 'denied',
          });
        }
      } catch {
        // ignore storage errors
      }
    };

    applyConsent();
    window.addEventListener('astrumpropel:cookie-consent', applyConsent);
    return () => window.removeEventListener('astrumpropel:cookie-consent', applyConsent);
  }, [measurementId, isAdmin]);

  useEffect(() => {
    if (!measurementId || isAdmin || !pathname) return;
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_title: document.title,
      });
    }
  }, [pathname, measurementId, isAdmin]);

  if (!measurementId || isAdmin) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var hasConsent = false;
          try { hasConsent = window.localStorage.getItem('${CONSENT_KEY}') === 'accepted'; } catch (e) {}
          gtag('consent', 'default', { analytics_storage: hasConsent ? 'granted' : 'denied' });
          gtag('js', new Date());
          gtag('config', '${measurementId}', { send_page_view: false });
          gtag('event', 'page_view', { page_path: window.location.pathname, page_title: document.title });
        `}
      </Script>
    </>
  );
}
