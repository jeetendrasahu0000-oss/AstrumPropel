import { DEFAULT_PROJECTS, DEFAULT_SERVICES, ProjectItem, ServiceItem } from './data';
import { SITE_CONFIG } from './seo';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}${path}`, {
      ...init,
      next: init?.next ?? { revalidate: 3600 }, signal: init?.signal ?? AbortSignal.timeout(3000),
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers || {}),
      },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: T };
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  const data = await fetchJson<ServiceItem[]>('/services');
  return data && data.length > 0 ? data : DEFAULT_SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const data = await fetchJson<ServiceItem>(`/services/${slug}`);
  if (data) return data;
  return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function getProjects(category?: string): Promise<ProjectItem[]> {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  const data = await fetchJson<ProjectItem[]>(`/projects${query}`);
  if (data && data.length > 0) return data;
  if (category && category !== 'All') {
    return DEFAULT_PROJECTS.filter((p) => p.category === category);
  }
  return DEFAULT_PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const data = await fetchJson<ProjectItem>(`/projects/${slug}`);
  if (data) return data;
  return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
}
