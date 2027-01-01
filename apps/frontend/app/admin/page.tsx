'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  FiLock,
  FiLogOut,
  FiInbox,
  FiLayers,
  FiFolder,
  FiSettings,
  FiRefreshCw,
  FiFileText,
  FiImage,
  FiActivity,
  FiPlus,
  FiTrash2,
  FiCheck,
  FiCopy,
  FiSearch,
  FiBell,
  FiMenu,
  FiX,
  FiHome,
  FiEye,
  FiEdit2,
  FiMail,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGlobe,
  FiBarChart2,
  FiShoppingBag,
  FiMessageSquare,
} from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/seo';
import { ActionMenu } from '@/components/admin/ActionMenu';
import { ConfirmModal } from '@/components/admin/ConfirmModal';
import { AnalyticsPanel } from '@/components/admin/AnalyticsPanel';
import { StoreManagerPanel } from '@/components/admin/StoreManagerPanel';
import { CommentsManagerPanel } from '@/components/admin/CommentsManagerPanel';

const TiptapEditor = dynamic(
  () => import('@/components/TiptapEditor').then((m) => m.TiptapEditor),
  { ssr: false },
);

type Tab =
  | 'overview'
  | 'analytics'
  | 'blog'
  | 'comments'
  | 'services'
  | 'projects'
  | 'store'
  | 'inquiries'
  | 'media'
  | 'pages'
  | 'settings'
  | 'logs';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

const CLOUDINARY_FOLDERS = [
  'astrumpropel/homepage',
  'astrumpropel/logo',
  'astrumpropel/about',
  'astrumpropel/services/ai',
  'astrumpropel/services/robotics',
  'astrumpropel/services/pcb',
  'astrumpropel/projects',
  'astrumpropel/blog',
  'astrumpropel/banners',
];

const INQUIRY_STATUSES = ['NEW', 'READ', 'IN_PROGRESS', 'REPLIED', 'CLOSED'] as const;

const SIDEBAR_GROUPS: Array<{
  heading: string;
  items: Array<{ id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }>;
}> = [
  {
    heading: 'Main',
    items: [
      { id: 'overview', label: 'Overview', icon: FiHome },
      { id: 'analytics', label: 'Analytics', icon: FiBarChart2 },
    ],
  },
  {
    heading: 'Content Management',
    items: [
      { id: 'blog', label: 'Blog Posts', icon: FiFileText },
      { id: 'comments', label: 'Comments', icon: FiMessageSquare },
      { id: 'services', label: 'Services', icon: FiLayers },
      { id: 'projects', label: 'Projects', icon: FiFolder },
      { id: 'pages', label: 'CMS Pages', icon: FiGlobe },
    ],
  },
  {
    heading: 'Business',
    items: [
      { id: 'inquiries', label: 'Inquiries', icon: FiInbox },
      { id: 'store', label: 'Store & Orders', icon: FiShoppingBag },
    ],
  },
  { heading: 'Media', items: [{ id: 'media', label: 'Cloudinary Media', icon: FiImage }] },
  {
    heading: 'System',
    items: [
      { id: 'settings', label: 'Theme & SEO', icon: FiSettings },
      { id: 'logs', label: 'Activity Logs', icon: FiActivity },
    ],
  },
];

function statusBadge(status: string) {
  const s = (status || '').toUpperCase();
  if (s === 'PUBLISHED' || s === 'ACTIVE' || s === 'REPLIED')
    return 'border-[#00D6A0]/35 bg-[#003F35]/60 text-[#00D6A0]';
  if (s === 'NEW' || s === 'SCHEDULED' || s === 'IN_PROGRESS')
    return 'border-cyan-400/35 bg-cyan-950/50 text-cyan-300';
  if (s === 'CLOSED' || s === 'INACTIVE')
    return 'border-white/15 bg-white/5 text-[#A5B8B1]';
  return 'border-amber-400/35 bg-amber-950/40 text-amber-300';
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<Tab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Data collections
  const [overview, setOverview] = useState<Record<string, unknown> | null>(null);
  const [posts, setPosts] = useState<Array<Record<string, unknown>>>([]);
  const [categories, setCategories] = useState<Array<{ _id: string; name: string; slug: string }>>([]);
  const [mediaItems, setMediaItems] = useState<Array<Record<string, unknown>>>([]);
  const [pages, setPages] = useState<Array<Record<string, unknown>>>([]);
  const [services, setServices] = useState<Array<Record<string, unknown>>>([]);
  const [projects, setProjects] = useState<Array<Record<string, unknown>>>([]);
  const [inquiries, setInquiries] = useState<Array<Record<string, unknown>>>([]);
  const [logs, setLogs] = useState<Array<Record<string, unknown>>>([]);
  const [notifications, setNotifications] = useState<Array<Record<string, unknown>>>([]);

  // Media upload
  const [mediaFolder, setMediaFolder] = useState('astrumpropel/services/ai');
  const [uploading, setUploading] = useState(false);

  // Confirm delete modal
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
  }>({ open: false, title: '', description: '', onConfirm: () => {} });

  // Blog Create/Edit modal
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [postForm, setPostForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '<p>Start writing...</p>',
    category: '',
    featuredImage: '',
    featuredImageAlt: '',
    status: 'DRAFT',
    metaTitle: '',
    metaDescription: '',
    focusKeyword: '',
  });

  // Service Create/Edit modal
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [serviceForm, setServiceForm] = useState({
    order: '10',
    title: '',
    slug: '',
    iconKey: 'cpu',
    imageUrl: '',
    shortDescription: '',
    fullDescription: '',
    featuresText: '',
    deliverablesText: '',
    published: true,
    featured: true,
  });

  // Project Create/Edit modal
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    category: 'AI & Automation',
    summary: '',
    description: '',
    challenge: '',
    solution: '',
    technologiesText: '',
    imageUrl: '',
    projectUrl: '',
    isDemo: true,
    featured: false,
    published: true,
  });

  // Inquiry View Details modal
  const [selectedInquiry, setSelectedInquiry] = useState<Record<string, unknown> | null>(null);
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquiryStatus, setInquiryStatus] = useState('NEW');

  // Dynamic CMS Page form
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [pageForm, setPageForm] = useState({ title: '', slug: '', description: '', status: 'DRAFT' });

  // Settings form
  const [settings, setSettings] = useState({
    companyName: 'AstrumPropel',
    tagline: 'Engineering Tomorrow. Empowering Innovation.',
    email: 'contact@astrumpropel.com',
    phone: '+91 62614 78315, +91 74151 45429',
    address: 'Bengaluru • Indore • Noida',
    heroHeading: 'Powering The Future Through Intelligent Technology.',
    primaryBg: '#020807',
    electricGreen: '#00D6A0',
    googleVerification: '',
    bingVerification: '',
  });

  const notify = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem('astrumpropel_admin_token');
    const savedUser = window.localStorage.getItem('astrumpropel_admin_user');
    if (saved) setToken(saved);
    if (savedUser) {
      try {
        setAdminUser(JSON.parse(savedUser));
      } catch {
        // ignore invalid json
      }
    }
  }, []);

  const authFetch = useCallback(
    async (path: string, init?: RequestInit) => {
      const res = await fetch(`${SITE_CONFIG.apiUrl}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
          ...(init?.headers || {}),
        },
      });
      if (res.status === 401) {
        window.localStorage.removeItem('astrumpropel_admin_token');
        window.localStorage.removeItem('astrumpropel_admin_user');
        setToken(null);
        throw new Error('Session expired. Please sign in again.');
      }
      return res;
    },
    [token],
  );

  const loadAll = useCallback(async () => {
    if (!token) return;
    try {
      const [ovR, postR, catR, medR, pgR, svcR, prjR, inqR, setR, logR, notR] =
        await Promise.allSettled([
          authFetch('/admin/overview'),
          authFetch('/blog/admin/all'),
          authFetch('/blog/categories'),
          authFetch('/media'),
          authFetch('/cms/pages/admin/all'),
          authFetch('/admin/services'),
          authFetch('/admin/projects'),
          authFetch('/admin/inquiries'),
          authFetch('/cms/settings'),
          authFetch('/cms/activity-logs'),
          authFetch('/enterprise/notifications'),
        ]);

      if (ovR.status === 'fulfilled' && ovR.value.ok) setOverview((await ovR.value.json()).data);
      if (postR.status === 'fulfilled' && postR.value.ok) setPosts((await postR.value.json()).data ?? []);
      if (catR.status === 'fulfilled' && catR.value.ok) setCategories((await catR.value.json()).data ?? []);
      if (medR.status === 'fulfilled' && medR.value.ok) setMediaItems((await medR.value.json()).data ?? []);
      if (pgR.status === 'fulfilled' && pgR.value.ok) setPages((await pgR.value.json()).data ?? []);
      if (svcR.status === 'fulfilled' && svcR.value.ok) setServices((await svcR.value.json()).data ?? []);
      if (prjR.status === 'fulfilled' && prjR.value.ok) setProjects((await prjR.value.json()).data ?? []);
      if (inqR.status === 'fulfilled' && inqR.value.ok) setInquiries((await inqR.value.json()).data ?? []);
      if (logR.status === 'fulfilled' && logR.value.ok) setLogs((await logR.value.json()).data ?? []);
      if (notR.status === 'fulfilled' && notR.value.ok) setNotifications((await notR.value.json()).data ?? []);
      if (setR.status === 'fulfilled' && setR.value.ok) {
        const s = (await setR.value.json()).data;
        if (s) {
          setSettings({
            companyName: s.company?.name || 'AstrumPropel',
            tagline: s.company?.tagline || '',
            email: s.company?.email || '',
            phone: s.company?.phone || '',
            address: s.company?.address || '',
            heroHeading: s.homepage?.hero?.heading || '',
            primaryBg: s.theme?.primaryBg || '#020807',
            electricGreen: s.theme?.electricGreen || '#00D6A0',
            googleVerification: s.seo?.googleVerification || '',
            bingVerification: s.seo?.bingVerification || '',
          });
        }
      }
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to load dashboard data.');
    }
  }, [token, authFetch, notify]);

  useEffect(() => {
    if (token) loadAll();
  }, [token, loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch(`${SITE_CONFIG.apiUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json().catch(() => null)) as {
        data?: { accessToken?: string; user?: AdminUser };
        message?: string;
      } | null;
      if (!res.ok || !json?.data?.accessToken) {
        throw new Error(json?.message || 'Invalid email or password.');
      }
      window.localStorage.setItem('astrumpropel_admin_token', json.data.accessToken);
      if (json.data.user) {
        window.localStorage.setItem('astrumpropel_admin_user', JSON.stringify(json.data.user));
        setAdminUser(json.data.user);
      }
      setToken(json.data.accessToken);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem('astrumpropel_admin_token');
    window.localStorage.removeItem('astrumpropel_admin_user');
    setToken(null);
    setAdminUser(null);
    setProfileOpen(false);
  };

  // Filtered lists with global search
  const q = globalSearch.trim().toLowerCase();
  const filteredPosts = useMemo(
    () =>
      !q
        ? posts
        : posts.filter(
            (p) =>
              String(p.title || '').toLowerCase().includes(q) ||
              String(p.slug || '').toLowerCase().includes(q),
          ),
    [posts, q],
  );
  const filteredServices = useMemo(
    () =>
      !q
        ? services
        : services.filter(
            (s) =>
              String(s.title || '').toLowerCase().includes(q) ||
              String(s.slug || '').toLowerCase().includes(q),
          ),
    [services, q],
  );
  const filteredProjects = useMemo(
    () =>
      !q
        ? projects
        : projects.filter(
            (p) =>
              String(p.title || '').toLowerCase().includes(q) ||
              String(p.category || '').toLowerCase().includes(q),
          ),
    [projects, q],
  );
  const filteredInquiries = useMemo(
    () =>
      !q
        ? inquiries
        : inquiries.filter(
            (i) =>
              String(i.fullName || '').toLowerCase().includes(q) ||
              String(i.email || '').toLowerCase().includes(q) ||
              String(i.serviceRequired || '').toLowerCase().includes(q),
          ),
    [inquiries, q],
  );

  // Real counts for Overview
  const publishedPostsCount = posts.filter((p) => p.status === 'PUBLISHED').length;
  const draftPostsCount = posts.filter((p) => p.status === 'DRAFT').length;
  const pendingInquiriesCount = inquiries.filter((i) => i.status === 'NEW').length;
  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // Blog CRUD Handlers
  const openCreatePost = () => {
    setEditingPostId(null);
    setPostForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '<p>Start writing...</p>',
      category: '',
      featuredImage: '',
      featuredImageAlt: '',
      status: 'DRAFT',
      metaTitle: '',
      metaDescription: '',
      focusKeyword: '',
    });
    setPostModalOpen(true);
  };

  const openEditPost = (p: Record<string, unknown>) => {
    setEditingPostId(String(p._id));
    const seo = (p.seo as Record<string, unknown>) || {};
    const cat = (p.category as Record<string, unknown>) || {};
    setPostForm({
      title: String(p.title || ''),
      slug: String(p.slug || ''),
      excerpt: String(p.excerpt || ''),
      content: String(p.content || ''),
      category: String(cat._id || p.category || ''),
      featuredImage: String(p.featuredImage || ''),
      featuredImageAlt: String(p.featuredImageAlt || ''),
      status: String(p.status || 'DRAFT'),
      metaTitle: String(seo.metaTitle || ''),
      metaDescription: String(seo.metaDescription || ''),
      focusKeyword: String(seo.focusKeyword || ''),
    });
    setPostModalOpen(true);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const slug =
        postForm.slug.trim() ||
        postForm.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
      const payload = {
        title: postForm.title.trim(),
        slug,
        excerpt: postForm.excerpt.trim(),
        content: postForm.content,
        ...(postForm.category ? { category: postForm.category } : {}),
        ...(postForm.featuredImage ? { featuredImage: postForm.featuredImage.trim() } : {}),
        featuredImageAlt: postForm.featuredImageAlt.trim(),
        status: postForm.status,
        seo: {
          metaTitle: postForm.metaTitle.trim(),
          metaDescription: postForm.metaDescription.trim(),
          focusKeyword: postForm.focusKeyword.trim(),
        },
      };
      const res = editingPostId
        ? await authFetch(`/blog/${editingPostId}`, { method: 'PATCH', body: JSON.stringify(payload) })
        : await authFetch('/blog', { method: 'POST', body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Unable to save blog post.');
      notify('success', editingPostId ? 'Blog post updated.' : 'Blog post created.');
      setPostModalOpen(false);
      loadAll();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Error saving post.');
    }
  };

  // Service CRUD Handlers
  const openCreateService = () => {
    setEditingServiceId(null);
    setServiceForm({
      order: String(services.length + 1).padStart(2, '0'),
      title: '',
      slug: '',
      iconKey: 'cpu',
      imageUrl: '',
      shortDescription: '',
      fullDescription: '',
      featuresText: '',
      deliverablesText: '',
      published: true,
      featured: true,
    });
    setServiceModalOpen(true);
  };

  const openEditService = (s: Record<string, unknown>) => {
    setEditingServiceId(String(s._id));
    setServiceForm({
      order: String(s.order || '01'),
      title: String(s.title || ''),
      slug: String(s.slug || ''),
      iconKey: String(s.iconKey || 'cpu'),
      imageUrl: String(s.imageUrl || ''),
      shortDescription: String(s.shortDescription || ''),
      fullDescription: String(s.fullDescription || ''),
      featuresText: Array.isArray(s.features) ? s.features.join('\n') : '',
      deliverablesText: Array.isArray(s.deliverables) ? s.deliverables.join('\n') : '',
      published: Boolean(s.published ?? true),
      featured: Boolean(s.featured ?? true),
    });
    setServiceModalOpen(true);
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        order: serviceForm.order.trim(),
        title: serviceForm.title.trim(),
        slug:
          serviceForm.slug.trim() ||
          serviceForm.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        iconKey: serviceForm.iconKey.trim() || 'cpu',
        shortDescription: serviceForm.shortDescription.trim(),
        fullDescription: serviceForm.fullDescription.trim(),
        features: serviceForm.featuresText
          .split('\n')
          .map((f) => f.trim())
          .filter(Boolean),
        deliverables: serviceForm.deliverablesText
          .split('\n')
          .map((d) => d.trim())
          .filter(Boolean),
        published: serviceForm.published,
        featured: serviceForm.featured,
      };
      const res = editingServiceId
        ? await authFetch(`/admin/services/${editingServiceId}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
          })
        : await authFetch('/admin/services', {
            method: 'POST',
            body: JSON.stringify(payload),
          });
      if (!res.ok) throw new Error('Unable to save service.');
      notify('success', editingServiceId ? 'Service updated.' : 'Service created.');
      setServiceModalOpen(false);
      loadAll();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Error saving service.');
    }
  };

  // Project CRUD Handlers
  const openCreateProject = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: '',
      slug: '',
      category: 'AI & Automation',
      summary: '',
      description: '',
      challenge: '',
      solution: '',
      technologiesText: '',
      imageUrl: '',
      projectUrl: '',
      isDemo: true,
      featured: false,
      published: true,
    });
    setProjectModalOpen(true);
  };

  const openEditProject = (p: Record<string, unknown>) => {
    setEditingProjectId(String(p._id));
    setProjectForm({
      title: String(p.title || ''),
      slug: String(p.slug || ''),
      category: String(p.category || 'AI & Automation'),
      summary: String(p.summary || ''),
      description: String(p.description || ''),
      challenge: String(p.challenge || ''),
      solution: String(p.solution || ''),
      technologiesText: Array.isArray(p.technologies) ? p.technologies.join(', ') : '',
      imageUrl: String(p.imageUrl || ''),
      projectUrl: String(p.projectUrl || ''),
      isDemo: Boolean(p.isDemo ?? true),
      featured: Boolean(p.featured ?? false),
      published: Boolean(p.published ?? true),
    });
    setProjectModalOpen(true);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: projectForm.title.trim(),
        slug:
          projectForm.slug.trim() ||
          projectForm.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        category: projectForm.category.trim(),
        summary: projectForm.summary.trim(),
        description: projectForm.description.trim(),
        challenge: projectForm.challenge.trim(),
        solution: projectForm.solution.trim(),
        technologies: projectForm.technologiesText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        ...(projectForm.imageUrl ? { imageUrl: projectForm.imageUrl.trim() } : {}),
        isDemo: projectForm.isDemo,
        featured: projectForm.featured,
        published: projectForm.published,
      };
      const res = editingProjectId
        ? await authFetch(`/admin/projects/${editingProjectId}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
          })
        : await authFetch('/admin/projects', {
            method: 'POST',
            body: JSON.stringify(payload),
          });
      if (!res.ok) throw new Error('Unable to save project.');
      notify('success', editingProjectId ? 'Project updated.' : 'Project created.');
      setProjectModalOpen(false);
      loadAll();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Error saving project.');
    }
  };

  // Inquiry Handlers
  const openInquiry = (inq: Record<string, unknown>) => {
    setSelectedInquiry(inq);
    setInquiryNotes(String(inq.notes || ''));
    setInquiryStatus(String(inq.status || 'NEW'));
  };

  const saveInquiryUpdate = async () => {
    if (!selectedInquiry) return;
    try {
      const res = await authFetch(`/admin/inquiries/${String(selectedInquiry._id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: inquiryStatus, notes: inquiryNotes }),
      });
      if (!res.ok) throw new Error('Unable to update inquiry.');
      notify('success', 'Inquiry updated.');
      setSelectedInquiry(null);
      loadAll();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update inquiry.');
    }
  };

  // Cloudinary Signed Upload
  const handleCloudinaryUpload = async (file: File) => {
    setUploading(true);
    try {
      const sigRes = await authFetch('/media/signature', {
        method: 'POST',
        body: JSON.stringify({ folder: mediaFolder }),
      });
      if (!sigRes.ok) {
        const err = await sigRes.json().catch(() => null);
        throw new Error(err?.message || 'Cloudinary signature failed.');
      }
      const { data: sig } = await sigRes.json();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', sig.apiKey);
      formData.append('timestamp', String(sig.timestamp));
      formData.append('signature', sig.signature);
      formData.append('folder', sig.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`,
        { method: 'POST', body: formData },
      );
      if (!uploadRes.ok) throw new Error('Cloudinary upload failed.');
      const uploaded = await uploadRes.json();

      await authFetch('/media', {
        method: 'POST',
        body: JSON.stringify({
          publicId: uploaded.public_id,
          url: uploaded.url,
          secureUrl: uploaded.secure_url,
          fileName: file.name,
          fileType: uploaded.resource_type === 'video' ? 'video' : 'image',
          folder: mediaFolder,
          width: uploaded.width,
          height: uploaded.height,
          fileSize: uploaded.bytes,
          format: uploaded.format,
        }),
      });
      notify('success', 'Uploaded to Cloudinary & saved to MongoDB.');
      loadAll();
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // LOGIN SCREEN (independent — no public navbar/footer)
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#020807] px-5">
        <div className="glass-panel w-full max-w-md rounded-3xl border border-[#00D6A0]/25 p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/images/astrumpropel-logo.png"
                alt="Astrum Propel Logo"
                fill
                sizes="48px" className="logo-dark object-contain" priority /> <Image src="/images/astrumpropel-logo-green.png" alt="Astrum Propel Logo" fill sizes="48px" className="logo-light object-contain" priority
              />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">
                Astrum{' '}<span className="text-[#00D6A0]">Propel</span>
              </p>
              <p className="text-[11px] tracking-widest text-[#00D6A0] uppercase">Admin Portal</p>
            </div>
          </div>

          <h1 className="font-display text-2xl font-semibold text-white">Sign in to Control Center</h1>
          <p className="mt-1.5 text-sm text-[#A5B8B1]">
            Manage content, services, projects, blog, media, and inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-xs text-[#A5B8B1]">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@astrumpropel.com"
                className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs text-[#A5B8B1]">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-3 text-sm text-white focus:border-[#00D6A0] focus:outline-none"
              />
            </div>
            {authError && (
              <p className="rounded-xl border border-red-500/35 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-300">
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00D6A0] py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3] disabled:opacity-60"
            >
              <FiLock className="h-4 w-4" />
              <span>{authLoading ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pageTitleMap: Record<Tab, string> = {
    overview: 'Dashboard Overview',
    analytics: 'Advanced Analytics',
    blog: 'Blog Management',
    comments: 'Blog Comments Moderation',
    services: 'Services Management',
    projects: 'Projects Management',
    store: 'Store & College Projects',
    inquiries: 'Inquiry Management',
    media: 'Cloudinary Media Library',
    pages: 'CMS Pages',
    settings: 'Theme & SEO Settings',
    logs: 'Activity Logs',
  };

  return (
    <div className="flex min-h-screen bg-[#020807] text-white">
      {/* Desktop Independent Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-[#00D6A0]/15 bg-[#041512]/90 transition-all duration-300 lg:flex ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[250px]'
        }`}
      >
        <div className="flex h-[65px] items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="relative h-11 w-11 shrink-0 rounded-2xl border border-emerald-400/40 bg-emerald-600/90 p-1 shadow-lg">
              <Image
                src="/images/astrumpropel-logo.png"
                alt="Astrum Propel Logo"
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            {!sidebarCollapsed && (
              <span className="font-display truncate text-base font-semibold text-white">
                Astrum<span className="text-[#00D6A0]">Admin</span>
              </span>
            )}
          </div>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.heading}>
              {!sidebarCollapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#A5B8B1]/65 uppercase">
                  {group.heading}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={sidebarCollapsed ? item.label : undefined}
                      onClick={() => setTab(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                        active
                          ? 'bg-[#00D6A0] text-[#020807] shadow-[0_0_20px_rgba(0,214,160,0.22)]'
                          : 'text-[#A5B8B1] hover:bg-[#003F35]/50 hover:text-white'
                      } ${sidebarCollapsed ? 'justify-center' : ''}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2 text-xs text-[#A5B8B1] hover:border-[#00D6A0]/40 hover:text-white"
          >
            {sidebarCollapsed ? <FiChevronRight className="h-4 w-4" /> : <FiChevronLeft className="h-4 w-4" />}
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-[90] flex lg:hidden">
          <div className="fixed inset-0 bg-black/75" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative z-10 flex w-[260px] flex-col border-r border-[#00D6A0]/20 bg-[#041512]">
            <div className="flex h-[65px] items-center justify-between border-b border-white/10 px-4">
              <span className="font-display text-base font-semibold text-white">
                Astrum<span className="text-[#00D6A0]">Admin</span>
              </span>
              <button type="button" onClick={() => setMobileSidebarOpen(false)} className="text-[#A5B8B1]">
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#A5B8B1]/65 uppercase">
                    {group.heading}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTab(item.id);
                          setMobileSidebarOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium ${
                          active ? 'bg-[#00D6A0] text-[#020807]' : 'text-[#A5B8B1] hover:bg-[#003F35]/50'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Independent Sticky Admin Header */}
        <header className="sticky top-0 z-40 flex h-[65px] items-center justify-between gap-4 border-b border-[#00D6A0]/15 bg-[#020807]/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-[#A5B8B1] lg:hidden"
            >
              <FiMenu className="h-4 w-4" />
            </button>
            <div className="relative hidden sm:block">
              <FiSearch className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A5B8B1]/60" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search posts, services, projects, inquiries..."
                className="w-64 rounded-xl border border-[#00D6A0]/20 bg-[#041512]/80 py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#A5B8B1]/50 focus:border-[#00D6A0] focus:outline-none md:w-80"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-[#041512] px-3 py-2 text-xs text-[#A5B8B1] hover:border-[#00D6A0]/40 hover:text-white sm:inline-flex"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              <span>View Site</span>
            </a>
            <button
              type="button"
              onClick={loadAll}
              title="Refresh data"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#041512] text-[#A5B8B1] hover:border-[#00D6A0]/50 hover:text-[#00D6A0]"
            >
              <FiRefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTab('inquiries')}
              title="Pending inquiries"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#041512] text-[#A5B8B1] hover:border-[#00D6A0]/50 hover:text-white"
            >
              <FiBell className="h-4 w-4" />
              {(pendingInquiriesCount + unreadNotifCount) > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#00D6A0] px-1 text-[10px] font-bold text-[#020807]">
                  {pendingInquiriesCount + unreadNotifCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2.5 rounded-xl border border-[#00D6A0]/20 bg-[#041512] px-3 py-1.5 text-left hover:border-[#00D6A0]/50"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#00D6A0] text-xs font-bold text-[#020807]">
                  {(adminUser?.name || 'A').charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold text-white">{adminUser?.name || 'Super Admin'}</p>
                  <p className="text-[10px] text-[#00D6A0]">{adminUser?.role || 'SUPER_ADMIN'}</p>
                </div>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-[#00D6A0]/25 bg-[#041512] p-1.5 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('settings');
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#A5B8B1] hover:bg-[#003F35]/60 hover:text-white"
                  >
                    <FiSettings className="h-3.5 w-3.5" />
                    <span>Account Settings</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-400 hover:bg-red-950/50"
                  >
                    <FiLogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {/* Breadcrumb & Title */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] tracking-widest text-[#A5B8B1] uppercase">
                Admin <span className="mx-1 text-[#00D6A0]">/</span> {pageTitleMap[tab]}
              </p>
              <h1 className="font-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                {pageTitleMap[tab]}
              </h1>
            </div>

            {tab === 'blog' && (
              <button
                type="button"
                onClick={openCreatePost}
                className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3]"
              >
                <FiPlus className="h-4 w-4" />
                <span>New Blog Post</span>
              </button>
            )}
            {tab === 'services' && (
              <button
                type="button"
                onClick={openCreateService}
                className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3]"
              >
                <FiPlus className="h-4 w-4" />
                <span>New Service</span>
              </button>
            )}
            {tab === 'projects' && (
              <button
                type="button"
                onClick={openCreateProject}
                className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3]"
              >
                <FiPlus className="h-4 w-4" />
                <span>New Project</span>
              </button>
            )}
          </div>

          {toast && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                toast.type === 'success'
                  ? 'border-[#00D6A0]/40 bg-[#003F35]/55 text-[#00D6A0]'
                  : 'border-red-500/40 bg-red-950/50 text-red-300'
              }`}
            >
              {toast.text}
            </div>
          )}

          {/* ANALYTICS */}
          {tab === 'analytics' && <AnalyticsPanel token={token} />}
          {tab === 'comments' && <CommentsManagerPanel token={token} />}
          {tab === 'store' && <StoreManagerPanel token={token} />}

          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Total Blog Posts', value: posts.length },
                  { label: 'Published Posts', value: publishedPostsCount },
                  { label: 'Draft Posts', value: draftPostsCount },
                  { label: 'Total Services', value: services.length },
                  { label: 'Total Projects', value: projects.length },
                  { label: 'Total Inquiries', value: inquiries.length },
                  { label: 'Pending Inquiries', value: pendingInquiriesCount },
                  { label: 'Media Assets', value: mediaItems.length },
                ].map((stat) => (
                  <div key={stat.label} className="glass-panel rounded-2xl p-5">
                    <p className="text-[11px] font-medium tracking-wider text-[#A5B8B1] uppercase">
                      {stat.label}
                    </p>
                    <p className="font-display mt-2 text-3xl font-semibold text-[#00D6A0]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={openCreatePost} className="rounded-xl border border-[#00D6A0]/30 bg-[#041512] px-4 py-2.5 text-xs font-medium text-[#00D6A0] hover:bg-[#003F35]/60">
                  + Create Blog Post
                </button>
                <button type="button" onClick={openCreateService} className="rounded-xl border border-[#00D6A0]/30 bg-[#041512] px-4 py-2.5 text-xs font-medium text-[#00D6A0] hover:bg-[#003F35]/60">
                  + Add Service
                </button>
                <button type="button" onClick={openCreateProject} className="rounded-xl border border-[#00D6A0]/30 bg-[#041512] px-4 py-2.5 text-xs font-medium text-[#00D6A0] hover:bg-[#003F35]/60">
                  + Add Project
                </button>
                <button type="button" onClick={() => setTab('media')} className="rounded-xl border border-[#00D6A0]/30 bg-[#041512] px-4 py-2.5 text-xs font-medium text-[#00D6A0] hover:bg-[#003F35]/60">
                  Upload Media
                </button>
              </div>

              {/* Real MongoDB Distribution Bars */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display text-base font-semibold text-white">Content Distribution (Live DB)</h2>
                  <div className="mt-5 space-y-4">
                    {[
                      { label: 'Services', count: services.length, max: Math.max(10, services.length) },
                      { label: 'Projects', count: projects.length, max: Math.max(10, projects.length) },
                      { label: 'Published Blog Posts', count: publishedPostsCount, max: Math.max(10, posts.length) },
                      { label: 'Contact Inquiries', count: inquiries.length, max: Math.max(10, inquiries.length) },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-[#A5B8B1]">{row.label}</span>
                          <span className="font-semibold text-[#00D6A0]">{row.count}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#00D6A0]"
                            style={{ width: `${Math.min(100, (row.count / row.max) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display text-base font-semibold text-white">Recent Inquiries</h2>
                  {inquiries.length === 0 ? (
                    <p className="mt-4 text-xs text-[#A5B8B1]">No inquiries received yet.</p>
                  ) : (
                    <div className="mt-4 space-y-2.5">
                      {inquiries.slice(0, 5).map((inq) => (
                        <button
                          key={String(inq._id)}
                          type="button"
                          onClick={() => openInquiry(inq)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#020807]/60 px-4 py-3 text-left transition hover:border-[#00D6A0]/40"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white">{String(inq.fullName)}</p>
                            <p className="truncate text-[11px] text-[#A5B8B1]">{String(inq.serviceRequired)}</p>
                          </div>
                          <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(String(inq.status))}`}>
                            {String(inq.status)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-[11px] text-[#A5B8B1]/70">
                Database Engine: {String((overview?.integrations as Record<string, Record<string, unknown>>)?.database?.engine || 'MongoDB + Mongoose')} &bull; Active Subscribers: {Number(overview?.subscribersCount ?? 0)}
              </p>
            </div>
          )}

          {/* BLOG TABLE */}
          {tab === 'blog' && (
            <div className="glass-panel overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-white/10 bg-[#041512]/80 text-[11px] tracking-wider text-[#A5B8B1] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Title</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Views</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredPosts.map((p) => {
                    const id = String(p._id);
                    const isPub = p.status === 'PUBLISHED';
                    return (
                      <tr key={id} className="hover:bg-[#003F35]/20">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">{String(p.title)}</p>
                          <p className="text-[11px] text-[#00D6A0]">/blog/{String(p.slug)}</p>
                        </td>
                        <td className="px-5 py-4 text-[#A5B8B1]">
                          {String((p.category as Record<string, unknown>)?.name || '—')}
                        </td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(String(p.status))}`}>
                            {String(p.status)}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#A5B8B1]">{Number(p.views ?? 0)}</td>
                        <td className="px-5 py-4 text-right">
                          <ActionMenu
                            items={[
                              {
                                label: 'View',
                                icon: <FiEye className="h-3.5 w-3.5" />,
                                onClick: () => window.open(`/blog/${String(p.slug)}`, '_blank'),
                              },
                              {
                                label: 'Edit',
                                icon: <FiEdit2 className="h-3.5 w-3.5" />,
                                onClick: () => openEditPost(p),
                              },
                              {
                                label: isPub ? 'Unpublish' : 'Publish',
                                icon: <FiCheck className="h-3.5 w-3.5" />,
                                onClick: async () => {
                                  await authFetch(`/blog/${id}`, {
                                    method: 'PATCH',
                                    body: JSON.stringify({ status: isPub ? 'DRAFT' : 'PUBLISHED' }),
                                  });
                                  notify('success', isPub ? 'Post moved to Draft.' : 'Post published.');
                                  loadAll();
                                },
                              },
                              {
                                label: 'Duplicate',
                                icon: <FiCopy className="h-3.5 w-3.5" />,
                                onClick: async () => {
                                  await authFetch('/blog', {
                                    method: 'POST',
                                    body: JSON.stringify({
                                      title: `${String(p.title)} (Copy)`,
                                      slug: `${String(p.slug)}-copy-${Date.now().toString().slice(-4)}`,
                                      excerpt: String(p.excerpt || ''),
                                      content: String(p.content || ''),
                                      status: 'DRAFT',
                                    }),
                                  });
                                  notify('success', 'Blog post duplicated as Draft.');
                                  loadAll();
                                },
                              },
                              {
                                label: 'Delete',
                                icon: <FiTrash2 className="h-3.5 w-3.5" />,
                                danger: true,
                                onClick: () =>
                                  setConfirmState({
                                    open: true,
                                    title: 'Delete Blog Post?',
                                    description: `Are you sure you want to permanently delete "${String(p.title)}"?`,
                                    onConfirm: async () => {
                                      await authFetch(`/blog/${id}`, { method: 'DELETE' });
                                      setConfirmState((s) => ({ ...s, open: false }));
                                      notify('success', 'Blog post deleted.');
                                      loadAll();
                                    },
                                  }),
                              },
                            ]}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* SERVICES TABLE */}
          {tab === 'services' && (
            <div className="glass-panel overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-white/10 bg-[#041512]/80 text-[11px] tracking-wider text-[#A5B8B1] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Service</th>
                    <th className="px-5 py-3.5">Slug</th>
                    <th className="px-5 py-3.5">Order</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredServices.map((s) => {
                    const id = String(s._id);
                    const active = Boolean(s.published);
                    return (
                      <tr key={id} className="hover:bg-[#003F35]/20">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#041512]">
                              <Image
                                src={String(s.imageUrl || `/images/services/${String(s.slug)}.${String(s.slug) === '3d-printing' ? 'jpg' : 'webp'}`)}
                                alt={String(s.title)}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <span className="font-semibold text-white">{String(s.title)}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-[#00D6A0]">/{String(s.slug)}</td>
                        <td className="px-5 py-4 text-[#A5B8B1]">{String(s.order)}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(active ? 'ACTIVE' : 'INACTIVE')}`}>
                            {active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <ActionMenu
                            items={[
                              { label: 'View', icon: <FiEye className="h-3.5 w-3.5" />, onClick: () => window.open(`/services/${String(s.slug)}`, '_blank') },
                              { label: 'Edit', icon: <FiEdit2 className="h-3.5 w-3.5" />, onClick: () => openEditService(s) },
                              {
                                label: active ? 'Deactivate' : 'Activate',
                                icon: <FiCheck className="h-3.5 w-3.5" />,
                                onClick: async () => {
                                  await authFetch(`/admin/services/${id}`, {
                                    method: 'PATCH',
                                    body: JSON.stringify({ published: !active }),
                                  });
                                  notify('success', 'Service status updated.');
                                  loadAll();
                                },
                              },
                              {
                                label: 'Delete',
                                icon: <FiTrash2 className="h-3.5 w-3.5" />,
                                danger: true,
                                onClick: () =>
                                  setConfirmState({
                                    open: true,
                                    title: 'Delete Service?',
                                    description: `Delete "${String(s.title)}" from MongoDB?`,
                                    onConfirm: async () => {
                                      await authFetch(`/admin/services/${id}`, { method: 'DELETE' });
                                      setConfirmState((c) => ({ ...c, open: false }));
                                      notify('success', 'Service deleted.');
                                      loadAll();
                                    },
                                  }),
                              },
                            ]}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* PROJECTS TABLE */}
          {tab === 'projects' && (
            <div className="glass-panel overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-white/10 bg-[#041512]/80 text-[11px] tracking-wider text-[#A5B8B1] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Project</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProjects.map((p) => {
                    const id = String(p._id);
                    const pub = Boolean(p.published);
                    return (
                      <tr key={id} className="hover:bg-[#003F35]/20">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">{String(p.title)}</p>
                          <p className="text-[11px] text-[#00D6A0]">/projects/{String(p.slug)}</p>
                        </td>
                        <td className="px-5 py-4 text-[#A5B8B1]">{String(p.category)}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(pub ? 'PUBLISHED' : 'DRAFT')}`}>
                            {pub ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <ActionMenu
                            items={[
                              { label: 'View', icon: <FiEye className="h-3.5 w-3.5" />, onClick: () => window.open(`/projects/${String(p.slug)}`, '_blank') },
                              { label: 'Edit', icon: <FiEdit2 className="h-3.5 w-3.5" />, onClick: () => openEditProject(p) },
                              {
                                label: pub ? 'Unpublish' : 'Publish',
                                icon: <FiCheck className="h-3.5 w-3.5" />,
                                onClick: async () => {
                                  await authFetch(`/admin/projects/${id}`, {
                                    method: 'PATCH',
                                    body: JSON.stringify({ published: !pub }),
                                  });
                                  notify('success', 'Project status updated.');
                                  loadAll();
                                },
                              },
                              {
                                label: 'Delete',
                                icon: <FiTrash2 className="h-3.5 w-3.5" />,
                                danger: true,
                                onClick: () =>
                                  setConfirmState({
                                    open: true,
                                    title: 'Delete Project?',
                                    description: `Delete "${String(p.title)}"?`,
                                    onConfirm: async () => {
                                      await authFetch(`/admin/projects/${id}`, { method: 'DELETE' });
                                      setConfirmState((c) => ({ ...c, open: false }));
                                      notify('success', 'Project deleted.');
                                      loadAll();
                                    },
                                  }),
                              },
                            ]}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* INQUIRIES TABLE */}
          {tab === 'inquiries' && (
            <div className="glass-panel overflow-x-auto rounded-2xl">
              <table className="w-full min-w-[740px] text-left text-xs">
                <thead className="border-b border-white/10 bg-[#041512]/80 text-[11px] tracking-wider text-[#A5B8B1] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Name</th>
                    <th className="px-5 py-3.5">Email</th>
                    <th className="px-5 py-3.5">Phone</th>
                    <th className="px-5 py-3.5">Subject / Service</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-[#A5B8B1]">
                        No inquiries found.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((inq) => {
                      const id = String(inq._id);
                      return (
                        <tr key={id} className="hover:bg-[#003F35]/20">
                          <td className="px-5 py-4 font-semibold text-white">{String(inq.fullName)}</td>
                          <td className="px-5 py-4 text-[#00D6A0]">{String(inq.email)}</td>
                          <td className="px-5 py-4 text-[#A5B8B1]">{String(inq.phone || '—')}</td>
                          <td className="px-5 py-4 text-[#A5B8B1]">{String(inq.serviceRequired)}</td>
                          <td className="px-5 py-4">
                            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(String(inq.status))}`}>
                              {String(inq.status)}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <ActionMenu
                              items={[
                                { label: 'View Details', icon: <FiEye className="h-3.5 w-3.5" />, onClick: () => openInquiry(inq) },
                                {
                                  label: 'Mark as Read',
                                  icon: <FiCheck className="h-3.5 w-3.5" />,
                                  onClick: async () => {
                                    await authFetch(`/admin/inquiries/${id}`, {
                                      method: 'PATCH',
                                      body: JSON.stringify({ status: 'READ' }),
                                    });
                                    notify('success', 'Inquiry marked as read.');
                                    loadAll();
                                  },
                                },
                                {
                                  label: 'Delete',
                                  icon: <FiTrash2 className="h-3.5 w-3.5" />,
                                  danger: true,
                                  onClick: () =>
                                    setConfirmState({
                                      open: true,
                                      title: 'Delete Inquiry?',
                                      description: `Delete inquiry from "${String(inq.fullName)}"?`,
                                      onConfirm: async () => {
                                        await authFetch(`/admin/inquiries/${id}`, { method: 'DELETE' });
                                        setConfirmState((c) => ({ ...c, open: false }));
                                        notify('success', 'Inquiry deleted.');
                                        loadAll();
                                      },
                                    }),
                                },
                              ]}
                            />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* CLOUDINARY MEDIA */}
          {tab === 'media' && (
            <div className="space-y-6">
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={mediaFolder}
                    onChange={(e) => setMediaFolder(e.target.value)}
                    className="rounded-xl border border-[#00D6A0]/25 bg-[#020807] px-4 py-2.5 text-xs text-white"
                  >
                    {CLOUDINARY_FOLDERS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <label className="cursor-pointer rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807]">
                    {uploading ? 'Uploading...' : 'Upload Image / Video'}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleCloudinaryUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mediaItems.map((m) => (
                  <div key={String(m._id)} className="glass-panel rounded-2xl p-4">
                    <p className="truncate text-xs font-semibold text-white">{String(m.fileName)}</p>
                    <p className="mt-1 truncate text-[11px] text-[#00D6A0]">{String(m.folder)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(String(m.secureUrl));
                          notify('success', 'URL copied.');
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#00D6A0]/30 px-2.5 py-1 text-[11px] text-[#00D6A0]"
                      >
                        <FiCopy className="h-3 w-3" />
                        Copy URL
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            open: true,
                            title: 'Delete Media Asset?',
                            description: 'This deletes the asset from Cloudinary and MongoDB.',
                            onConfirm: async () => {
                              await authFetch(`/media/${String(m._id)}`, { method: 'DELETE' });
                              setConfirmState((c) => ({ ...c, open: false }));
                              notify('success', 'Media deleted.');
                              loadAll();
                            },
                          })
                        }
                        className="rounded-lg border border-red-500/30 p-1.5 text-red-400"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CMS PAGES */}
          {tab === 'pages' && (
            <div className="space-y-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const slug =
                    pageForm.slug.trim() ||
                    pageForm.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/^-|-$/g, '');
                  const payload = {
                    title: pageForm.title.trim(),
                    slug,
                    description: pageForm.description.trim(),
                    status: pageForm.status,
                  };
                  const res = editingPageId
                    ? await authFetch(`/cms/pages/${editingPageId}`, {
                        method: 'PATCH',
                        body: JSON.stringify(payload),
                      })
                    : await authFetch('/cms/pages', {
                        method: 'POST',
                        body: JSON.stringify({ ...payload, sections: [] }),
                      });
                  if (res.ok) {
                    notify('success', editingPageId ? 'CMS page updated.' : 'CMS page created.');
                    setEditingPageId(null);
                    setPageForm({ title: '', slug: '', description: '', status: 'DRAFT' });
                    loadAll();
                  } else {
                    notify('error', 'Failed to save CMS page.');
                  }
                }}
                className="glass-panel space-y-4 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-white">
                    {editingPageId ? 'Edit CMS Page' : 'Create CMS Page'}
                  </h2>
                  {editingPageId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPageId(null);
                        setPageForm({ title: '', slug: '', description: '', status: 'DRAFT' });
                      }}
                      className="text-xs text-[#A5B8B1] hover:text-white"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-4">
                  <input required placeholder="Page Title *" value={pageForm.title} onChange={(e) => setPageForm({ ...pageForm, title: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
                  <input placeholder="slug (auto if blank)" value={pageForm.slug} onChange={(e) => setPageForm({ ...pageForm, slug: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
                  <select value={pageForm.status} onChange={(e) => setPageForm({ ...pageForm, status: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                  <button type="submit" className="rounded-xl bg-[#00D6A0] px-4 py-2.5 text-xs font-semibold text-[#020807]">
                    {editingPageId ? 'Update Page' : 'Create Page'}
                  </button>
                </div>
                <input placeholder="Short page description (optional)" value={pageForm.description} onChange={(e) => setPageForm({ ...pageForm, description: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
              </form>

              <div className="glass-panel overflow-x-auto rounded-2xl">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-[#041512]/80 text-[11px] tracking-wider text-[#A5B8B1] uppercase">
                    <tr>
                      <th className="px-5 py-3.5">Page Title</th>
                      <th className="px-5 py-3.5">URL Slug</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {pages.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-5 py-8 text-center text-[#A5B8B1]">
                          No CMS pages created yet.
                        </td>
                      </tr>
                    ) : (
                      pages.map((pg) => {
                        const id = String(pg._id);
                        const isPub = pg.status === 'PUBLISHED';
                        return (
                          <tr key={id} className="hover:bg-[#003F35]/20">
                            <td className="px-5 py-4 font-semibold text-white">{String(pg.title)}</td>
                            <td className="px-5 py-4 text-[#00D6A0]">/{String(pg.slug)}</td>
                            <td className="px-5 py-4">
                              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(String(pg.status))}`}>
                                {String(pg.status)}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <ActionMenu
                                items={[
                                  {
                                    label: 'View Page',
                                    icon: <FiEye className="h-3.5 w-3.5" />,
                                    onClick: () => window.open(`/${String(pg.slug)}`, '_blank'),
                                  },
                                  {
                                    label: 'Edit',
                                    icon: <FiEdit2 className="h-3.5 w-3.5" />,
                                    onClick: () => {
                                      setEditingPageId(id);
                                      setPageForm({
                                        title: String(pg.title || ''),
                                        slug: String(pg.slug || ''),
                                        description: String(pg.description || ''),
                                        status: String(pg.status || 'DRAFT'),
                                      });
                                    },
                                  },
                                  {
                                    label: isPub ? 'Unpublish' : 'Publish',
                                    icon: <FiCheck className="h-3.5 w-3.5" />,
                                    onClick: async () => {
                                      await authFetch(`/cms/pages/${id}`, {
                                        method: 'PATCH',
                                        body: JSON.stringify({ status: isPub ? 'DRAFT' : 'PUBLISHED' }),
                                      });
                                      notify('success', isPub ? 'Page unpublished (Draft).' : 'Page published live!');
                                      loadAll();
                                    },
                                  },
                                  {
                                    label: 'Delete',
                                    icon: <FiTrash2 className="h-3.5 w-3.5" />,
                                    danger: true,
                                    onClick: () =>
                                      setConfirmState({
                                        open: true,
                                        title: 'Delete CMS Page?',
                                        description: `Delete "/${String(pg.slug)}" permanently?`,
                                        onConfirm: async () => {
                                          await authFetch(`/cms/pages/${id}`, { method: 'DELETE' });
                                          setConfirmState((c) => ({ ...c, open: false }));
                                          notify('success', 'CMS page deleted.');
                                          loadAll();
                                        },
                                      }),
                                  },
                                ]}
                              />
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* THEME & SEO SETTINGS */}
          {tab === 'settings' && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await authFetch('/cms/settings', {
                  method: 'PATCH',
                  body: JSON.stringify({
                    'company.name': settings.companyName,
                    'company.tagline': settings.tagline,
                    'company.email': settings.email,
                    'company.phone': settings.phone,
                    'company.address': settings.address,
                    'homepage.hero.heading': settings.heroHeading,
                    'theme.primaryBg': settings.primaryBg,
                    'theme.electricGreen': settings.electricGreen,
                    'seo.googleVerification': settings.googleVerification,
                    'seo.bingVerification': settings.bingVerification,
                  }),
                });
                if (res.ok) notify('success', 'Global settings saved to MongoDB.');
                else notify('error', 'Failed to save settings.');
              }}
              className="glass-panel space-y-4 rounded-2xl p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input value={settings.companyName} onChange={(e) => setSettings({ ...settings, companyName: e.target.value })} placeholder="Company Name" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
                <input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} placeholder="Tagline" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
                <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} placeholder="Official Email" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
                <input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} placeholder="Phones" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
                <input value={settings.googleVerification} onChange={(e) => setSettings({ ...settings, googleVerification: e.target.value })} placeholder="Google Search Console Code" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
                <input value={settings.bingVerification} onChange={(e) => setSettings({ ...settings, bingVerification: e.target.value })} placeholder="Bing Verification Code" className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              </div>
              <button type="submit" className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]">Save Settings</button>
            </form>
          )}

          {/* ACTIVITY LOGS */}
          {tab === 'logs' && (
            <div className="glass-panel rounded-2xl p-6 space-y-2">
              {logs.length === 0 ? (
                <p className="text-xs text-[#A5B8B1]">No activity logs recorded yet.</p>
              ) : (
                logs.map((l) => (
                  <p key={String(l._id)} className="border-b border-white/5 pb-2 text-xs text-[#A5B8B1]">
                    <span className="font-semibold text-[#00D6A0]">{String(l.action)}</span> {String(l.entity)} by <span className="text-white">{String(l.actorEmail)}</span>
                  </p>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {/* BLOG CREATE / EDIT MODAL */}
      {postModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form onSubmit={savePost} className="glass-panel my-8 w-full max-w-3xl space-y-4 rounded-3xl border border-[#00D6A0]/30 bg-[#041512] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                {editingPostId ? 'Edit Blog Post' : 'Create Blog Post'}
              </h2>
              <button type="button" onClick={() => setPostModalOpen(false)} className="text-[#A5B8B1] hover:text-white">
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Title *" value={postForm.title} onChange={(e) => setPostForm({ ...postForm, title: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input placeholder="URL slug" value={postForm.slug} onChange={(e) => setPostForm({ ...postForm, slug: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <select value={postForm.category} onChange={(e) => setPostForm({ ...postForm, category: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white">
                <option value="">Select Category</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              <select value={postForm.status} onChange={(e) => setPostForm({ ...postForm, status: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="SCHEDULED">Scheduled</option>
              </select>
            </div>
            <input required placeholder="Excerpt / summary *" value={postForm.excerpt} onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            <TiptapEditor value={postForm.content} onChange={(html) => setPostForm({ ...postForm, content: html })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <input placeholder="SEO Meta Title" value={postForm.metaTitle} onChange={(e) => setPostForm({ ...postForm, metaTitle: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
              <input placeholder="Focus Keyword" value={postForm.focusKeyword} onChange={(e) => setPostForm({ ...postForm, focusKeyword: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setPostModalOpen(false)} className="rounded-full border border-white/15 px-5 py-2.5 text-xs text-[#A5B8B1]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]">Save Post</button>
            </div>
          </form>
        </div>
      )}

      {/* SERVICE CREATE / EDIT MODAL */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form onSubmit={saveService} className="glass-panel my-8 w-full max-w-2xl space-y-4 rounded-3xl border border-[#00D6A0]/30 bg-[#041512] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                {editingServiceId ? 'Edit Service' : 'Create Service'}
              </h2>
              <button type="button" onClick={() => setServiceModalOpen(false)} className="text-[#A5B8B1]"><FiX className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <input required placeholder="Order (01)" value={serviceForm.order} onChange={(e) => setServiceForm({ ...serviceForm, order: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input required placeholder="Service Title *" value={serviceForm.title} onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white sm:col-span-2" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input placeholder="Slug" value={serviceForm.slug} onChange={(e) => setServiceForm({ ...serviceForm, slug: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input placeholder="Icon Key (cpu, robot, code...)" value={serviceForm.iconKey} onChange={(e) => setServiceForm({ ...serviceForm, iconKey: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            </div>
            <input required placeholder="Short Description *" value={serviceForm.shortDescription} onChange={(e) => setServiceForm({ ...serviceForm, shortDescription: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            <textarea required rows={3} placeholder="Full Description *" value={serviceForm.fullDescription} onChange={(e) => setServiceForm({ ...serviceForm, fullDescription: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            <div className="grid gap-4 sm:grid-cols-2">
              <textarea rows={3} placeholder="Features (one per line)" value={serviceForm.featuresText} onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
              <textarea rows={3} placeholder="Deliverables (one per line)" value={serviceForm.deliverablesText} onChange={(e) => setServiceForm({ ...serviceForm, deliverablesText: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
            </div>
            <label className="flex items-center gap-2 text-xs text-[#A5B8B1]">
              <input type="checkbox" checked={serviceForm.published} onChange={(e) => setServiceForm({ ...serviceForm, published: e.target.checked })} />
              Active / Published
            </label>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setServiceModalOpen(false)} className="rounded-full border border-white/15 px-5 py-2.5 text-xs text-[#A5B8B1]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]">Save Service</button>
            </div>
          </form>
        </div>
      )}

      {/* PROJECT CREATE / EDIT MODAL */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form onSubmit={saveProject} className="glass-panel my-8 w-full max-w-2xl space-y-4 rounded-3xl border border-[#00D6A0]/30 bg-[#041512] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                {editingProjectId ? 'Edit Project' : 'Create Project'}
              </h2>
              <button type="button" onClick={() => setProjectModalOpen(false)} className="text-[#A5B8B1]"><FiX className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Project Title *" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input placeholder="Slug" value={projectForm.slug} onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input required placeholder="Category *" value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
              <input placeholder="Technologies (comma separated)" value={projectForm.technologiesText} onChange={(e) => setProjectForm({ ...projectForm, technologiesText: e.target.value })} className="rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            </div>
            <input required placeholder="Summary *" value={projectForm.summary} onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-sm text-white" />
            <textarea required rows={2} placeholder="Full Description *" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
            <textarea required rows={2} placeholder="Challenge *" value={projectForm.challenge} onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
            <textarea required rows={2} placeholder="Solution *" value={projectForm.solution} onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-4 py-2.5 text-xs text-white" />
            <label className="flex items-center gap-2 text-xs text-[#A5B8B1]">
              <input type="checkbox" checked={projectForm.published} onChange={(e) => setProjectForm({ ...projectForm, published: e.target.checked })} />
              Published
            </label>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setProjectModalOpen(false)} className="rounded-full border border-white/15 px-5 py-2.5 text-xs text-[#A5B8B1]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#00D6A0] px-6 py-2.5 text-xs font-semibold text-[#020807]">Save Project</button>
            </div>
          </form>
        </div>
      )}

      {/* INQUIRY VIEW DETAILS MODAL */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-xl space-y-5 rounded-3xl border border-[#00D6A0]/30 bg-[#041512] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {String(selectedInquiry.fullName)}
                </h2>
                <p className="text-xs text-[#00D6A0]">{String(selectedInquiry.serviceRequired)}</p>
              </div>
              <button type="button" onClick={() => setSelectedInquiry(null)} className="text-[#A5B8B1] hover:text-white">
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#020807]/70 p-4 text-xs sm:grid-cols-2">
              <div>
                <p className="text-[#A5B8B1]">Email</p>
                <p className="mt-0.5 font-medium text-white">{String(selectedInquiry.email)}</p>
              </div>
              <div>
                <p className="text-[#A5B8B1]">Phone</p>
                <p className="mt-0.5 font-medium text-white">{String(selectedInquiry.phone || 'Not provided')}</p>
              </div>
              <div>
                <p className="text-[#A5B8B1]">Company</p>
                <p className="mt-0.5 font-medium text-white">{String(selectedInquiry.companyName || 'Not provided')}</p>
              </div>
              <div>
                <p className="text-[#A5B8B1]">Budget</p>
                <p className="mt-0.5 font-medium text-white">{String(selectedInquiry.budget || 'Not specified')}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#00D6A0]">Message</p>
              <p className="mt-1.5 rounded-xl border border-white/10 bg-[#020807]/60 p-4 text-sm leading-relaxed text-[#A5B8B1]">
                {String(selectedInquiry.message)}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[#A5B8B1]">Status</label>
                <select value={inquiryStatus} onChange={(e) => setInquiryStatus(e.target.value)} className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-3 py-2 text-xs text-white">
                  {INQUIRY_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>
              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(String(selectedInquiry.email));
                    notify('success', 'Email copied.');
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#00D6A0]/30 py-2 text-xs text-[#00D6A0]"
                >
                  <FiCopy className="h-3.5 w-3.5" />
                  Copy Email
                </button>
                <a
                  href={`mailto:${String(selectedInquiry.email)}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 text-xs text-white"
                >
                  <FiMail className="h-3.5 w-3.5" />
                  Email
                </a>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#A5B8B1]">Internal Notes</label>
              <textarea rows={2} value={inquiryNotes} onChange={(e) => setInquiryNotes(e.target.value)} placeholder="Add internal follow-up notes..." className="w-full rounded-xl border border-[#00D6A0]/20 bg-[#020807] px-3 py-2 text-xs text-white" />
            </div>

            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setSelectedInquiry(null)} className="rounded-full border border-white/15 px-5 py-2 text-xs text-[#A5B8B1]">Close</button>
              <button type="button" onClick={saveInquiryUpdate} className="rounded-full bg-[#00D6A0] px-6 py-2 text-xs font-semibold text-[#020807]">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      <ConfirmModal
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((s) => ({ ...s, open: false }))}
      />
    </div>
  );
}
