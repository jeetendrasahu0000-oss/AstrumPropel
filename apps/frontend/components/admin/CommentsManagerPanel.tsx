'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FiCheck, FiExternalLink, FiMessageSquare, FiRefreshCw, FiTrash2 } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

interface AdminBlogComment {
  _id: string;
  postId?: { _id?: string; title?: string; slug?: string } | string;
  name: string;
  email: string;
  content: string;
  approved: boolean;
  createdAt?: string;
}

export function CommentsManagerPanel({ token }: { token: string }) {
  const [comments, setComments] = useState<AdminBlogComment[]>([]);
  const [filter, setFilter] = useState<'pending' | 'approved' | 'all'>('pending');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');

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

  const loadComments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch('/blog/comments/admin');
      if (res.ok) {
        const json = await res.json();
        setComments(Array.isArray(json.data) ? json.data : []);
      }
    } catch {
      setNotice('Could not load comments right now.');
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const pendingCount = useMemo(() => comments.filter((c) => !c.approved).length, [comments]);
  const approvedCount = useMemo(() => comments.filter((c) => c.approved).length, [comments]);

  const visible = useMemo(() => {
    if (filter === 'pending') return comments.filter((c) => !c.approved);
    if (filter === 'approved') return comments.filter((c) => c.approved);
    return comments;
  }, [comments, filter]);

  const handleApprove = async (id: string) => {
    setNotice('');
    const res = await authFetch(`/blog/comments/${id}/approve`, { method: 'PATCH' });
    if (res.ok) {
      setNotice('Comment approved — now visible on the blog post.');
      loadComments();
    } else {
      setNotice('Failed to approve comment.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this comment permanently?')) return;
    setNotice('');
    const res = await authFetch(`/blog/comments/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setNotice('Comment deleted.');
      loadComments();
    } else {
      setNotice('Failed to delete comment.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('pending')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === 'pending'
                ? 'bg-[#00D6A0] text-[#020807]'
                : 'border border-white/15 text-[#A5B8B1] hover:text-white'
            }`}
          >
            Pending Approval ({pendingCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('approved')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === 'approved'
                ? 'bg-[#00D6A0] text-[#020807]'
                : 'border border-white/15 text-[#A5B8B1] hover:text-white'
            }`}
          >
            Approved ({approvedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === 'all'
                ? 'bg-[#00D6A0] text-[#020807]'
                : 'border border-white/15 text-[#A5B8B1] hover:text-white'
            }`}
          >
            All ({comments.length})
          </button>
        </div>

        <button
          type="button"
          onClick={loadComments}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-[#A5B8B1] transition hover:border-[#00D6A0]/50 hover:text-white disabled:opacity-50"
        >
          <FiRefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {notice && (
        <p className="rounded-xl border border-[#00D6A0]/30 bg-[#003F35]/40 px-4 py-2 text-xs text-[#00D6A0]">
          {notice}
        </p>
      )}

      {visible.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-white/10 p-10 text-center text-xs text-[#A5B8B1]">
          <FiMessageSquare className="mx-auto mb-2 h-8 w-8 text-[#00D6A0]" />
          {filter === 'pending'
            ? 'No pending comments waiting for approval.'
            : 'No blog comments found for this filter.'}
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((c) => {
            const post = typeof c.postId === 'object' && c.postId ? c.postId : null;
            return (
              <div
                key={c._id}
                className="glass-panel flex flex-col gap-4 rounded-2xl border border-white/10 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-[11px] font-bold text-white ring-1 ring-[#00D6A0]/30"
                    >
                      {((c.name || 'G').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('') || 'G').toUpperCase()}
                    </span>
                    <span className="text-sm font-semibold text-white">{c.name}</span>
                    <span className="text-xs text-[#A5B8B1]">{c.email}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                        c.approved
                          ? 'border-[#00D6A0]/35 bg-[#003F35]/60 text-[#00D6A0]'
                          : 'border-amber-400/35 bg-amber-950/50 text-amber-300'
                      }`}
                    >
                      {c.approved ? 'APPROVED (LIVE)' : 'PENDING APPROVAL'}
                    </span>
                  </div>

                  {post?.title && (
                    <div className="flex items-center gap-1.5 text-xs text-[#A5B8B1]">
                      <span>Post:</span>
                      {post.slug ? (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-[#00D6A0] hover:underline"
                        >
                          <span>{post.title}</span>
                          <FiExternalLink className="h-3 w-3" />
                        </Link>
                      ) : (
                        <span className="text-white">{post.title}</span>
                      )}
                    </div>
                  )}

                  <p className="rounded-xl border border-white/10 bg-[#020807]/60 p-3 text-sm leading-relaxed text-[#E2ECE8]">
                    {c.content}
                  </p>

                  {c.createdAt && (
                    <p className="text-[11px] text-[#A5B8B1]/70">
                      Submitted: {new Date(c.createdAt).toLocaleString()}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {!c.approved && (
                    <button
                      type="button"
                      onClick={() => handleApprove(c._id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#00D6A0] px-4 py-2 text-xs font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
                    >
                      <FiCheck className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(c._id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 px-4 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/10"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                    <span>{c.approved ? 'Delete' : 'Reject'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
