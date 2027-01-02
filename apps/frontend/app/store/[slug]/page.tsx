import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const revalidate = 60;

type Product = {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  shortDescription?: string;
  description?: string;
  details?: string;
  price?: number | null;
  isCustomPrice?: boolean;
  isCustomPricing?: boolean;
  stockStatus?: string;
  imageUrl?: string;
  images?: string[];
};

const FALLBACK = [
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80',
];

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/store/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.data || data.products || [];
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug || p._id === slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const canonicalPath = `/store/${product.slug || product._id}`;
  const description =
    product.shortDescription ||
    product.description ||
    `${product.title} — ${product.category} available from AstrumPropel Robotics & Electronics Store.`;

  return {
    title: product.title,
    description: description.slice(0, 160),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${product.title} | ${SITE_CONFIG.name}`,
      description: description.slice(0, 160),
      url: `${SITE_CONFIG.url}${canonicalPath}`,
      type: 'website',
      ...(product.imageUrl ? { images: [{ url: product.imageUrl, alt: product.title }] } : {}),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug || p._id === slug);
  if (!product) notFound();

  const isCustom = Boolean(product.isCustomPrice || product.isCustomPricing || product.price == null);
  const canonicalUrl = `${SITE_CONFIG.url}/store/${product.slug || product._id}`;

  const related = products
    .filter((p) => p._id !== product._id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  const gallery = Array.from(
    new Set(
      [product.imageUrl, ...(product.images || []), ...related.map((p) => p.imageUrl), ...FALLBACK].filter(
        Boolean,
      ) as string[],
    ),
  ).slice(0, 5);
  while (gallery.length < 3) gallery.push(FALLBACK[gallery.length]);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description:
      product.shortDescription || product.description || `${product.title} from AstrumPropel.`,
    category: product.category,
    url: canonicalUrl,
    ...(product.imageUrl ? { image: [product.imageUrl] } : {}),
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.name,
    },
    ...(isCustom
      ? {}
      : {
          offers: {
            '@type': 'Offer',
            url: canonicalUrl,
            priceCurrency: 'INR',
            price: product.price,
            availability:
              product.stockStatus === 'OUT_OF_STOCK'
                ? 'https://schema.org/OutOfStock'
                : 'https://schema.org/InStock',
          },
        }),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Robotics Store', url: `${SITE_CONFIG.url}/store` },
    { name: product.title, url: canonicalUrl },
  ]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Link href="/store" className="text-sm text-foreground/70 hover:underline">
        ← Back to Robotics Store
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <section aria-label="Product image gallery">
          <div className="overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={gallery[0]}
              alt={product.title}
              decoding="async"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3">
            {gallery.map((src, i) => (
              <a
                key={src + i}
                href={src}
                target="_blank"
                rel="noreferrer"
                className="overflow-hidden rounded-2xl border border-foreground/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${product.title} view ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </a>
            ))}
          </div>
        </section>

        <section>
          <p className="text-sm font-medium tracking-wide text-foreground/60 uppercase">
            {product.category}
          </p>
          <h1 className="mt-2 text-4xl font-bold">{product.title}</h1>
          <p className="mt-4 text-lg text-foreground/75">
            {product.shortDescription || product.description}
          </p>
          <p className="mt-6 text-3xl font-bold">
            {isCustom ? 'Price on enquiry' : `₹${product.price!.toLocaleString('en-IN')}`}
          </p>
          <p className="mt-2 text-sm text-foreground/60">{product.stockStatus || 'In Stock'}</p>
          {(product.details || product.description) && (
            <div className="mt-8 whitespace-pre-line rounded-3xl border border-foreground/10 p-6 text-foreground/80">
              {product.details || product.description}
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?product=${encodeURIComponent(product.title)}`}
              className="rounded-full bg-foreground px-6 py-3 font-medium text-background"
            >
              Enquire / Order
            </Link>
            <Link
              href="/college-projects"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium"
            >
              College Project Support
            </Link>
            <Link
              href="/store"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium"
            >
              View all products
            </Link>
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item._id}
                href={`/store/${item.slug || item._id}`}
                className="overflow-hidden rounded-3xl border border-foreground/10 bg-background"
              >
                {item.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                )}
                <div className="p-5">
                  <p className="text-xs tracking-wide text-foreground/55 uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-2 font-bold">
                    {item.isCustomPrice || item.isCustomPricing || item.price == null
                      ? 'Price on enquiry'
                      : `₹${item.price.toLocaleString('en-IN')}`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
