import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/seo';

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET() {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');
  let posts: Array<{ slug: string; title: string; excerpt: string; updatedAt?: string; publishedAt?: string }> = [];

  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/blog?limit=25`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data)) posts = json.data;
    }
  } catch {
    posts = [];
  }

  const entriesXml = posts
    .map(
      (post) => `
  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${baseUrl}/blog/${escapeXml(post.slug)}"/>
    <id>${baseUrl}/blog/${escapeXml(post.slug)}</id>
    <updated>${new Date(post.updatedAt || post.publishedAt || Date.now()).toISOString()}</updated>
    <summary>${escapeXml(post.excerpt || '')}</summary>
  </entry>`,
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(SITE_CONFIG.name)} Blog</title>
  <link href="${baseUrl}/atom.xml" rel="self"/>
  <link href="${baseUrl}/blog"/>
  <updated>${new Date().toISOString()}</updated>
  <id>${baseUrl}/blog</id>
  ${entriesXml}
</feed>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
  });
}
