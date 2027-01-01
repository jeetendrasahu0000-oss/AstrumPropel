'use client';

import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

export function CollegeProjectForm() {
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    collegeOrCompany: '',
    projectDomain: 'Robotics & Automation',
    budgetOrNotes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/store/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: `College Project — ${form.projectDomain}`,
          customerName: form.customerName.trim(),
          customerEmail: form.customerEmail.trim(),
          customerPhone: form.customerPhone.trim(),
          collegeOrCompany: form.collegeOrCompany.trim(),
          quantity: 1,
          budgetOrNotes: form.budgetOrNotes.trim(),
          inquiryType: 'COLLEGE_PROJECT',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.message || 'Unable to submit inquiry right now.');
      }
      setSubmitted(true);
      setForm({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        collegeOrCompany: '',
        projectDomain: 'Robotics & Automation',
        budgetOrNotes: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-3xl border border-[#00D6A0]/35 p-8 text-center">
        <FiCheckCircle className="mx-auto h-12 w-12 text-[#00D6A0]" />
        <h3 className="font-display mt-4 text-2xl font-semibold text-white">
          Project Request Received!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#A5B8B1]">
          Our engineering mentors will reach out via email and phone with project guidance,
          timeline, and custom pricing options.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-[#00D6A0] px-6 py-2.5 text-sm font-semibold text-[#020807]"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel space-y-4 rounded-3xl border border-[#00D6A0]/25 p-6 sm:p-8"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold text-white">
          Request College Project Support
        </h2>
        <p className="mt-1 text-xs text-[#A5B8B1]">
          Share your topic, branch, and submission deadline — we provide custom pricing and full
          technical guidance.
        </p>
      </div>

      {error && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          placeholder="Student / Team Lead Name *"
          className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
        <input
          required
          type="tel"
          value={form.customerPhone}
          onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
          placeholder="Phone / WhatsApp Number *"
          className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          type="email"
          value={form.customerEmail}
          onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
          placeholder="Email Address *"
          className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
        <input
          value={form.collegeOrCompany}
          onChange={(e) => setForm({ ...form, collegeOrCompany: e.target.value })}
          placeholder="College Name & Branch *"
          required
          className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
      </div>

      <select
        value={form.projectDomain}
        onChange={(e) => setForm({ ...form, projectDomain: e.target.value })}
        className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
      >
        <option>Robotics &amp; Automation</option>
        <option>IoT &amp; Embedded Systems</option>
        <option>PCB Design &amp; Electronics</option>
        <option>Artificial Intelligence &amp; ML</option>
        <option>3D Printing &amp; Prototyping</option>
        <option>Web / Mobile App Development</option>
        <option>Custom Final Year Project</option>
      </select>

      <textarea
        rows={4}
        required
        value={form.budgetOrNotes}
        onChange={(e) => setForm({ ...form, budgetOrNotes: e.target.value })}
        placeholder="Describe your project idea, hardware/software needs, deadline, and approximate budget..."
        className="w-full rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-3 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
      />

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00D6A0] py-3.5 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3] disabled:opacity-60"
      >
        <FiSend className="h-4 w-4" />
        <span>{submitting ? 'Submitting...' : 'Get Project Quote & Guidance'}</span>
      </button>
    </form>
  );
}
