'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiCalendar, FiLifeBuoy, FiBookOpen, FiCheckCircle } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

export default function CustomerPortalPage() {
  const [ticket, setTicket] = useState({ subject: '', email: '', priority: 'MEDIUM', message: '' });
  const [ticketResult, setTicketResult] = useState('');

  const [appt, setAppt] = useState({ name: '', email: '', phone: '', topic: '', scheduledAt: '', notes: '' });
  const [apptResult, setApptResult] = useState('');

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketResult('');
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/enterprise/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || 'Unable to submit ticket.');
      setTicketResult(`Ticket created: ${json.data?.ticketNumber}`);
      setTicket({ subject: '', email: '', priority: 'MEDIUM', message: '' });
    } catch (err) {
      setTicketResult(err instanceof Error ? err.message : 'Error submitting ticket.');
    }
  };

  const submitAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setApptResult('');
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/enterprise/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appt),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || 'Unable to book appointment.');
      setApptResult('Appointment request submitted successfully.');
      setAppt({ name: '', email: '', phone: '', topic: '', scheduledAt: '', notes: '' });
    } catch (err) {
      setApptResult(err instanceof Error ? err.message : 'Error booking appointment.');
    }
  };

  return (
    <section className="min-h-screen bg-[#020807] px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Client Services
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
              Customer <span className="text-emerald-glow">Portal.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#A5B8B1]">
              Submit support tickets, schedule discovery or technical calls, and explore our
              Knowledge Base.
            </p>
          </div>
          <Link
            href="/knowledge-base"
            className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/30 bg-[#041512] px-5 py-2.5 text-xs font-medium text-[#00D6A0] hover:border-[#00D6A0]"
          >
            <FiBookOpen className="h-4 w-4" />
            Browse Knowledge Base
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Support Ticket Form */}
          <form onSubmit={submitTicket} className="glass-panel space-y-4 rounded-3xl p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                <FiLifeBuoy className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-semibold text-white">Submit Support Ticket</h2>
            </div>
            <input required value={ticket.subject} onChange={(e) => setTicket({ ...ticket, subject: e.target.value })} placeholder="Issue subject *" className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input required type="email" value={ticket.email} onChange={(e) => setTicket({ ...ticket, email: e.target.value })} placeholder="Your email *" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
              <select value={ticket.priority} onChange={(e) => setTicket({ ...ticket, priority: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white">
                <option value="LOW">Low Priority</option>
                <option value="MEDIUM">Medium Priority</option>
                <option value="HIGH">High Priority</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>
            <textarea required rows={4} value={ticket.message} onChange={(e) => setTicket({ ...ticket, message: e.target.value })} placeholder="Describe your technical issue or request *" className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            {ticketResult && (
              <p className="flex items-center gap-2 text-xs text-[#00D6A0]">
                <FiCheckCircle className="h-4 w-4" />
                {ticketResult}
              </p>
            )}
            <button type="submit" className="w-full rounded-full bg-[#00D6A0] py-3 text-sm font-semibold text-[#020807] hover:bg-[#19e6b3]">
              Open Support Ticket
            </button>
          </form>

          {/* Appointment Scheduling Form */}
          <form onSubmit={submitAppointment} className="glass-panel space-y-4 rounded-3xl p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/60 text-[#00D6A0]">
                <FiCalendar className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-semibold text-white">Schedule Appointment</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required value={appt.name} onChange={(e) => setAppt({ ...appt, name: e.target.value })} placeholder="Full name *" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
              <input required type="email" value={appt.email} onChange={(e) => setAppt({ ...appt, email: e.target.value })} placeholder="Email *" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input value={appt.phone} onChange={(e) => setAppt({ ...appt, phone: e.target.value })} placeholder="Phone (optional)" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
              <input required type="datetime-local" value={appt.scheduledAt} onChange={(e) => setAppt({ ...appt, scheduledAt: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            </div>
            <input required value={appt.topic} onChange={(e) => setAppt({ ...appt, topic: e.target.value })} placeholder="Meeting topic (e.g., AI Consultation, PCB Review) *" className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            <textarea rows={2} value={appt.notes} onChange={(e) => setAppt({ ...appt, notes: e.target.value })} placeholder="Additional notes (optional)" className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white" />
            {apptResult && (
              <p className="flex items-center gap-2 text-xs text-[#00D6A0]">
                <FiCheckCircle className="h-4 w-4" />
                {apptResult}
              </p>
            )}
            <button type="submit" className="w-full rounded-full border border-[#00D6A0]/50 bg-[#003F35]/60 py-3 text-sm font-semibold text-white hover:bg-[#007F6B]/60">
              Request Appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
