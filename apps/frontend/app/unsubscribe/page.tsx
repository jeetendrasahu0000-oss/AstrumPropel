'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

function UnsubscribeContent() {
  const params = useSearchParams();
  const token = params.get('token') || '';
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Missing unsubscribe token.');
      return;
    }

    fetch(`${SITE_CONFIG.apiUrl}/newsletter/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (!res.ok) throw new Error(json?.message || 'Unable to unsubscribe.');
        setStatus('success');
        setMessage(json?.message || 'You have been unsubscribed from AstrumPropel newsletters.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Unable to process unsubscribe request.');
      });
  }, [token]);

  return (
    <div className="glass-panel w-full max-w-md rounded-3xl p-8 text-center">
      {status === 'loading' && (
        <p className="text-sm text-[#A5B8B1]">Updating your newsletter preferences...</p>
      )}
      {status === 'success' && (
        <>
          <FiCheckCircle className="mx-auto h-10 w-10 text-[#00D6A0]" />
          <h1 className="font-display mt-4 text-2xl font-semibold text-white">Unsubscribed</h1>
          <p className="mt-2 text-sm text-[#A5B8B1]">{message}</p>
        </>
      )}
      {status === 'error' && (
        <>
          <FiAlertCircle className="mx-auto h-10 w-10 text-red-400" />
          <h1 className="font-display mt-4 text-2xl font-semibold text-white">Link Invalid</h1>
          <p className="mt-2 text-sm text-[#A5B8B1]">{message}</p>
        </>
      )}
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]"
      >
        Return to AstrumPropel
      </Link>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#020807] px-5 pt-28 pb-16">
      <Suspense fallback={<p className="text-sm text-[#A5B8B1]">Loading...</p>}>
        <UnsubscribeContent />
      </Suspense>
    </section>
  );
}
