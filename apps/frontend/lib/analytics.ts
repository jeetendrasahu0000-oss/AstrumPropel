'use client';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname.startsWith('/admin')) return;
  if (typeof window.gtag !== 'function') return;

  try {
    window.gtag('event', eventName, params || {});
  } catch {
    // Never break user interactions for analytics errors
  }
}
