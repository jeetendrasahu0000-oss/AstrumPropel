import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Explore open opportunities in AI, robotics, electronics, and software engineering at AstrumPropel.',
  alternates: { canonical: '/careers' },
};

export default async function CareersPage() {
  let jobs: Array<{ _id: string; slug: string; title: string; department: string; location: string; employmentType: string; description: string }> = [];

  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/cms/careers`, { next: { revalidate: 60 } });
    if (res.ok) {
      const json = await res.json();
      jobs = Array.isArray(json.data) ? json.data : [];
    }
  } catch {
    jobs = [];
  }

  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">Join The Team</p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Build The Future At <span className="text-emerald-glow">AstrumPropel.</span>
        </h1>
        {jobs.length === 0 ? (
          <div className="glass-panel mt-10 rounded-2xl p-8 text-sm text-[#A5B8B1]">
            There are no open positions listed right now. Feel free to send a general introduction via our{' '}
            <Link href="/contact" className="text-[#00D6A0] underline">Contact page</Link>.
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {jobs.map((job) => (
              <div key={job._id} className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#00D6A0]">{job.department} &bull; {job.location}</span>
                  <span className="rounded-full border border-[#00D6A0]/30 px-3 py-0.5 text-[10px] text-[#00D6A0]">{job.employmentType}</span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-semibold text-white">{job.title}</h2>
                <p className="mt-2 text-sm text-[#A5B8B1]">{job.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
