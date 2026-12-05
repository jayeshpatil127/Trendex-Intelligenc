export interface Lead {
  _id: string;
  fullName: string;
  whatsappNumber: string;
  interestedService: string;
  question?: string;
  status: 'New' | 'Called' | 'Interested' | 'Not Interested';
  internalNotes?: string;
  source?: string;
  ipAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription?: string;
  icon: string;
  isHighRisk: boolean;
  riskWarning?: string;
  isActive: boolean;
  order: number;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

export interface WebsiteSettings {
  _id?: string;
  brandName: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  address: string;
  googleFormUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  telegramUrl: string;
  riskDisclaimer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LeadStats {
  total: number;
  new: number;
  called: number;
  interested: number;
  notInterested: number;
  recentLeads: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin?: string;
}

export interface MarketNews {
  _id: string;
  title: string;
  tag?: string;
  summary?: string;
  link?: string;
  isActive: boolean;
  order: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}
