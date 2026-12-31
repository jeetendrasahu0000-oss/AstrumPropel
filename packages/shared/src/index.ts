export type InquiryStatus = 'NEW' | 'IN_REVIEW' | 'CONTACTED' | 'CLOSED';

export type ProjectCategory =
  | 'AI & Automation'
  | 'Robotics'
  | 'Electronics & PCB'
  | 'Web Development'
  | 'Mobile Applications'
  | '3D Printing';

export interface ServiceDto {
  id: string;
  order: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconKey: string;
  features: string[];
  deliverables: string[];
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectDto {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  imageUrl?: string | null;
  isDemo: boolean;
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactInquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  serviceRequired: string;
  budget?: string;
  message: string;
  website?: string; // honeypot
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const BRAND_COLORS = {
  primaryBg: '#020807',
  secondaryBg: '#041512',
  deepEmerald: '#003F35',
  teal: '#007F6B',
  electricGreen: '#00D6A0',
  white: '#FFFFFF',
  mutedText: '#A5B8B1',
} as const;
