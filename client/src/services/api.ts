import axios from 'axios';
import { Lead, Service, WebsiteSettings, LeadStats, AdminUser, MarketNews } from '../types';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const apiBaseUrl = configuredApiUrl
  ? `${configuredApiUrl.replace(/(?:\/api)+$/i, '')}/api`
  : '/api';

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('trendex_admin_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If 401 in admin page, remove token
      if (window.location.pathname.startsWith('/admin')) {
        localStorage.removeItem('trendex_admin_token');
        localStorage.removeItem('trendex_admin_user');
      }
    }
    return Promise.reject(error);
  }
);

// Public APIs
export const getPublicMarketNews = async (): Promise<MarketNews[]> => {
  const { data } = await api.get('/market-news');
  return data.news;
};

export const getPublicSettings = async (): Promise<WebsiteSettings> => {
  const { data } = await api.get('/settings');
  return data.settings;
};

export const getPublicServices = async (): Promise<Service[]> => {
  const { data } = await api.get('/services');
  return data.services;
};

export const submitTalkToExpert = async (payload: {
  fullName: string;
  whatsappNumber: string;
  interestedService: string;
  question?: string;
  source?: string;
}): Promise<{ success: boolean; message: string; leadId?: string }> => {
  const { data } = await api.post('/leads', payload);
  return data;
};

// Admin Auth APIs
export const adminLoginApi = async (credentials: {
  email: string;
  password: string;
}): Promise<{ success: boolean; token: string; admin: AdminUser }> => {
  const { data } = await api.post('/admin/login', credentials);
  return data;
};

export const getAdminMeApi = async (): Promise<{ success: boolean; admin: AdminUser }> => {
  const { data } = await api.get('/admin/me');
  return data;
};

export const changeAdminPasswordApi = async (payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ success: boolean; message: string }> => {
  const { data } = await api.put('/admin/change-password', payload);
  return data;
};

// Admin Lead Management APIs
export const getAdminLeadsApi = async (params?: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<{
  success: boolean;
  leads: Lead[];
  total: number;
  page: number;
  pages: number;
}> => {
  const { data } = await api.get('/admin/leads', { params });
  return data;
};

export const getAdminLeadStatsApi = async (): Promise<{
  success: boolean;
  stats: LeadStats;
}> => {
  const { data } = await api.get('/admin/leads/stats');
  return data;
};

export const updateLeadApi = async (
  id: string,
  payload: { status?: string; internalNotes?: string }
): Promise<{ success: boolean; lead: Lead; message: string }> => {
  const { data } = await api.patch(`/admin/leads/${id}`, payload);
  return data;
};

export const deleteLeadApi = async (id: string): Promise<{ success: boolean; message: string }> => {
  const { data } = await api.delete(`/admin/leads/${id}`);
  return data;
};

export const exportLeadsCsv = async (status?: string, search?: string): Promise<Blob> => {
  const params: { status?: string; search?: string } = {};
  if (status && status !== 'All') params.status = status;
  if (search) params.search = search;
  const { data } = await api.get<Blob>('/admin/leads/export', {
    params,
    responseType: 'blob',
  });
  return data;
};

// Admin Service Management APIs
export const getAllServicesAdminApi = async (): Promise<Service[]> => {
  const { data } = await api.get('/admin/services');
  return data.services;
};

export const createServiceApi = async (
  payload: Partial<Service>
): Promise<{ success: boolean; service: Service; message: string }> => {
  const { data } = await api.post('/admin/services', payload);
  return data;
};

export const updateServiceApi = async (
  id: string,
  payload: Partial<Service>
): Promise<{ success: boolean; service: Service; message: string }> => {
  const { data } = await api.put(`/admin/services/${id}`, payload);
  return data;
};

export const deleteServiceApi = async (id: string): Promise<{ success: boolean; message: string }> => {
  const { data } = await api.delete(`/admin/services/${id}`);
  return data;
};

// Admin Settings APIs
export const updateSettingsAdminApi = async (
  payload: Partial<WebsiteSettings>
): Promise<{ success: boolean; settings: WebsiteSettings; message: string }> => {
  const { data } = await api.put('/admin/settings', payload);
  return data;
};

// Admin Market News APIs
export const getAllMarketNewsAdminApi = async (): Promise<MarketNews[]> => {
  const { data } = await api.get('/admin/market-news');
  return data.news;
};

export const createMarketNewsApi = async (
  payload: Partial<MarketNews>
): Promise<{ success: boolean; newsItem: MarketNews; message: string }> => {
  const { data } = await api.post('/admin/market-news', payload);
  return data;
};

export const updateMarketNewsApi = async (
  id: string,
  payload: Partial<MarketNews>
): Promise<{ success: boolean; newsItem: MarketNews; message: string }> => {
  const { data } = await api.put(`/admin/market-news/${id}`, payload);
  return data;
};

export const deleteMarketNewsApi = async (
  id: string
): Promise<{ success: boolean; message: string }> => {
  const { data } = await api.delete(`/admin/market-news/${id}`);
  return data;
};

export default api;
