import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/seo';

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');
  let posts: Array<{ slug: string; title: string; excerpt: string; publishedAt?: string }> = [];

  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/blog?limit=25`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data)) posts = json.data;
    }
  } catch {
    posts = [];
  }

  const itemsXml = posts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${baseUrl}/blog/${escapeXml(post.slug)}</link>
      <guid isPermaLink="true">${baseUrl}/blog/${escapeXml(post.slug)}</guid>
      <description>${escapeXml(post.excerpt || '')}</description>
      <pubDate>${new Date(post.publishedAt || Date.now()).toUTCString()}</pubDate>
    </item>`,
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)} Blog</title>
    <link>${baseUrl}/blog</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-us</language>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
