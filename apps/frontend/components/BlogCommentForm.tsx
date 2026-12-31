'use client';

import { useState } from 'react';
import { FiSend, FiCheckCircle } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

export function BlogCommentForm({ postId }: { postId: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/blog/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, name, email, content }),
      });
      if (!res.ok) throw new Error('Unable to submit comment.');
      setStatus('success');
      setMessage('Thank you! Your comment has been submitted for moderation.');
      setName('');
      setEmail('');
      setContent('');
    } catch {
      setStatus('error');
      setMessage('Could not submit comment right now. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel mt-6 space-y-4 rounded-2xl p-6">
      <h3 className="font-display text-lg font-semibold text-white">Leave a Comment</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name *"
          className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email (not published) *"
          className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
        />
      </div>
      <textarea
        required
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share your thoughts..."
        className="w-full resize-none rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none"
      />
      {message && (
        <p className={`flex items-center gap-2 text-xs ${status === 'success' ? 'text-[#00D6A0]' : 'text-red-400'}`}>
          {status === 'success' && <FiCheckCircle className="h-4 w-4" />}
          <span>{message}</span>
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3] disabled:opacity-60"
      >
        <FiSend className="h-3.5 w-3.5" />
        <span>{status === 'submitting' ? 'Submitting...' : 'Submit Comment'}</span>
      </button>
    </form>
  );
}
