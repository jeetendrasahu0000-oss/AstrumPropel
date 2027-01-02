const DEFAULT_API_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://astrumpropel-backend.onrender.com/api'
    : 'http://localhost:4000/api';

function normalizeApiUrl(rawUrl?: string): string {
  const base = (rawUrl || DEFAULT_API_URL).trim().replace(/\/+$/, '');
  return base.endsWith('/api') ? base : `${base}/api`;
}

export const SITE_CONFIG = {
  name: 'Astrum Propel',
  tagline: 'Engineering Tomorrow. Empowering Innovation.',
  description:
    'IT, Electronics, Robotics, Artificial Intelligence, Software Development and Digital Business Solutions.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://astrumpropel.com').replace(/\/+$/, ''),
  apiUrl: normalizeApiUrl(process.env.NEXT_PUBLIC_API_URL),
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'contact@astrumpropel.com',
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || '+91 62614 78315, +91 74151 45429',
  phones: ['+91 62614 78315', '+91 74151 45429'],
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    'Indore (Bhawarkua) • Bengaluru (Electronic City) • Bhopal (MP) • Chhatarpur (MP) • Noida (Gaur City Mall, Delhi NCR)',
  locations: [
    'Indore',
    'Bengaluru',
    'Bhopal (MP)',
    'Chhatarpur (MP)',
    'Noida',
  ],
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'ndbPu_VnenHlULMP6WM_ugPKEuaPyOUxcvhJMvobSmU',
  bingVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || 'BD6AC8DFF93BFB3A5933760C650B55A1',
  socials: {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || 'https://www.instagram.com/astrum.propel/',
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/company/astrum-propel/',
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || 'https://www.facebook.com/profile.php?id=61585741092206',
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || 'https://www.youtube.com/@AstrumPropel',
    x: process.env.NEXT_PUBLIC_SOCIAL_X || 'https://x.com/astrumpropel',
  },
};

export function buildOrganizationJsonLd() {
  const sameAs = Object.values(SITE_CONFIG.socials).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/astrumpropel-logo.png`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    ...(SITE_CONFIG.phone ? { telephone: SITE_CONFIG.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.url}/blog?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildServiceJsonLd(title: string, description: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    url: `${SITE_CONFIG.url}/services/${slug}`,
  };
}

export function buildBlogPostingJsonLd(post: {
  title: string;
  excerpt: string;
  slug: string;
  featuredImage?: string;
  publishedAt?: string;
  updatedAt?: string;
  authorName?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    ...(post.featuredImage ? { image: post.featuredImage } : {}),
    datePublished: post.publishedAt || new Date().toISOString(),
    dateModified: post.updatedAt || post.publishedAt || new Date().toISOString(),
    author: {
      '@type': 'Organization',
      name: post.authorName || SITE_CONFIG.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/images/astrumpropel-logo.png`,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// GEO/AEO entity profiles: included in Organization sameAs via Object.values(SITE_CONFIG.socials).
Object.assign(SITE_CONFIG.socials, {
  substack: 'https://astrumpropel.substack.com',
  wordpress: 'https://astrumpropel.wordpress.com',
});
