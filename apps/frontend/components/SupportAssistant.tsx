'use client';

import { useState } from 'react';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

export function SupportAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: 'Hi! I am the AstrumPropel Support Assistant. Ask about our services, Knowledge Base, appointments, or support tickets.',
    },
  ]);
  const [loading, setLoading] = useState(false);

  const ask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const q = question.trim();
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setQuestion('');
    setLoading(true);
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/enterprise/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });
      const json = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: json?.data?.answer || 'Please reach us on /contact or /portal.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Support assistant is temporarily offline. Please visit /contact or /portal.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      {open ? (
        <div className="glass-panel flex h-[420px] w-[320px] flex-col overflow-hidden rounded-2xl border border-[#00D6A0]/35 sm:w-[350px]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#003F35]/60 px-4 py-3">
            <span className="text-xs font-semibold text-white">AstrumPropel Assistant</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="text-[#A5B8B1] hover:text-white">
              <FiX className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl px-3 py-2 leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-6 bg-[#00D6A0] text-[#020807]'
                    : 'mr-6 border border-[#00D6A0]/20 bg-[#020807]/80 text-[#A5B8B1]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={ask} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 rounded-lg border border-[#00D6A0]/20 bg-[#020807] px-3 py-2 text-xs text-white focus:outline-none"
            />
            <button type="submit" disabled={loading} aria-label="Send" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#00D6A0] text-[#020807]">
              <FiSend className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Support Assistant"
          className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-4 py-3 text-xs font-semibold text-[#020807] shadow-[0_0_28px_rgba(0,214,160,0.4)] transition hover:bg-[#19e6b3]"
        >
          <FiMessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Support</span>
        </button>
      )}
    </div>
  );
}
