'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/seo';

const CATEGORIES = [
  'Robotics & Automation',
  'PCB Design & Electronics',
  'Engineering College Project',
  'Robotics Kit / Bulk Store Order',
  'Artificial Intelligence & Chatbot',
  'Web / SaaS Development',
  'Mobile App Development',
  '3D Printing & Prototyping',
  'SEO & Digital Marketing',
];

const TIMELINES = ['Urgent (1–2 Weeks)', 'Standard (3–6 Weeks)', 'Flexible (1–3 Months)', 'Just Exploring'];
const BUDGETS = ['Under ₹10,000', '₹10,000 – ₹35,000', '₹35,000 – ₹1,00,000', '₹1,00,000+', 'Need Custom Estimate'];

export function QuoteWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[4]);
  const [scope, setScope] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [org, setOrg] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const isCollege = category === 'Engineering College Project';
      const notes = [
        `Timeline: ${timeline}`,
        `Budget: ${budget}`,
        scope.trim() ? `Requirements: ${scope.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const res = await fetch(`${SITE_CONFIG.apiUrl}/store/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: `Quotation Request — ${category}`,
          customerName: name.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim(),
          collegeOrCompany: org.trim(),
          quantity: Number(quantity) || 1,
          budgetOrNotes: notes,
          inquiryType: isCollege ? 'COLLEGE_PROJECT' : 'PRODUCT_PURCHASE',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.message || 'Unable to submit quotation request right now.');
      }
      setSubmittedRef(String(json?.data?._id || 'SUBMITTED'));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="glass-panel rounded-3xl border border-[#00D6A0]/35 p-8 text-center sm:p-10">
        <FiCheckCircle className="mx-auto h-12 w-12 text-[#00D6A0]" />
        <h2 className="font-display mt-4 text-2xl font-semibold text-white sm:text-3xl">
          Quotation Request Received!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A5B8B1]">
          Thank you, <strong className="text-white">{name}</strong>. We received your request for{' '}
          <strong className="text-white">{category}</strong>. Our engineering team will share a
          detailed estimate via email and phone shortly.
        </p>
        <p className="mt-4 inline-block rounded-full border border-[#00D6A0]/30 bg-[#003F35]/40 px-4 py-1 text-xs font-medium text-[#00D6A0]">
          Ref: {submittedRef}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/916261478315?text=${encodeURIComponent(
              `Hello AstrumPropel, I just submitted a quotation request (Ref: ${submittedRef}) for ${category}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1ebe5b]"
          >
            <FaWhatsapp className="h-4 w-4" />
            <span>Fast-Track on WhatsApp</span>
          </a>
          <Link
            href="/"
            className="rounded-full border border-[#00D6A0]/35 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#003F35]/50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-3xl border border-[#00D6A0]/25 p-6 sm:p-8"
    >
      {/* Progress Steps */}
      <div className="mb-7 flex items-center gap-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                step >= n
                  ? 'bg-[#00D6A0] text-[#020807]'
                  : 'border border-white/15 bg-[#020807] text-[#A5B8B1]'
              }`}
            >
              {n}
            </span>
            <span
              className={`hidden text-xs font-medium sm:inline ${
                step >= n ? 'text-white' : 'text-[#A5B8B1]/60'
              }`}
            >
              {n === 1 ? 'Category' : n === 2 ? 'Scope & Budget' : 'Contact'}
            </span>
            {n < 3 && (
              <span
                className={`h-px flex-1 ${step > n ? 'bg-[#00D6A0]' : 'bg-white/15'}`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {error && (
        <p className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
          {error}
        </p>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-white">
            What are you looking to build or purchase?
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-xl border px-4 py-3 text-left text-xs font-medium transition sm:text-sm ${
                  category === item
                    ? 'border-[#00D6A0] bg-[#00D6A0]/15 text-[#00D6A0]'
                    : 'border-white/15 bg-[#020807]/60 text-[#A5B8B1] hover:border-[#00D6A0]/45 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex justify-end pt-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-2.5 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
            >
              <span>Next: Scope &amp; Budget</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h2 className="font-display text-xl font-semibold text-white">
            Share your timeline, budget &amp; requirements
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                Preferred Timeline
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
              >
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                Estimated Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
              >
                {BUDGETS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
              Quantity / Units (if ordering kits or hardware)
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
              className="w-full max-w-[160px] rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-3.5 py-2.5 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
              Project / Order Details *
            </label>
            <textarea
              required
              rows={4}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="Briefly describe your goals, hardware/software features, sensors, or target delivery city..."
              className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#A5B8B1] hover:text-white"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-2.5 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
            >
              <span>Next: Contact Details</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-white">
            Where should we send your quotation?
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp *"
              className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address *"
              className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
            <input
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              placeholder="Company / College Name (Optional)"
              className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-[#00D6A0]/20 bg-[#003F35]/25 px-4 py-3 text-xs text-[#A5B8B1]">
            <strong className="text-white">Summary:</strong> {category} · {timeline} · {budget}
            {quantity > 1 ? ` · Qty: ${quantity}` : ''}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#A5B8B1] hover:text-white"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-7 py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3] disabled:opacity-60"
            >
              <FiSend className="h-4 w-4" />
              <span>{submitting ? 'Submitting...' : 'Request Quotation'}</span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
