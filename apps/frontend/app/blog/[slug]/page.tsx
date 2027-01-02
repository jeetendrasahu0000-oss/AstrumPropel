import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiClock, FiCalendar, FiArrowUpRight } from 'react-icons/fi';
import { BlogCommentForm } from '@/components/BlogCommentForm';
import { BlogShareButtons } from '@/components/BlogShareButtons';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd, SITE_CONFIG } from '@/lib/seo';

interface BlogPostDetail {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTimeMinutes?: number;
  publishedAt?: string;
  updatedAt?: string;
  category?: { name: string; slug: string };
  author?: { name: string; role?: string; bio?: string };
  comments?: Array<{ _id: string; name: string; content: string; createdAt: string }>;
  related?: Array<{
    slug: string;
    title: string;
    excerpt: string;
    featuredImage?: string;
    featuredImageAlt?: string;
    readingTimeMinutes?: number;
  }>;
  seo?: { metaTitle?: string; metaDescription?: string; canonicalUrl?: string; ogImage?: string };
}

function fallbackBlogImg(slug?: string, light = false): string {
  const folder = light ? 'services-light' : 'services';
  if (!slug) return `/images/${folder}/artificial-intelligence.webp`;
  if (slug.includes('robot')) return `/images/${folder}/robotics.webp`;
  if (slug.includes('pcb') || slug.includes('electron')) return `/images/${folder}/pcb-design.webp`;
  if (slug.includes('web')) return `/images/${folder}/web-development.webp`;
  if (slug.includes('app')) return `/images/${folder}/app-development.webp`;
  if (slug.includes('3d')) return `/images/${folder}/3d-printing.jpg`;
  if (slug.includes('market') || slug.includes('seo')) return `/images/${folder}/digital-marketing.webp`;
  return `/images/${folder}/artificial-intelligence.webp`;
}

async function fetchPost(slug: string): Promise<BlogPostDetail | null> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/blog/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost(slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    alternates: { canonical: post.seo?.canonicalUrl || `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      ...(post.seo?.ogImage || post.featuredImage
        ? { images: [post.seo?.ogImage || post.featuredImage!] }
        : {}),
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchPost(slug);
  if (!post) notFound();

  const articleLd = buildBlogPostingJsonLd({
    title: post.title,
    excerpt: post.excerpt,
    slug: post.slug,
    featuredImage: post.featuredImage,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    authorName: post.author?.name,
  });

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Blog', url: `${SITE_CONFIG.url}/blog` },
    { name: post.title, url: `${SITE_CONFIG.url}/blog/${post.slug}` },
  ]);

  // Also grab latest published articles if same-category related list is empty
  let sidebarPosts = post.related || [];
  if (sidebarPosts.length === 0) {
    try {
      const latestRes = await fetch(`${SITE_CONFIG.apiUrl}/blog?limit=4`, { next: { revalidate: 60 } });
      if (latestRes.ok) {
        const json = await latestRes.json();
        sidebarPosts = (Array.isArray(json.data) ? json.data : []).filter(
          (item: { slug: string }) => item.slug !== post.slug,
        );
      }
    } catch {
      sidebarPosts = [];
    }
  }

  return (
    <article className="min-h-screen bg-[#020807] pt-28 pb-24">
      <ReadingProgressBar readingTimeMinutes={post.readingTimeMinutes || 5} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#A5B8B1] hover:text-[#00D6A0]"
        >
          <FiArrowLeft className="h-4 w-4" />
          <span>Back to Blog</span>
        </Link>

        {/* Responsive 2-column layout: Sidebar on Desktop, Below Article on Mobile */}
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          {/* MAIN ARTICLE */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A5B8B1]">
              {post.category && (
                <span className="rounded-full border border-[#00D6A0]/35 bg-[#003F35]/50 px-3 py-1 font-medium text-[#00D6A0]">
                  {post.category.name}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <FiClock className="h-3.5 w-3.5 text-[#00D6A0]" />
                {post.readingTimeMinutes || 3} min read
              </span>
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="h-3.5 w-3.5 text-[#00D6A0]" />
                  {new Date(post.publishedAt).toLocaleDateString()}
                </span>
              )}
            </div>

            <h1 className="font-display mt-5 text-3xl leading-tight font-semibold text-white sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#A5B8B1]">{post.excerpt}</p>

            {/* Featured Article Hero Image */}
            <div className="glass-panel relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl">
              <Image
                src={post.featuredImage || fallbackBlogImg(post.category?.slug, false)}
                alt={post.featuredImageAlt || post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="logo-dark object-cover object-center"
              />
              <Image
                src={post.featuredImage || fallbackBlogImg(post.category?.slug, true)}
                alt={post.featuredImageAlt || post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="logo-light object-cover object-center"
              />
            </div>

            {post.author && (
              <div className="mt-6 border-y border-white/10 py-4 text-sm">
                <p className="font-semibold text-white">{post.author.name}</p>
                {post.author.role && <p className="text-xs text-[#00D6A0]">{post.author.role}</p>}
              </div>
            )}

            <div
              className="prose mt-10 max-w-none leading-relaxed text-[#A5B8B1] prose-headings:font-display prose-headings:text-white prose-a:text-[#00D6A0] prose-strong:text-white prose-blockquote:border-[#00D6A0]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <BlogShareButtons url={`${SITE_CONFIG.url}/blog/${post.slug}`} title={post.title} />

            {/* Comments */}
            <div className="mt-14 border-t border-white/10 pt-10">
              <h2 className="font-display text-2xl font-semibold text-white">
                Comments ({post.comments?.length || 0})
              </h2>
              {post.comments && post.comments.length > 0 && (
                <div className="mt-5 space-y-4">
                  {post.comments.map((c, idx) => {
                    const name = (c.name || 'Guest').trim();
                    const parts = name.split(/\s+/).filter(Boolean);
                    const initials = (
                      parts.length >= 2
                        ? `${parts[0][0]}${parts[parts.length - 1][0]}`
                        : name.slice(0, 2)
                    ).toUpperCase();
                    const palette = [
                      'from-emerald-500 to-teal-700 text-white',
                      'from-teal-500 to-cyan-700 text-white',
                      'from-emerald-600 to-green-800 text-white',
                      'from-cyan-600 to-emerald-700 text-white',
                    ];
                    const avatarClass = palette[(name.charCodeAt(0) + idx) % palette.length];

                    return (
                      <div key={c._id} className="glass-panel flex items-start gap-3.5 rounded-2xl p-4 sm:p-5">
                        <div
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold shadow-md ring-2 ring-[#00D6A0]/25 ${avatarClass}`}
                        >
                          {initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-white">{name}</p>
                            {c.createdAt && (
                              <span className="text-[11px] text-[#A5B8B1]/75">
                                • {new Date(c.createdAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#A5B8B1]">{c.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <BlogCommentForm postId={post._id} />
            </div>
          </div>

          {/* RIGHT SIDEBAR (Desktop Sticky) / BELOW ARTICLE (Mobile) */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[92px] space-y-6">
              <div className="glass-panel rounded-3xl p-6">
                <h2 className="font-display text-lg font-semibold text-white">
                  Relevant Articles
                </h2>
                <p className="mt-1 text-xs text-[#A5B8B1]">
                  Continue exploring insights from AstrumPropel.
                </p>

                {sidebarPosts.length === 0 ? (
                  <p className="mt-5 text-xs text-[#A5B8B1]">
                    More articles coming soon.
                  </p>
                ) : (
                  <div className="mt-5 space-y-4">
                    {sidebarPosts.slice(0, 4).map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="group flex gap-3.5 rounded-2xl border border-white/10 p-3 transition hover:border-[#00D6A0]/45"
                      >
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#041512]">
                          <Image
                            src={rel.featuredImage || fallbackBlogImg(rel.slug, false)}
                            alt={rel.featuredImageAlt || rel.title}
                            fill
                            sizes="80px"
                            className="logo-dark object-cover"
                          />
                          <Image
                            src={rel.featuredImage || fallbackBlogImg(rel.slug, true)}
                            alt={rel.featuredImageAlt || rel.title}
                            fill
                            sizes="80px"
                            className="logo-light object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-2 text-xs font-semibold text-white transition group-hover:text-[#00D6A0]">
                            {rel.title}
                          </h3>
                          <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#A5B8B1]">
                            <span>{rel.readingTimeMinutes || 3} min read</span>
                            <FiArrowUpRight className="h-3 w-3 text-[#00D6A0]" />
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  href="/blog"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#00D6A0]/35 py-2.5 text-xs font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#020807]"
                >
                  <span>View All Articles</span>
                  <FiArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
