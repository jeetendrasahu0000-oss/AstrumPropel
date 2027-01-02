import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { getProjectBySlug, getProjects } from '@/lib/api';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';
import { GlassCard } from '@/components/GlassCard';
import { ContactSection } from '@/sections/ContactSection';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Projects', url: `${SITE_CONFIG.url}/projects` },
    { name: project.title, url: `${SITE_CONFIG.url}/projects/${project.slug}` },
  ]);

  return (
    <div className="pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative bg-[#020807] pb-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-[#A5B8B1] transition hover:text-[#00D6A0]"
          >
            <FiArrowLeft className="h-4 w-4" />
            <span>Back to projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#00D6A0]/35 bg-[#003F35]/55 px-3.5 py-1 text-xs font-medium text-[#00D6A0]">
              {project.category}
            </span>
            {project.isDemo && (
              <span className="rounded-full border border-white/15 bg-[#041512] px-3 py-1 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
                Demo Showcase
              </span>
            )}
          </div>

          <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#A5B8B1]">{project.description}</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <GlassCard className="p-8" interactive={false}>
              <h2 className="font-display text-xl font-semibold text-white">The Challenge</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5B8B1]">{project.challenge}</p>
            </GlassCard>

            <GlassCard className="p-8" interactive={false}>
              <h2 className="font-display text-xl font-semibold text-white">Our Solution</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5B8B1]">{project.solution}</p>
            </GlassCard>
          </div>

          <div className="glass-panel mt-8 rounded-2xl p-8">
            <h2 className="font-display text-lg font-semibold text-white">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#00D6A0]/25 bg-[#003F35]/40 px-4 py-1.5 text-xs font-medium text-[#00D6A0]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <Link
                href="/quote"
                className="inline-flex items-center rounded-full bg-[#00D6A0] px-6 py-2.5 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
              >
                Request Similar Build &rarr;
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-[#00D6A0]/35 px-5 py-2.5 text-sm font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0]/10"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
