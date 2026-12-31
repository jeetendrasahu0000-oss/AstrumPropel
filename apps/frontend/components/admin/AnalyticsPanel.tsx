'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from 'recharts';
import { FiDownload, FiAlertCircle } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';

const COLORS = ['#00D6A0', '#007F6B', '#003F35', '#38bdf8', '#fbbf24', '#f87171'];

interface ChartDatum {
  name: string;
  value: number;
}

interface AnalyticsOverview {
  rangeDays: number;
  ga4Configured: boolean;
  services: { total: number; active: number; inactive: number };
  projects: { total: number; published: number; draft: number };
  blog: { total: number; published: number; draft: number; scheduled: number; totalViews: number };
  inquiries: { total: number; pending: number; inPeriod: number };
  newsletter: { total: number; active: number; unsubscribed: number };
  media: { total: number; totalBytes: number };
  emails: { sentInPeriod: number; failedInPeriod: number };
}

interface AnalyticsBreakdown {
  blogByStatus: ChartDatum[];
  topPosts: Array<{ title: string; slug: string; views: number }>;
  projectsByCategory: ChartDatum[];
  inquiriesByStatus: ChartDatum[];
  inquiriesByService: ChartDatum[];
  emailsByStatus: ChartDatum[];
  emailsByType: ChartDatum[];
  mediaByType: ChartDatum[];
  subscribersByStatus: ChartDatum[];
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-white/10 text-xs text-[#A5B8B1]">
      {message}
    </div>
  );
}

export function AnalyticsPanel({ token }: { token: string }) {
  const [days, setDays] = useState(30);
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [breakdown, setBreakdown] = useState<AnalyticsBreakdown | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [ovRes, brRes] = await Promise.all([
        fetch(`${SITE_CONFIG.apiUrl}/admin/analytics/overview?days=${days}`, { headers }),
        fetch(`${SITE_CONFIG.apiUrl}/admin/analytics/breakdown?days=${days}`, { headers }),
      ]);
      if (!ovRes.ok || !brRes.ok) throw new Error('Unable to fetch live analytics from backend.');
      const ovJson = await ovRes.json();
      const brJson = await brRes.json();
      setOverview(ovJson.data ?? null);
      setBreakdown(brJson.data ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analytics request failed.');
    } finally {
      setLoading(false);
    }
  }, [token, days]);

  useEffect(() => {
    load();
  }, [load]);

  const exportCsv = () => {
    if (!overview) return;
    const rows = [
      ['Metric', 'Value', 'Range Days'],
      ['Total Services', String(overview.services.total), String(days)],
      ['Active Services', String(overview.services.active), String(days)],
      ['Total Projects', String(overview.projects.total), String(days)],
      ['Total Blog Posts', String(overview.blog.total), String(days)],
      ['Published Blog Posts', String(overview.blog.published), String(days)],
      ['Total Blog Views', String(overview.blog.totalViews), String(days)],
      ['Total Inquiries', String(overview.inquiries.total), String(days)],
      ['Pending Inquiries', String(overview.inquiries.pending), String(days)],
      ['Active Subscribers', String(overview.newsletter.active), String(days)],
      ['Media Assets', String(overview.media.total), String(days)],
      ['Emails Sent (SMTP Accepted)', String(overview.emails.sentInPeriod), String(days)],
      ['Emails Failed', String(overview.emails.failedInPeriod), String(days)],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astrumpropel-analytics-${days}d.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tooltipStyle = {
    backgroundColor: '#041512',
    border: '1px solid rgba(0, 214, 160, 0.35)',
    borderRadius: '10px',
    fontSize: '12px',
    color: '#FFFFFF',
  };

  return (
    <div className="space-y-6">
      {/* Date Range Filters + CSV Export */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Last 7 Days', value: 7 },
            { label: 'Last 30 Days', value: 30 },
            { label: 'Last 90 Days', value: 90 },
            { label: 'This Year', value: 365 },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setDays(opt.value)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                days === opt.value
                  ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807]'
                  : 'border-[#00D6A0]/20 bg-[#041512] text-[#A5B8B1] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!overview}
          className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/35 bg-[#041512] px-4 py-1.5 text-xs font-medium text-[#00D6A0] hover:bg-[#003F35]/60 disabled:opacity-40"
        >
          <FiDownload className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      {/* Honest GA4 Integration Status */}
      {(() => {
        const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
        const isGa4Connected = Boolean(overview?.ga4Configured || ga4Id);
        if (!overview) return null;
        if (isGa4Connected) {
          return (
            <div className="flex items-start gap-3 rounded-2xl border border-[#00D6A0]/35 bg-[#003F35]/40 px-4 py-3 text-xs text-[#00D6A0]">
              <span>
                <strong>Google Analytics 4 Connected</strong> (<code>{ga4Id || 'G-SW1Z3D95QN'}</code>) — Live
                visitor &amp; Realtime traffic can be viewed in your Google Analytics console. All
                charts below display real <strong>MongoDB</strong> records only (zero fabricated data).
              </span>
            </div>
          );
        }
        return (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-950/25 px-4 py-3 text-xs text-amber-200">
            <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>
              External <strong>Google Analytics 4</strong> is not connected yet (set{' '}
              <code>NEXT_PUBLIC_GA4_MEASUREMENT_ID</code> to enable live visitor tracking). All charts
              below show <strong>real MongoDB data only</strong> — zero fabricated numbers.
            </span>
          </div>
        );
      })()}

      {error && (
        <div className="rounded-xl border border-red-500/35 bg-red-950/40 px-4 py-3 text-xs text-red-300">
          {error}
        </div>
      )}

      {loading && <p className="text-xs text-[#A5B8B1]">Loading live MongoDB analytics...</p>}

      {overview && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Services', value: overview.services.total, sub: `${overview.services.active} active` },
            { label: 'Total Projects', value: overview.projects.total, sub: `${overview.projects.published} published` },
            { label: 'Blog Posts', value: overview.blog.total, sub: `${overview.blog.totalViews} total views` },
            { label: 'Inquiries', value: overview.inquiries.total, sub: `${overview.inquiries.pending} pending` },
            { label: 'Newsletter Active', value: overview.newsletter.active, sub: `${overview.newsletter.unsubscribed} unsubscribed` },
            { label: 'Media Assets', value: overview.media.total, sub: `${(overview.media.totalBytes / (1024 * 1024)).toFixed(2)} MB stored` },
            { label: 'Emails Sent', value: overview.emails.sentInPeriod, sub: `Last ${days}d (SMTP accepted)` },
            { label: 'Emails Failed', value: overview.emails.failedInPeriod, sub: `Last ${days}d` },
          ].map((card) => (
            <div key={card.label} className="glass-panel rounded-2xl p-5">
              <p className="text-[11px] font-medium tracking-wider text-[#A5B8B1] uppercase">
                {card.label}
              </p>
              <p className="font-display mt-2 text-3xl font-semibold text-[#00D6A0]">{card.value}</p>
              <p className="mt-1 text-[11px] text-[#A5B8B1]/75">{card.sub}</p>
            </div>
          ))}
        </div>
      )}

      {breakdown && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Projects by Category */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Projects by Category</h3>
            {breakdown.projectsByCategory.length === 0 ? (
              <EmptyChart message="No projects in MongoDB yet." />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={breakdown.projectsByCategory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="name" stroke="#A5B8B1" fontSize={10} tickLine={false} />
                    <YAxis stroke="#A5B8B1" fontSize={11} allowDecimals={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="value" fill="#00D6A0" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Blog Status Donut */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Blog Status Distribution</h3>
            {breakdown.blogByStatus.length === 0 ? (
              <EmptyChart message="No blog posts in MongoDB yet." />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={breakdown.blogByStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                      {breakdown.blogByStatus.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '12px', color: '#A5B8B1' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Inquiry by Service */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Inquiries by Service ({days}d)</h3>
            {breakdown.inquiriesByService.length === 0 ? (
              <EmptyChart message="No inquiries in this date range." />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={breakdown.inquiriesByService}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="name" stroke="#A5B8B1" fontSize={10} />
                    <YAxis stroke="#A5B8B1" fontSize={11} allowDecimals={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="value" fill="#007F6B" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Email Status Distribution */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display mb-4 text-sm font-semibold text-white">Email Log Status ({days}d)</h3>
            {breakdown.emailsByStatus.length === 0 ? (
              <EmptyChart message="No emails logged in this date range." />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={breakdown.emailsByStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                      {breakdown.emailsByStatus.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '12px', color: '#A5B8B1' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
