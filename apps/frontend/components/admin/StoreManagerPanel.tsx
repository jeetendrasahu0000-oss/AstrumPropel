'use client';

import { useCallback, useEffect, useState } from 'react';
import { FiEdit2, FiEye, FiPlus, FiShoppingBag, FiTrash2, FiX } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo'; import { ActionMenu } from './ActionMenu';

interface StoreProduct {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description?: string;
  price?: number | null;
  isCustomPrice?: boolean;
  imageUrl?: string;
  stockStatus: 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK';
  published: boolean;
  featured: boolean;
}

interface StoreInquiry {
  _id: string;
  productTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  collegeOrCompany?: string;
  quantity: number;
  budgetOrNotes?: string;
  inquiryType: 'PRODUCT_PURCHASE' | 'COLLEGE_PROJECT';
  status: 'NEW' | 'CONTACTED' | 'QUOTED' | 'COMPLETED' | 'CANCELLED';
  createdAt?: string;
}

const CATEGORIES = [
  'Robotics Kit',
  'Electronics',
  'PCB & Modules',
  'IoT & Sensors',
  '3D Printed',
  'College Project',
  'Accessories',
];

export function StoreManagerPanel({ token }: { token: string }) {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [inquiries, setInquiries] = useState<StoreInquiry[]>([]);
  const [subTab, setSubTab] = useState<'products' | 'inquiries'>('products');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const [form, setForm] = useState({
    title: '',
    slug: '',
    category: 'Robotics Kit',
    shortDescription: '',
    description: '',
    price: '',
    isCustomPrice: false,
    imageUrl: '',
    stockStatus: 'IN_STOCK' as 'IN_STOCK' | 'MADE_TO_ORDER' | 'OUT_OF_STOCK',
    published: true,
    featured: false,
  });

  const authFetch = useCallback(
    (path: string, init?: RequestInit) =>
      fetch(`${SITE_CONFIG.apiUrl}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(init?.headers || {}),
        },
      }),
    [token],
  );

  const loadData = useCallback(async () => {
    try {
      const [pRes, iRes] = await Promise.all([
        authFetch('/admin/store/products'),
        authFetch('/admin/store/inquiries'),
      ]);
      if (pRes.ok) {
        const json = await pRes.json();
        setProducts(Array.isArray(json.data) ? json.data : []);
      }
      if (iRes.ok) {
        const json = await iRes.json();
        setInquiries(Array.isArray(json.data) ? json.data : []);
      }
    } catch {
      // handled silently
    }
  }, [authFetch]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const resetForm = () => {
    setEditingId(null);
    setShowForm(false);
    setForm({
      title: '',
      slug: '',
      category: 'Robotics Kit',
      shortDescription: '',
      description: '',
      price: '',
      isCustomPrice: false,
      imageUrl: '',
      stockStatus: 'IN_STOCK',
      published: true,
      featured: false,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || undefined,
      category: form.category,
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      isCustomPrice: form.isCustomPrice,
      price: form.isCustomPrice ? null : form.price ? Number(form.price) : null,
      imageUrl: form.imageUrl.trim(),
      stockStatus: form.stockStatus,
      published: form.published,
      featured: form.featured,
    };

    const res = editingId
      ? await authFetch(`/admin/store/products/${editingId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        })
      : await authFetch('/admin/store/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      setNotice(editingId ? 'Product updated.' : 'Product created.');
      resetForm();
      loadData();
    } else {
      setNotice('Failed to save product.');
    }
  };

  const startEdit = (p: StoreProduct) => {
    setEditingId(p._id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      shortDescription: p.shortDescription,
      description: p.description || '',
      price: p.price != null ? String(p.price) : '',
      isCustomPrice: Boolean(p.isCustomPrice),
      imageUrl: p.imageUrl || '',
      stockStatus: p.stockStatus || 'IN_STOCK',
      published: p.published,
      featured: p.featured,
    });
    setShowForm(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    const res = await authFetch(`/admin/store/products/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setNotice('Product deleted.');
      loadData();
    }
  };

  const handleInquiryStatus = async (id: string, status: StoreInquiry['status']) => {
    const res = await authFetch(`/admin/store/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadData();
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm('Delete this inquiry?')) return;
    const res = await authFetch(`/admin/store/inquiries/${id}`, { method: 'DELETE' });
    if (res.ok) loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('products')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              subTab === 'products'
                ? 'bg-[#00D6A0] text-[#020807]'
                : 'border border-white/15 text-[#A5B8B1] hover:text-white'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('inquiries')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              subTab === 'inquiries'
                ? 'bg-[#00D6A0] text-[#020807]'
                : 'border border-white/15 text-[#A5B8B1] hover:text-white'
            }`}
          >
            Orders &amp; College Inquiries ({inquiries.length})
          </button>
        </div>

        {subTab === 'products' && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#00D6A0] px-4 py-2 text-xs font-semibold text-[#020807]"
          >
            <FiPlus className="h-4 w-4" />
            <span>Add Product</span>
          </button>
        )}
      </div>

      {notice && (
        <p className="rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/40 px-4 py-2 text-xs text-[#00D6A0]">
          {notice}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="glass-panel space-y-4 rounded-2xl border border-[#00D6A0]/30 p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">
              {editingId ? 'Edit Store Product' : 'Create Store Product'}
            </h3>
            <button type="button" onClick={resetForm} className="text-[#A5B8B1] hover:text-white">
              <FiX className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Product Title *"
              className="rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <input
            required
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            placeholder="Short description *"
            className="w-full rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
          />
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Full details / specifications"
            className="w-full rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="number"
              min={0}
              disabled={form.isCustomPrice}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Price in INR (e.g. 2499)"
              className="rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white disabled:opacity-40"
            />
            <select
              value={form.stockStatus}
              onChange={(e) =>
                setForm({
                  ...form,
                  stockStatus: e.target.value as StoreProduct['stockStatus'],
                })
              }
              className="rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
            >
              <option value="IN_STOCK">In Stock</option>
              <option value="MADE_TO_ORDER">Made to Order</option>
              <option value="OUT_OF_STOCK">Out of Stock</option>
            </select>
            <input
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="Image URL (Cloudinary)"
              className="rounded-xl border border-white/15 bg-[#020807] px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A5B8B1]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isCustomPrice}
                onChange={(e) => setForm({ ...form, isCustomPrice: e.target.checked })}
              />
              Custom Pricing (hide fixed price)
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
              />
              Published
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-full bg-[#00D6A0] px-5 py-2 text-xs font-semibold text-[#020807]"
            >
              {editingId ? 'Update Product' : 'Save Product'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-white/15 px-5 py-2 text-xs text-[#A5B8B1]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {subTab === 'products' ? (
        <div className="glass-panel overflow-x-auto rounded-2xl border border-white/10">
          {products.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#A5B8B1]">
              <FiShoppingBag className="mx-auto mb-2 h-8 w-8 text-[#00D6A0]" />
              No products yet. Click <strong>Add Product</strong> to list your first robotics kit or
              hardware item.
            </div>
          ) : (
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="border-b border-white/10 text-[#A5B8B1]">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {products.map((p) => (
                  <tr key={p._id}>
                    <td className="px-4 py-3 font-medium">{p.title}</td>
                    <td className="px-4 py-3 text-[#A5B8B1]">{p.category}</td>
                    <td className="px-4 py-3 text-[#00D6A0]">
                      {p.isCustomPrice || p.price == null ? 'Custom Pricing' : `₹${p.price}`}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          p.published
                            ? 'bg-[#00D6A0]/15 text-[#00D6A0]'
                            : 'bg-white/10 text-[#A5B8B1]'
                        }`}
                      >
                        {p.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="mr-2 rounded-lg border border-white/15 p-1.5 text-[#A5B8B1] hover:text-white"
                        aria-label="Edit" hidden
                      >
                        <FiEdit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p._id)}
                        className="rounded-lg border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/10"
                        aria-label="Delete" hidden
                      >
                        <FiTrash2 className="h-3.5 w-3.5" /></button><ActionMenu items={[{ label: 'View', icon: <FiEye />, onClick: () => window.open(`/store/${p.slug || p._id}`, '_blank') }, { label: 'Edit', icon: <FiEdit2 />, onClick: () => startEdit(p) }, { label: 'Delete', icon: <FiTrash2 />, danger: true, onClick: () => handleDeleteProduct(p._id) }]} /><button type="button" className="hidden" aria-label="More actions">
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="glass-panel overflow-x-auto rounded-2xl border border-white/10">
          {inquiries.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#A5B8B1]">
              No product orders or college project inquiries yet.
            </div>
          ) : (
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="border-b border-white/10 text-[#A5B8B1]">
                <tr>
                  <th className="px-4 py-3">Item / Type</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {inquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{inq.productTitle}</p>
                      <p className="text-[10px] text-[#00D6A0]">{inq.inquiryType}</p>
                      {inq.budgetOrNotes && (
                        <p className="mt-1 max-w-xs text-[11px] text-[#A5B8B1]">
                          {inq.budgetOrNotes}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p>{inq.customerName}</p>
                      {inq.collegeOrCompany && (
                        <p className="text-[11px] text-[#A5B8B1]">{inq.collegeOrCompany}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[#A5B8B1]">
                      <p>{inq.customerEmail}</p>
                      <p>{inq.customerPhone}</p>
                    </td>
                    <td className="px-4 py-3">{inq.quantity}</td>
                    <td className="px-4 py-3">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleInquiryStatus(inq._id, e.target.value as StoreInquiry['status'])
                        }
                        className="rounded-lg border border-white/15 bg-[#020807] px-2 py-1 text-[11px] text-white"
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="QUOTED">QUOTED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq._id)}
                        className="rounded-lg border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/10"
                        aria-label="Delete"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
