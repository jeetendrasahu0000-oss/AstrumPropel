'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiSearch } from 'react-icons/fi';
import { GlassCard } from '@/components/GlassCard';
import LiquidDrag from '@/components/LiquidDrag';
import { PROJECT_CATEGORIES, ProjectItem } from '@/lib/data';

const PROJECT_IMAGES: Record<string, string> = {
  'Digital Marketing':
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'App Development':
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
  'Robotics & Automation':
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
  'PCB & Electronics':
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  'IT Solutions':
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  'Artificial Intelligence':
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
};

const projectImage = (project: ProjectItem) =>
  (project as ProjectItem & { imageUrl?: string }).imageUrl ||
  PROJECT_IMAGES[project.category] ||
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80';

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const q = searchQuery.trim().toLowerCase();
  const filtered = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.summary.toLowerCase().includes(q) ||
      project.technologies.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="relative border-t border-[#00D6A0]/12 bg-[#041512]/50 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Our Work
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Innovation <span className="text-emerald-glow">In Action.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-[#A5B8B1]">
              Explore reference architectures and demonstration projects illustrating our technical
              capabilities across AI, robotics, electronics, web, mobile, and 3D prototyping.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#00D6A0] transition hover:text-white"
          >
            <span>Explore full portfolio</span>
            <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive WebGL2 Liquid Drag Showcase */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#00D6A0]/25 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
          <div className="h-[340px] sm:h-[440px] lg:h-[540px]">
            <LiquidDrag
              initialIndex={0}
              duration={0.85}
              dragSensitivity={1}
              distortion={1}
              dispersion={1}
              shine={1}
              titleSize={0.88}
              imageSize={1.18}
              rotateImages={false}
              fontFamily="Outfit, system-ui, sans-serif"
              fontWeight={600}
              maxDpr={2}
              draggable
              keyboard
              showArrows
              loop
              ariaLabel="Featured engineering showcase"
            />
          </div>
        </div>

        {/* Search + Category Filters */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition ${
                    active
                      ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807] shadow-[0_0_20px_rgba(0,214,160,0.3)]'
                      : 'border-[#00D6A0]/20 bg-[#020807]/60 text-[#A5B8B1] hover:border-[#00D6A0]/50 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <div className="relative w-full lg:w-64">
            <FiSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B8B1]/60" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-full border border-[#00D6A0]/20 bg-[#020807]/70 py-2 pr-4 pl-10 text-xs text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                <GlassCard className="group flex h-full flex-col p-6">
                  {/* Realistic project image banner */}
                  <div className="relative mb-5 flex h-40 items-end overflow-hidden rounded-xl border border-[#00D6A0]/20 bg-gradient-to-br from-[#003F35]/65 via-[#041512] to-[#020807] p-4">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-cover bg-center opacity-100 transition duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage:
                          `linear-gradient(to top, rgba(2,16,13,0.65), transparent 60%), url(${projectImage(project)})`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-15"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(0,214,160,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,214,160,0.4) 1px, transparent 1px)',
                        backgroundSize: '26px 26px',
                      }}
                    />
                    <div className="relative flex w-full items-center justify-between gap-2">
                      <span className="rounded-full border border-[#00D6A0]/35 bg-[#020807]/75 px-3 py-1 text-[11px] font-medium text-[#00D6A0] backdrop-blur-md">
                        {project.category}
                      </span>
                      {project.isDemo && (
                        <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/80 uppercase">
                          Demo Showcase
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white transition group-hover:text-[#00D6A0]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A5B8B1]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#020807]/70 px-2.5 py-1 text-[11px] text-[#A5B8B1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`} aria-label={`View case study: ${project.title}`}
                    className="mt-6 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-sm font-medium text-[#00D6A0] transition hover:text-white"
                  >
                    <span>View Case Study</span>
                    <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
