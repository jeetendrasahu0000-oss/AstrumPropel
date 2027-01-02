import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiBookOpen, FiClock, FiRss } from 'react-icons/fi';
import { GlassCard } from '@/components/GlassCard';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SITE_CONFIG } from '@/lib/seo';

function blogFallbackImage(slug?: string, light = false): string {
  const folder = light ? 'services-light' : 'services';
  if (!slug) return `/images/${folder}/artificial-intelligence.webp`;
  if (slug.includes('robot')) return `/images/${folder}/robotics.webp`;
  if (slug.includes('pcb') || slug.includes('electron')) return `/images/${folder}/pcb-design.webp`;
  if (slug.includes('web')) return `/images/${folder}/web-development.webp`;
  if (slug.includes('app')) return `/images/${folder}/app-development.webp`;
  if (slug.includes('3d')) return `/images/${folder}/3d-printing.jpg`;
  if (slug.includes('market') || slug.includes('seo')) return `/images/${folder}/digital-marketing.webp`;
  if (slug.includes('business') || slug.includes('auto')) return `/images/${folder}/business-support.webp`;
  return `/images/${folder}/artificial-intelligence.webp`;
}

export const metadata: Metadata = {
  title: 'Blog — Insights That Propel Innovation',
  description:
    'Explore the latest ideas, technologies, tutorials, and innovations in AI, robotics, PCB design, web development, and business automation.',
  alternates: { canonical: '/blog' },
};

interface BlogListItem {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTimeMinutes?: number;
  publishedAt?: string;
  featured?: boolean;
  category?: { name: string; slug: string };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category || 'all';
  const searchQuery = sp.search || '';

  let posts: BlogListItem[] = [];
  let categories: Array<{ _id: string; name: string; slug: string }> = [];

  try {
    const qs = new URLSearchParams();
    if (activeCategory !== 'all') qs.set('category', activeCategory);
    if (searchQuery) qs.set('search', searchQuery);
    const [postsRes, catsRes] = await Promise.all([
      fetch(`${SITE_CONFIG.apiUrl}/blog?${qs.toString()}`, { next: { revalidate: 60 } }),
      fetch(`${SITE_CONFIG.apiUrl}/blog/categories`, { next: { revalidate: 300 } }),
    ]);
    if (postsRes.ok) {
      const json = await postsRes.json();
      posts = Array.isArray(json.data) ? json.data : [];
    }
    if (catsRes.ok) {
      const json = await catsRes.json();
      categories = Array.isArray(json.data) ? json.data : [];
    }
  } catch {
    posts = [];
  }

  return (
    <section className="relative min-h-screen bg-[#020807] pt-32 pb-24">
      <div
        aria-hidden="true"
        className="emerald-radial pointer-events-none absolute top-0 left-1/2 h-[420px] w-[820px] -translate-x-1/2 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              AstrumPropel Journal
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Insights That <span className="text-emerald-glow">Propel Innovation.</span>
            </h1>
            <p className="mt-4 text-base text-[#A5B8B1]">
              Explore the latest ideas, technologies and innovations shaping the future of business
              and technology.
            </p>
          </div>
          <a
            href="/feed.xml"
            className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/25 bg-[#041512] px-4 py-2 text-xs font-medium text-[#00D6A0] hover:border-[#00D6A0]"
          >
            <FiRss className="h-3.5 w-3.5" />
            <span>RSS Feed</span>
          </a>
        </div>

        {/* Search & Categories */}
        <form method="GET" action="/blog" className="mt-10 flex flex-wrap gap-3">
          <input
            type="search"
            name="search"
            defaultValue={searchQuery}
            placeholder="Search articles..."
            className="w-full max-w-sm rounded-full border border-[#00D6A0]/25 bg-[#041512]/80 px-5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3]"
          >
            Search
          </button>
        </form>

        {categories.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                activeCategory === 'all'
                  ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807]'
                  : 'border-[#00D6A0]/20 bg-[#041512]/60 text-[#A5B8B1] hover:text-white'
              }`}
            >
              All Topics
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/blog?category=${cat.slug}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat.slug
                    ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807]'
                    : 'border-[#00D6A0]/20 bg-[#041512]/60 text-[#A5B8B1] hover:text-white'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        {/* Articles Grid */}
        {posts.length === 0 ? (
          <div className="glass-panel mt-12 rounded-2xl p-10 text-center">
            <h2 className="font-display text-xl font-semibold text-white">
              Articles Coming Live From MongoDB CMS
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#A5B8B1]">
              Start your local MongoDB server, run <code className="text-[#00D6A0]">npm run db:seed</code>,
              and publish or manage articles directly from the Admin Blog CMS using the Tiptap
              rich-text editor.
            </p>
            <Link
              href="/admin"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]"
            >
              <span>Open Admin Blog CMS</span>
              <FiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          (() => {
            const featuredPost = posts.find((p) => p.featured) || posts[0];
            const readingList = posts.filter((p) => p._id !== featuredPost._id).slice(0, 4);
            const remainingPosts = posts.filter(
              (p) => p._id !== featuredPost._id && !readingList.some((r) => r._id === p._id),
            );

            return (
              <>
                {/* Blog 11-Inspired Featured Essay + Reading List */}
                <div className="mt-12 grid gap-6 lg:grid-cols-12">
                  {/* Left: Featured Essay */}
                  <div className="lg:col-span-7">
                    <Link href={`/blog/${featuredPost.slug}`} className="block h-full">
                      <SpotlightCard className="group flex h-full flex-col overflow-hidden">
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#041512]">
                          <Image
                            src={
                              featuredPost.featuredImage ||
                              blogFallbackImage(featuredPost.category?.slug, false)
                            }
                            alt={featuredPost.featuredImageAlt || featuredPost.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="logo-dark object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                          <Image
                            src={
                              featuredPost.featuredImage ||
                              blogFallbackImage(featuredPost.category?.slug, true)
                            }
                            alt={featuredPost.featuredImageAlt || featuredPost.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="logo-light object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute top-4 left-4 rounded-full bg-[#00D6A0] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#02110b] uppercase shadow-lg">
                            Featured Essay
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-6 sm:p-8">
                          <div className="flex flex-wrap items-center gap-3 text-xs">
                            <span className="font-semibold text-[#00D6A0]">
                              {featuredPost.category?.name || 'Technology'}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#A5B8B1]">
                              <FiClock className="h-3.5 w-3.5" />
                              {featuredPost.readingTimeMinutes || 4} min read
                            </span>
                          </div>
                          <h2 className="font-display mt-3 text-2xl leading-tight font-semibold text-white transition group-hover:text-[#00D6A0] sm:text-3xl">
                            {featuredPost.title}
                          </h2>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A5B8B1] sm:text-base">
                            {featuredPost.excerpt}
                          </p>
                          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#00D6A0] transition group-hover:text-white">
                            <span>Read Essay</span>
                            <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </SpotlightCard>
                    </Link>
                  </div>

                  {/* Right: Curated Reading List */}
                  <div className="flex flex-col lg:col-span-5">
                    <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
                        <FiBookOpen className="h-3.5 w-3.5" />
                        Reading List
                      </span>
                      <span className="font-mono text-[11px] text-[#A5B8B1]">
                        {String(readingList.length).padStart(2, '0')} articles
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-3">
                      {readingList.length > 0 ? (
                        readingList.map((post, idx) => (
                          <Link key={post._id} href={`/blog/${post.slug}`} className="block">
                            <SpotlightCard className="group flex items-center gap-4 p-3.5">
                              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#041512]">
                                <Image
                                  src={
                                    post.featuredImage ||
                                    blogFallbackImage(post.category?.slug, false)
                                  }
                                  alt={post.featuredImageAlt || post.title}
                                  fill
                                  sizes="96px"
                                  loading="lazy"
                                  className="logo-dark object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                />
                                <Image
                                  src={
                                    post.featuredImage ||
                                    blogFallbackImage(post.category?.slug, true)
                                  }
                                  alt={post.featuredImageAlt || post.title}
                                  fill
                                  sizes="96px"
                                  loading="lazy"
                                  className="logo-light object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 text-[11px]">
                                  <span className="font-mono font-semibold text-[#00D6A0]">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="truncate text-[#A5B8B1]">
                                    {post.category?.name || 'Technology'}
                                  </span>
                                  <span className="ml-auto shrink-0 text-[#A5B8B1]/80">
                                    {post.readingTimeMinutes || 3}m
                                  </span>
                                </div>
                                <h3 className="font-display mt-1 line-clamp-2 text-sm font-semibold leading-snug text-white transition group-hover:text-[#00D6A0]">
                                  {post.title}
                                </h3>
                              </div>
                              <FiArrowUpRight className="h-4 w-4 shrink-0 text-[#00D6A0]/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D6A0]" />
                            </SpotlightCard>
                          </Link>
                        ))
                      ) : (
                        <SpotlightCard className="p-6 text-sm text-[#A5B8B1]">
                          More essays will appear here as you publish articles from the Admin Blog
                          CMS.
                        </SpotlightCard>
                      )}
                    </div>
                  </div>
                </div>

                {/* Remaining Articles Grid */}
                {remainingPosts.length > 0 && (
                  <div className="mt-14">
                    <h2 className="font-display mb-6 text-xl font-semibold text-white sm:text-2xl">
                      More From The <span className="text-emerald-glow">Journal.</span>
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {remainingPosts.map((post) => (
                        <Link key={post._id} href={`/blog/${post.slug}`} className="block h-full">
                          <GlassCard className="group flex h-full flex-col overflow-hidden">
                            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#041512]">
                              <Image
                                src={
                                  post.featuredImage ||
                                  blogFallbackImage(post.category?.slug, false)
                                }
                                alt={post.featuredImageAlt || post.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                loading="lazy"
                                className="logo-dark object-cover object-center transition-transform duration-500 group-hover:scale-105"
                              />
                              <Image
                                src={
                                  post.featuredImage ||
                                  blogFallbackImage(post.category?.slug, true)
                                }
                                alt={post.featuredImageAlt || post.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                loading="lazy"
                                className="logo-light object-cover object-center transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                              <div className="flex items-center justify-between gap-2 text-xs text-[#00D6A0]">
                                <span>{post.category?.name || 'Technology'}</span>
                                <span className="inline-flex items-center gap-1 text-[#A5B8B1]">
                                  <FiClock className="h-3.5 w-3.5" />
                                  {post.readingTimeMinutes || 3} min read
                                </span>
                              </div>
                              <h3 className="font-display mt-3 text-xl font-semibold text-white transition group-hover:text-[#00D6A0]">
                                {post.title}
                              </h3>
                              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A5B8B1]">
                                {post.excerpt}
                              </p>
                              <div className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-sm font-medium text-[#00D6A0] transition group-hover:text-white">
                                <span>Read More</span>
                                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                            </div>
                          </GlassCard>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            );
          })()
        )}
      </div>
    </section>
  );
}
