import type { Metadata } from 'next';
import Link from 'next/link';
import { StoreClient, StoreProductItem } from '@/components/StoreClient';
import { SITE_CONFIG, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Robotics & Electronics Store',
  description:
    'Shop robotics kits, PCB modules, IoT sensors, 3D printed parts, and custom engineering hardware from AstrumPropel. Request custom quotes and direct delivery.',
  alternates: { canonical: '/store' },
};

async function fetchStoreProducts(): Promise<StoreProductItem[]> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/store/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export default async function StorePage() {
  const products = await fetchStoreProducts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Robotics Store', url: `${SITE_CONFIG.url}/store` },
  ]);

  return (
    <section className="min-h-screen bg-[#020807] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
              Hardware &amp; Kits
            </p>
            <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Robotics &amp; Electronics <span className="text-emerald-glow">Store.</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#A5B8B1]">
              Ready-to-ship robotics kits, custom PCBs, IoT modules, and 3D printed components.
              Click any item to submit your order inquiry — our team confirms pricing and delivery
              directly via email and phone.
            </p>
          </div>
          <Link
            href="/college-projects"
            className="inline-flex w-fit items-center rounded-full border border-[#00D6A0]/35 bg-[#041512]/70 px-5 py-2.5 text-xs font-semibold text-[#00D6A0] transition hover:bg-[#00D6A0] hover:text-[#020807]"
          >
            Need a College Project? &rarr;
          </Link>
        </div>

        <div className="mt-10">
          <StoreClient initialProducts={products} />
        </div>
      </div>
    </section>
  );
}
