'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiCheckCircle, FiSearch, FiShoppingBag, FiTag, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/seo';

export interface StoreProductItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description?: string;
  features?: string[];
  price?: number | null;
  isCustomPrice?: boolean;
  currency?: string;
  imageUrl?: string;
  stockStatus?: 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK';
  featured?: boolean;
}

const CATEGORIES = [
  'All',
  'Robotics Kit',
  'Electronics',
  'PCB & Modules',
  'IoT & Sensors',
  '3D Printed',
  'College Project',
  'Accessories',
];

function formatPrice(item: StoreProductItem): string {
  if (item.isCustomPrice || item.price == null) return 'Custom Pricing';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: item.currency || 'INR',
    maximumFractionDigits: 0,
  }).format(item.price);
}

const STOCK_LABEL: Record<string, string> = {
  IN_STOCK: 'In Stock',
  MADE_TO_ORDER: 'Made to Order',
  OUT_OF_STOCK: 'Out of Stock',
};

export function StoreClient({ initialProducts }: { initialProducts: StoreProductItem[] }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [selected, setSelected] = useState<StoreProductItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    collegeOrCompany: '',
    quantity: 1,
    budgetOrNotes: '',
  });

  const filtered = useMemo(() => {
    const list = initialProducts.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER),
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [initialProducts, category, search, sortBy]);

  const openProduct = (item: StoreProductItem) => {
    setSelected(item);
    setSubmitted(false);
    setError('');
    setForm((prev) => ({ ...prev, quantity: 1 }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/store/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selected._id,
          productTitle: selected.title,
          customerName: form.customerName.trim(),
          customerEmail: form.customerEmail.trim(),
          customerPhone: form.customerPhone.trim(),
          collegeOrCompany: form.collegeOrCompany.trim(),
          quantity: Number(form.quantity) || 1,
          budgetOrNotes: form.budgetOrNotes.trim(),
          inquiryType: 'PRODUCT_PURCHASE',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.message || 'Unable to submit order inquiry right now.');
      }
      setSubmitted(true);
      setForm({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        collegeOrCompany: '',
        quantity: 1,
        budgetOrNotes: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807]'
                  : 'border-[#00D6A0]/20 bg-[#041512]/60 text-[#A5B8B1] hover:border-[#00D6A0]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center md:w-auto">
          <div className="relative w-full md:w-64">
            <FiSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B8B1]/60" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search kits, PCBs, modules..."
              className="w-full rounded-full border border-[#00D6A0]/20 bg-[#041512]/70 py-2 pr-4 pl-10 text-xs text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
          </div>
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'name')
            }
            className="rounded-full border border-[#00D6A0]/20 bg-[#041512]/70 px-4 py-2 text-xs text-white focus:border-[#00D6A0] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel mt-10 rounded-3xl border border-[#00D6A0]/20 p-10 text-center">
          <FiShoppingBag className="mx-auto h-10 w-10 text-[#00D6A0]" />
          <h2 className="font-display mt-4 text-xl font-semibold text-white">
            Catalog Updating Soon
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A5B8B1]">
            Products added from the AstrumPropel Admin Dashboard appear here live. Need a custom
            robotics kit, PCB, or college project hardware right now?
          </p>
          <a
            href="https://wa.me/916261478315?text=Hello%20AstrumPropel%2C%20I%20want%20to%20inquire%20about%20robotics%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1ebe5b]"
          >
            <FaWhatsapp className="h-4 w-4" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item._id}
              type="button"
              onClick={() => { window.location.href = `/store/${(item as StoreProductItem & { slug?: string }).slug || item._id}`; }}
              className="glass-panel group flex flex-col overflow-hidden rounded-3xl border border-[#00D6A0]/20 text-left transition duration-300 hover:-translate-y-1 hover:border-[#00D6A0]/55"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#041512]">
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#003F35]/30 text-[#00D6A0]">
                    <FiShoppingBag className="h-10 w-10 opacity-70" />
                  </div>
                )}
                <span className="absolute top-3 left-3 rounded-full border border-[#00D6A0]/35 bg-[#020807]/80 px-3 py-1 text-[11px] font-medium text-[#00D6A0] backdrop-blur-md">
                  {item.category}
                </span>
                {item.stockStatus && (
                  <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    {STOCK_LABEL[item.stockStatus] || item.stockStatus}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-white transition group-hover:text-[#00D6A0]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[#A5B8B1]">
                  {item.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#00D6A0]/15 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D6A0]">
                    <FiTag className="h-3.5 w-3.5" />
                    {formatPrice(item)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/store/${item.slug || item._id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-[#00D6A0]/25 px-3 py-1.5 text-xs font-medium text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-white"
                    >
                      <span>Details</span>
                      <FiArrowUpRight className="h-3 w-3" />
                    </Link>
                    <span className="rounded-full bg-[#00D6A0]/15 px-3.5 py-1.5 text-xs font-semibold text-[#00D6A0] transition group-hover:bg-[#00D6A0] group-hover:text-[#020807]">
                      Buy
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Product Purchase / Inquiry Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="glass-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#00D6A0]/35 bg-[#041512] p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#A5B8B1] transition hover:border-[#00D6A0] hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#00D6A0] uppercase">
              {selected.category}
            </p>
            <h2 className="font-display mt-1 pr-8 text-2xl font-semibold text-white">
              {selected.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#00D6A0]">{formatPrice(selected)}</p>
            {selected.description && (
              <p className="mt-3 text-xs leading-relaxed text-[#A5B8B1]">{selected.description}</p>
            )}

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#00D6A0]/35 bg-[#003F35]/35 p-6 text-center">
                <FiCheckCircle className="mx-auto h-10 w-10 text-[#00D6A0]" />
                <h3 className="mt-3 text-lg font-semibold text-white">Inquiry Received!</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5B8B1]">
                  Thank you! We received your purchase request for{' '}
                  <strong className="text-white">{selected.title}</strong>. Our team will connect
                  with you via email and phone shortly with final pricing and delivery details.
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-5 rounded-full bg-[#00D6A0] px-6 py-2 text-xs font-semibold text-[#020807]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                {error && (
                  <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                    {error}
                  </p>
                )}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <input
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    placeholder="Phone / WhatsApp *"
                    className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                  />
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <input
                    required
                    type="email"
                    value={form.customerEmail}
                    onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                  />
                  <input
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) || 1 })}
                    placeholder="Quantity"
                    className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                  />
                </div>
                <input
                  value={form.collegeOrCompany}
                  onChange={(e) => setForm({ ...form, collegeOrCompany: e.target.value })}
                  placeholder="College / Company Name (Optional)"
                  className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={form.budgetOrNotes}
                  onChange={(e) => setForm({ ...form, budgetOrNotes: e.target.value })}
                  placeholder="Customization needs, shipping city, or budget notes..."
                  className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#00D6A0] py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3] disabled:opacity-60"
                >
                  {submitting ? 'Submitting Request...' : 'Submit Order / Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
