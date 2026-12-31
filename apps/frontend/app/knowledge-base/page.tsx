import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Knowledge Base',
  description: 'Search AstrumPropel guides, technical FAQs, and client documentation.',
  alternates: { canonical: '/knowledge-base' },
};

export default async function KnowledgeBasePage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const sp = await searchParams;
  const search = sp.search || '';
  let articles: Array<{ _id: string; slug: string; title: string; category: string; content: string }> = [];

  try {
    const res = await fetch(
      `${SITE_CONFIG.apiUrl}/enterprise/kb${search ? `?search=${encodeURIComponent(search)}` : ''}`,
      { next: { revalidate: 60 } },
    );
    if (res.ok) {
      const json = await res.json();
      articles = Array.isArray(json.data) ? json.data : [];
    }
  } catch {
    articles = [];
  }

  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">Help Center</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Knowledge <span className="text-emerald-glow">Base.</span>
        </h1>
        <form method="GET" action="/knowledge-base" className="mt-8 flex flex-wrap gap-3">
          <input name="search" defaultValue={search} placeholder="Search guides & FAQs..." className="w-full max-w-md rounded-full border border-[#00D6A0]/25 bg-[#041512] px-5 py-2.5 text-sm text-white" />
          <button type="submit" className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]">Search</button>
        </form>

        {articles.length === 0 ? (
          <div className="glass-panel mt-10 rounded-2xl p-8 text-sm text-[#A5B8B1]">
            No published Knowledge Base articles match your query yet. Need assistance?{' '}
            <Link href="/portal" className="text-[#00D6A0] underline">Open a Support Ticket</Link>.
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {articles.map((a) => (
              <div key={a._id} className="glass-panel rounded-2xl p-6">
                <span className="text-[11px] font-semibold text-[#00D6A0] uppercase">{a.category}</span>
                <h2 className="font-display mt-1 text-xl font-semibold text-white">{a.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A5B8B1]">{a.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
