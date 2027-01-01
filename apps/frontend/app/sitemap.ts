import type { MetadataRoute } from 'next';
import { DEFAULT_PROJECTS, DEFAULT_SERVICES } from '@/lib/data';
import { SITE_CONFIG } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services', '/services/seo-services',
    '/solutions',
    '/projects',
    '/store',
    '/college-projects',
    '/quote',
    '/how-we-work',
    '/blog',
    '/knowledge-base',
    '/faq',
    '/careers',
    
    '/contact',
    '/terms-and-conditions',
    '/privacy-policy',
    '/cookie-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/blog' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.85,
  }));

  let services = DEFAULT_SERVICES;
  let projects = DEFAULT_PROJECTS;
  let blogPosts: Array<{ slug: string; updatedAt?: string; publishedAt?: string }> = [];
  let categories: Array<{ slug: string }> = [];
  let pages: Array<{ slug: string; updatedAt?: string }> = [];
  let storeProducts: Array<{ slug: string; updatedAt?: string }> = [];

  try {
    const [svcRes, prjRes, blogRes, catRes, pagesRes, storeRes] = await Promise.allSettled([
      fetch(`${SITE_CONFIG.apiUrl}/services`, { next: { revalidate: 300 } }),
      fetch(`${SITE_CONFIG.apiUrl}/projects`, { next: { revalidate: 300 } }),
      fetch(`${SITE_CONFIG.apiUrl}/blog?limit=100`, { next: { revalidate: 300 } }),
      fetch(`${SITE_CONFIG.apiUrl}/blog/categories`, { next: { revalidate: 300 } }),
      fetch(`${SITE_CONFIG.apiUrl}/cms/pages`, { next: { revalidate: 300 } }),
      fetch(`${SITE_CONFIG.apiUrl}/store/products`, { next: { revalidate: 300 } }),
    ]);

    if (svcRes.status === 'fulfilled' && svcRes.value.ok) {
      const json = await svcRes.value.json();
      if (Array.isArray(json.data) && json.data.length > 0) services = json.data;
    }
    if (prjRes.status === 'fulfilled' && prjRes.value.ok) {
      const json = await prjRes.value.json();
      if (Array.isArray(json.data) && json.data.length > 0) projects = json.data;
    }
    if (blogRes.status === 'fulfilled' && blogRes.value.ok) {
      const json = await blogRes.value.json();
      if (Array.isArray(json.data)) blogPosts = json.data;
    }
    if (catRes.status === 'fulfilled' && catRes.value.ok) {
      const json = await catRes.value.json();
      if (Array.isArray(json.data)) categories = json.data;
    }
    if (pagesRes.status === 'fulfilled' && pagesRes.value.ok) {
      const json = await pagesRes.value.json();
      if (Array.isArray(json.data)) pages = json.data;
    }
    if (storeRes.status === 'fulfilled' && storeRes.value.ok) {
      const json = await storeRes.value.json();
      if (Array.isArray(json.data)) storeProducts = json.data;
    }
  } catch {
    // Graceful fallback when backend is unreachable during static build
  }

  const serviceRoutes: MetadataRoute.Sitemap = services.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((prj) => ({
    url: `${baseUrl}/projects/${prj.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/blog?category=${encodeURIComponent(cat.slug)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.65,
  }));

  const customPageRoutes: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: page.updatedAt ? new Date(page.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const storeProductRoutes: MetadataRoute.Sitemap = storeProducts.map((item) => ({
    url: `${baseUrl}/store/${encodeURIComponent(item.slug)}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...blogRoutes,
    ...categoryRoutes,
    ...customPageRoutes,
    ...storeProductRoutes,
  ];
}
