'use client';

import { useRef, useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import FoldSend from '@/components/FoldSend';
import { DEFAULT_SERVICES } from '@/lib/data';
import { SITE_CONFIG } from '@/lib/seo';
import { trackEvent } from '@/lib/analytics';

const BUDGET_OPTIONS = [
  'Under $2,500 / ₹2L',
  '$2,500 – $10,000 / ₹2L – ₹8L',
  '$10,000 – $25,000 / ₹8L – ₹20L',
  '$25,000+ / ₹20L+',
  'To be discussed',
];

export function ContactSection({ defaultService = '' }: { defaultService?: string }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceRequired: defaultService || 'Artificial Intelligence',
    budget: 'To be discussed',
    message: '',
    website: '', // honeypot
  });

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    if (formRef.current && !formRef.current.checkValidity()) {
      formRef.current.reportValidity();
      return false;
    }
    return true;
  };

  const submitInquiry = async () => {
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(`${SITE_CONFIG.apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string | string[];
      } | null;

      if (!response.ok) {
        const errMessage = Array.isArray(data?.message)
          ? data.message.join(' ')
          : data?.message || 'Unable to submit your inquiry. Please check the fields and try again.';
        throw new Error(errMessage);
      }

      setStatus('success');
      trackEvent('contact_form_submit', { service: form.serviceRequired });
      setFeedback(
        (typeof data?.message === 'string' && data.message) ||
          'Thank you for reaching out to AstrumPropel. We will respond shortly.',
      );
      setForm({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        serviceRequired: defaultService || 'Artificial Intelligence',
        budget: 'To be discussed',
        message: '',
        website: '',
      });
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Could not reach the server. Please verify the backend API is running or email us directly.',
      );
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    await submitInquiry().catch(() => {});
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#00D6A0]/12 bg-[#041512]/55 py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="emerald-radial pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-55"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
            Start A Conversation
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Let&apos;s Build Something <span className="text-emerald-glow">Extraordinary.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A5B8B1]">
            Share your idea, technical challenge, or product roadmap. Every inquiry is stored
            securely via our NestJS API and MongoDB database, with configurable Web3Forms and
            Gmail notification workflows.
          </p>

          <div className="mt-10 space-y-4">
            <div className="glass-panel flex items-center gap-4 rounded-xl p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                <FiMail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-widest text-[#00D6A0] uppercase">
                  Official Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-0.5 block truncate text-sm text-white transition hover:text-[#00D6A0]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="glass-panel flex items-start gap-4 rounded-xl p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                <FiPhone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-widest text-[#00D6A0] uppercase">
                  Phone
                </p>
                <div className="mt-0.5 flex flex-col gap-0.5 text-sm text-white">
                  {SITE_CONFIG.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="transition hover:text-[#00D6A0]"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-panel flex items-start gap-4 rounded-xl p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                <FiMapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-widest text-[#00D6A0] uppercase">
                  Locations
                </p>
                <ul className="mt-0.5 space-y-0.5 text-sm text-white">
                  {SITE_CONFIG.locations.map((loc) => (
                    <li key={loc}>{loc}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-panel space-y-5 rounded-3xl p-6 sm:p-9"
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807]/75 px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/45 focus:border-[#00D6A0] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807]/75 px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/45 focus:border-[#00D6A0] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 00000 00000"
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807]/75 px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/45 focus:border-[#00D6A0] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="companyName" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Company Name
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="Company or startup name"
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807]/75 px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/45 focus:border-[#00D6A0] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="serviceRequired" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Service Required *
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  required
                  value={form.serviceRequired}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
                >
                  {DEFAULT_SERVICES.map((svc) => (
                    <option key={svc.slug} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="Multiple / Custom Solution">Multiple / Custom Solution</option>
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                  Project Budget
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-[#A5B8B1]">
                Project Description *
              </label>
              <textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your goals, timeline, and technical requirements..."
                className="w-full resize-none rounded-xl border border-[#00D6A0]/20 bg-[#020807]/75 px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/45 focus:border-[#00D6A0] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  status === 'success'
                    ? 'border-[#00D6A0]/40 bg-[#003F35]/50 text-[#00D6A0]'
                    : 'border-red-500/40 bg-red-950/40 text-red-300'
                }`}
              >
                {status === 'success' ? (
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <FoldSend
                onBeforeSend={validateForm}
                onSend={submitInquiry}
                label="Send Project Inquiry"
                pendingLabel="Sending"
                successLabel="Sent"
                retryLabel="Try again"
                background="#04241E"
                color="#FAFAFA"
                successColor="#00D6A0"
                errorColor="#f29b91"
                width={220}
                height={52}
                radius={16}
                foldDuration={480}
                flightDuration={570}
                resetDelay={1700}
              />
              <span className="text-xs text-[#A5B8B1]/75">
                Typically replies within 1 business day.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
