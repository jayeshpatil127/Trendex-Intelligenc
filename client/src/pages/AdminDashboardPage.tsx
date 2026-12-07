import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,
  Settings,
  Layers,
  Shield,
  LogOut,
  Search,
  Download,
  Phone,
  MessageCircle,
  Clock,
  Eye,
  Trash2,
  Edit,
  Plus,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  FileSpreadsheet,
  Globe,
  KeyRound,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Filter,
  Newspaper,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import {
  getAdminLeadsApi,
  getAdminLeadStatsApi,
  updateLeadApi,
  deleteLeadApi,
  getAllServicesAdminApi,
  createServiceApi,
  updateServiceApi,
  deleteServiceApi,
  updateSettingsAdminApi,
  changeAdminPasswordApi,
  exportLeadsCsv,
  getAllMarketNewsAdminApi,
  createMarketNewsApi,
  updateMarketNewsApi,
  deleteMarketNewsApi,
} from '../services/api';
import { Lead, Service, LeadStats, WebsiteSettings, MarketNews } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { admin, logout } = useAuth();
  const { settings, refreshSettings } = useSettings();

  // Active Tab
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'services' | 'news' | 'settings' | 'security'>('overview');

  // Leads State
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    new: 0,
    called: 0,
    interested: 0,
    notInterested: 0,
    recentLeads: 0,
  });
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('All');
  const [leadSearch, setLeadSearch] = useState<string>('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isLeadDetailModalOpen, setIsLeadDetailModalOpen] = useState(false);
  const [internalNoteInput, setInternalNoteInput] = useState('');

  // Services State
  const [services, setServices] = useState<Service[]>([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // Market News State
  const [marketNews, setMarketNews] = useState<MarketNews[]>([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [editingNews, setEditingNews] = useState<Partial<MarketNews> | null>(null);
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);

  // Settings State Form
  const [settingsForm, setSettingsForm] = useState<WebsiteSettings>(settings);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Password Change Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Synchronize settings form when context settings change
  useEffect(() => {
    if (settings) {
      setSettingsForm(settings);
    }
  }, [settings]);

  // Fetch Leads & Stats
  const fetchLeadsAndStats = async () => {
    setLeadsLoading(true);
    try {
      const [leadsRes, statsRes] = await Promise.all([
        getAdminLeadsApi({
          status: leadStatusFilter,
          search: leadSearch,
        }),
        getAdminLeadStatsApi(),
      ]);

      if (leadsRes.success) {
        setLeads(leadsRes.leads);
      }
      if (statsRes.success) {
        setStats(statsRes.stats);
      }
    } catch (err) {
      console.error('Failed to load leads/stats:', err);
    } finally {
      setLeadsLoading(false);
    }
  };

  // Fetch Services
  const fetchServices = async () => {
    setServicesLoading(true);
    try {
      const data = await getAllServicesAdminApi();
      if (data) {
        setServices(data);
      }
    } catch (err) {
      console.error('Failed to load admin services:', err);
    } finally {
      setServicesLoading(false);
    }
  };

  // Fetch Market News
  const fetchMarketNews = async () => {
    setNewsLoading(true);
    try {
      const data = await getAllMarketNewsAdminApi();
      if (data) {
        setMarketNews(data);
      }
    } catch (err) {
      console.error('Failed to load admin market news:', err);
    } finally {
      setNewsLoading(false);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchLeadsAndStats();
    fetchServices();
    fetchMarketNews();
  }, [leadStatusFilter]);

  // Search debounce handler
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeadsAndStats();
    }, 400);
    return () => clearTimeout(timer);
  }, [leadSearch]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleExportLeads = async () => {
    try {
      const csv = await exportLeadsCsv(leadStatusFilter, leadSearch);
      const downloadUrl = URL.createObjectURL(csv);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'leads.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (err) {
      console.error('Failed to export leads:', err);
      alert('Failed to export leads. Please try again.');
    }
  };

  // Status Update Handler
  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      const res = await updateLeadApi(leadId, { status: newStatus });
      if (res.success) {
        setLeads((prev) =>
          prev.map((l) => (l._id === leadId ? { ...l, status: newStatus as any } : l))
        );
        // Refresh stats
        getAdminLeadStatsApi().then((r) => r.success && setStats(r.stats));
      }
    } catch (err) {
      alert('Failed to update lead status');
    }
  };

  // Save Lead Notes
  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    try {
      const res = await updateLeadApi(selectedLead._id, {
        internalNotes: internalNoteInput,
      });
      if (res.success) {
        setSelectedLead({ ...selectedLead, internalNotes: internalNoteInput });
        setLeads((prev) =>
          prev.map((l) => (l._id === selectedLead._id ? { ...l, internalNotes: internalNoteInput } : l))
        );
        alert('Notes updated successfully');
      }
    } catch (err) {
      alert('Failed to save notes');
    }
  };

  // Delete Lead
  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await deleteLeadApi(leadId);
      if (res.success) {
        setLeads((prev) => prev.filter((l) => l._id !== leadId));
        if (selectedLead?._id === leadId) {
          setIsLeadDetailModalOpen(false);
          setSelectedLead(null);
        }
        fetchLeadsAndStats();
      }
    } catch (err) {
      alert('Failed to delete lead');
    }
  };

  // Save / Create Service
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title || !editingService?.shortDescription) {
      alert('Title and short description are required');
      return;
    }

    try {
      if (editingService._id) {
        // Update
        const res = await updateServiceApi(editingService._id, editingService);
        if (res.success) {
          setIsServiceModalOpen(false);
          fetchServices();
        }
      } else {
        // Create
        const res = await createServiceApi(editingService);
        if (res.success) {
          setIsServiceModalOpen(false);
          fetchServices();
        }
      }
    } catch (err) {
      alert('Failed to save service');
    }
  };

  // Toggle Service Active status
  const handleToggleServiceActive = async (service: Service) => {
    try {
      const res = await updateServiceApi(service._id, { isActive: !service.isActive });
      if (res.success) {
        setServices((prev) =>
          prev.map((s) => (s._id === service._id ? { ...s, isActive: !service.isActive } : s))
        );
      }
    } catch (err) {
      alert('Failed to update service active state');
    }
  };

  // Delete Service
  const handleDeleteService = async (serviceId: string) => {
    if (!window.confirm('Delete this service permanently?')) return;
    try {
      const res = await deleteServiceApi(serviceId);
      if (res.success) {
        fetchServices();
      }
    } catch (err) {
      alert('Failed to delete service');
    }
  };

  // Save / Create Market News
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNews?.title || !editingNews.title.trim()) {
      alert('Headline title is required');
      return;
    }

    try {
      if (editingNews._id) {
        const res = await updateMarketNewsApi(editingNews._id, editingNews);
        if (res.success) {
          setIsNewsModalOpen(false);
          fetchMarketNews();
        }
      } else {
        const res = await createMarketNewsApi(editingNews);
        if (res.success) {
          setIsNewsModalOpen(false);
          fetchMarketNews();
        }
      }
    } catch (err) {
      alert('Failed to save market news');
    }
  };

  // Toggle Market News Active status
  const handleToggleNewsActive = async (item: MarketNews) => {
    try {
      const res = await updateMarketNewsApi(item._id, { isActive: !item.isActive });
      if (res.success) {
        setMarketNews((prev) =>
          prev.map((n) => (n._id === item._id ? { ...n, isActive: !item.isActive } : n))
        );
      }
    } catch (err) {
      alert('Failed to update market news visibility');
    }
  };

  // Delete Market News
  const handleDeleteNews = async (newsId: string) => {
    if (!window.confirm('Delete this market news headline permanently?')) return;
    try {
      const res = await deleteMarketNewsApi(newsId);
      if (res.success) {
        fetchMarketNews();
      }
    } catch (err) {
      alert('Failed to delete market news');
    }
  };

  // Save Website Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    setSettingsSuccess(false);

    try {
      const res = await updateSettingsAdminApi(settingsForm);
      if (res.success) {
        await refreshSettings();
        setSettingsSuccess(true);
        setTimeout(() => setSettingsSuccess(false), 4000);
      }
    } catch (err) {
      alert('Failed to save settings');
    } finally {
      setSettingsSaving(false);
    }
  };

  // Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', msg: 'New passwords do not match' });
      return;
    }

    if (newPassword.length < 6) {
      setPasswordStatus({ type: 'error', msg: 'New password must be at least 6 characters' });
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await changeAdminPasswordApi({
        currentPassword,
        newPassword,
      });

      if (res.success) {
        setPasswordStatus({ type: 'success', msg: 'Password updated successfully' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err: any) {
      setPasswordStatus({
        type: 'error',
        msg: err.response?.data?.message || 'Failed to update password',
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      case 'Called':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Interested':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Not Interested':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      default:
        return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-100 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0E1729]/95 border-b border-brand-border/80 backdrop-blur-md">
        <div className="site-container py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-card to-[#1B2E50] border border-brand-gold/40 flex items-center justify-center font-bold text-brand-gold">
              T
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base text-white tracking-tight flex items-center gap-2">
                <span>{settings.brandName || 'Trendex Intelligence'}</span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold font-bold">
                  Admin Panel
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                Logged in as: <span className="text-slate-200">{admin?.email}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-card hover:bg-brand-cardHover border border-brand-border text-slate-300 text-xs font-medium transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>View Public Site</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="site-container flex-1 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-brand-border/60">
          <button
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'leads'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Leads Management</span>
            {stats.new > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-blue-500 text-white text-[10px] font-black">
                {stats.new}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'services'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Service Management</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'news'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Market News</span>
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
              {marketNews.filter((n) => n.isActive).length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'settings'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Website Settings</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'security'
                ? 'bg-brand-gold text-slate-950 shadow-glow-gold/20'
                : 'bg-brand-card/70 text-slate-300 hover:text-white hover:bg-brand-card'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Security</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              
              <div className="p-5 rounded-2xl bg-brand-card border border-brand-border">
                <div className="text-xs font-semibold text-slate-400 mb-1">Total Enquiries</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">{stats.total}</div>
                <div className="text-[11px] text-slate-400 mt-2">All time leads</div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-card border border-blue-500/40">
                <div className="text-xs font-semibold text-blue-400 mb-1">New Leads</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-300">{stats.new}</div>
                <div className="text-[11px] text-blue-400/80 mt-2">Pending initial call</div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-card border border-amber-500/40">
                <div className="text-xs font-semibold text-amber-400 mb-1">Called</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">{stats.called}</div>
                <div className="text-[11px] text-amber-400/80 mt-2">Initial contact made</div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-card border border-emerald-500/40">
                <div className="text-xs font-semibold text-emerald-400 mb-1">Interested</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">{stats.interested}</div>
                <div className="text-[11px] text-emerald-400/80 mt-2">Ready for mentorship</div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-card border border-red-500/40">
                <div className="text-xs font-semibold text-red-400 mb-1">Not Interested</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-red-300">{stats.notInterested}</div>
                <div className="text-[11px] text-red-400/80 mt-2">Closed / Dropped</div>
              </div>

            </div>

            {/* Quick Actions & Recent Activity Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-brand-gold" />
                    <span>Recent Incoming Enquiries</span>
                  </h3>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
                  >
                    <span>View All Leads</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {leads.slice(0, 5).map((l) => (
                    <div
                      key={l._id}
                      className="p-3.5 rounded-xl bg-[#0B1220]/70 border border-brand-border flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-white">{l.fullName}</div>
                        <div className="text-slate-400 font-mono">+{l.whatsappNumber} • {l.interestedService}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${getStatusBadge(l.status)}`}>
                          {l.status}
                        </span>
                        <a
                          href={`https://wa.me/91${l.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-emerald-600/30 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
                          title="Open WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                        </a>
                      </div>
                    </div>
                  ))}

                  {leads.length === 0 && (
                    <div className="text-center py-8 text-slate-500 text-xs">
                      No enquiries received yet. Test by submitting the public Talk to an Expert form!
                    </div>
                  )}
                </div>
              </div>

              {/* Status Breakdown card */}
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">Lead Conversion Funnel</h3>
                  <p className="text-xs text-slate-400 mb-6">
                    Real-time status ratio of captured educational enquiries.
                  </p>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">New Leads</span>
                        <span className="font-semibold text-blue-400">
                          {stats.total > 0 ? Math.round((stats.new / stats.total) * 100) : 0}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${stats.total > 0 ? (stats.new / stats.total) * 100 : 0}%` }}
                          className="h-full bg-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Called</span>
                        <span className="font-semibold text-amber-400">
                          {stats.total > 0 ? Math.round((stats.called / stats.total) * 100) : 0}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${stats.total > 0 ? (stats.called / stats.total) * 100 : 0}%` }}
                          className="h-full bg-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Interested (Converted)</span>
                        <span className="font-semibold text-emerald-400">
                          {stats.total > 0 ? Math.round((stats.interested / stats.total) * 100) : 0}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${stats.total > 0 ? (stats.interested / stats.total) * 100 : 0}%` }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-border/60">
                  <button
                    onClick={() => {
                      setLeadStatusFilter('New');
                      setActiveTab('leads');
                    }}
                    className="w-full py-2.5 rounded-xl bg-brand-cardHover border border-brand-border text-white text-xs font-semibold hover:border-brand-gold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Process {stats.new} New Leads</span>
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: LEADS MANAGEMENT */}
        {activeTab === 'leads' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Control Bar: Search, Filters & Export */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-brand-card border border-brand-border">
              
              {/* Search Box */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search by name, 10-digit number, or service..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:outline-none focus:border-brand-gold"
                />
              </div>

              {/* Status Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {['All', 'New', 'Called', 'Interested', 'Not Interested'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setLeadStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      leadStatusFilter === status
                        ? 'bg-brand-gold text-slate-950 font-bold'
                        : 'bg-[#0B1220] text-slate-400 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {/* Export to CSV Button */}
              <button
                type="button"
                onClick={handleExportLeads}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors whitespace-nowrap"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Export CSV</span>
              </button>

            </div>

            {/* Leads Table */}
            <div className="rounded-2xl bg-brand-card border border-brand-border overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#0B1220]/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-brand-border">
                    <tr>
                      <th className="px-5 py-3.5 font-bold">Full Name</th>
                      <th className="px-5 py-3.5 font-bold">WhatsApp Number</th>
                      <th className="px-5 py-3.5 font-bold">Interested Service</th>
                      <th className="px-5 py-3.5 font-bold">Question / Goal</th>
                      <th className="px-5 py-3.5 font-bold">Date</th>
                      <th className="px-5 py-3.5 font-bold">Status</th>
                      <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/60">
                    {leads.map((lead) => (
                      <tr key={lead._id} className="hover:bg-brand-cardHover/50 transition-colors">
                        
                        {/* Name */}
                        <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">
                          {lead.fullName}
                        </td>

                        {/* WhatsApp Number with Quick Action */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-2 font-mono">
                            <span>+91 {lead.whatsappNumber}</span>
                            <a
                              href={`https://wa.me/91${lead.whatsappNumber}?text=Hello%20${encodeURIComponent(lead.fullName)},%20thank%20you%20for%20enquiring%20with%20Trendex%20Intelligence.`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-400 hover:text-emerald-300"
                              title="Chat on WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5 fill-current" />
                            </a>
                          </div>
                        </td>

                        {/* Interested Service */}
                        <td className="px-5 py-3.5 text-slate-200">
                          {lead.interestedService}
                        </td>

                        {/* Question Preview */}
                        <td className="px-5 py-3.5 max-w-xs truncate text-slate-400">
                          {lead.question || '—'}
                        </td>

                        {/* Date */}
                        <td className="px-5 py-3.5 whitespace-nowrap text-slate-400">
                          {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>

                        {/* Status Dropdown */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${getStatusBadge(lead.status)} bg-[#0B1220] cursor-pointer`}
                          >
                            <option value="New" className="bg-[#0B1220] text-blue-400">New</option>
                            <option value="Called" className="bg-[#0B1220] text-amber-400">Called</option>
                            <option value="Interested" className="bg-[#0B1220] text-emerald-400">Interested</option>
                            <option value="Not Interested" className="bg-[#0B1220] text-red-400">Not Interested</option>
                          </select>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5 whitespace-nowrap text-right space-x-2">
                          <button
                            onClick={() => {
                              setSelectedLead(lead);
                              setInternalNoteInput(lead.internalNotes || '');
                              setIsLeadDetailModalOpen(true);
                            }}
                            className="p-1.5 rounded-md bg-[#0B1220] text-slate-300 hover:text-brand-gold hover:border-brand-gold border border-brand-border transition-colors"
                            title="View Enquiry & Notes"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteLead(lead._id)}
                            className="p-1.5 rounded-md bg-[#0B1220] text-red-400 hover:text-red-300 hover:border-red-500 border border-brand-border transition-colors"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>

                      </tr>
                    ))}

                    {leads.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                          {leadsLoading ? 'Loading leads...' : 'No enquiries found matching your criteria.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: SERVICE MANAGEMENT */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Educational Services</h3>
                <p className="text-xs text-slate-400">
                  Manage programs displayed on the public landing page in real-time.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingService({
                    title: '',
                    shortDescription: '',
                    fullDescription: '',
                    icon: 'TrendingUp',
                    isHighRisk: false,
                    riskWarning: '',
                    isActive: true,
                    order: services.length + 1,
                    features: [],
                  });
                  setIsServiceModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs shadow-glow-gold/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc) => (
                <div
                  key={svc._id}
                  className={`p-6 rounded-2xl bg-brand-card border ${
                    svc.isActive ? 'border-brand-border' : 'border-slate-700 opacity-60'
                  } flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0B1220] border border-brand-border text-[11px] font-mono text-slate-400">
                        Order #{svc.order}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleServiceActive(svc)}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                            svc.isActive
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                              : 'bg-slate-700 text-slate-400 border-slate-600'
                          }`}
                        >
                          {svc.isActive ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    </div>

                    <h4 className="text-base font-bold text-white mb-2">{svc.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {svc.shortDescription}
                    </p>

                    {svc.isHighRisk && (
                      <div className="mb-4 p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-[11px] text-amber-200">
                        <strong className="block text-amber-300">High-Risk Warning Enabled:</strong>
                        {svc.riskWarning}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-brand-border/60 flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingService(svc);
                        setIsServiceModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B1220] text-slate-300 hover:text-white border border-brand-border text-xs font-medium"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteService(svc._id)}
                      className="p-1.5 rounded-lg bg-[#0B1220] text-red-400 hover:text-red-300 border border-brand-border"
                      title="Delete Service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3B: MARKET NEWS MANAGEMENT */}
        {activeTab === 'news' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Top Bar Market News</h3>
                <p className="text-xs text-slate-400">
                  Add, edit, reorder, or toggle headlines displayed in the live Market News ticker at the top of the public website.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingNews({
                    title: '',
                    tag: 'UPDATE',
                    summary: '',
                    link: '',
                    isActive: true,
                    order: marketNews.length + 1,
                  });
                  setIsNewsModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs shadow-glow-gold/20 self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Market News</span>
              </button>
            </div>

            <div className="rounded-2xl bg-brand-card border border-brand-border overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#0B1220]/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-brand-border">
                    <tr>
                      <th className="px-5 py-3.5 font-bold">Order</th>
                      <th className="px-5 py-3.5 font-bold">Tag</th>
                      <th className="px-5 py-3.5 font-bold">Headline & Summary</th>
                      <th className="px-5 py-3.5 font-bold">Visibility</th>
                      <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/60">
                    {marketNews.map((item) => (
                      <tr
                        key={item._id}
                        className={`hover:bg-brand-cardHover/50 transition-colors ${
                          !item.isActive ? 'opacity-60' : ''
                        }`}
                      >
                        <td className="px-5 py-3.5 font-mono text-slate-400 whitespace-nowrap">
                          #{item.order}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          {item.tag ? (
                            <span className="px-2 py-0.5 rounded bg-[#F3E6CD] text-[#0B1220] text-[10px] font-extrabold uppercase tracking-wider">
                              {item.tag}
                            </span>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 max-w-md">
                          <div className="font-semibold text-white">{item.title}</div>
                          {item.summary && (
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {item.summary}
                            </div>
                          )}
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] text-brand-gold hover:underline mt-0.5"
                            >
                              <span>External link attached</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <button
                            onClick={() => handleToggleNewsActive(item)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                              item.isActive
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                : 'bg-slate-700 text-slate-400 border-slate-600'
                            }`}
                          >
                            {item.isActive ? 'Live' : 'Hidden'}
                          </button>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingNews(item);
                              setIsNewsModalOpen(true);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0B1220] text-slate-300 hover:text-white border border-brand-border text-xs font-medium"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteNews(item._id)}
                            className="p-1.5 rounded-md bg-[#0B1220] text-red-400 hover:text-red-300 border border-brand-border"
                            title="Delete Market News"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {marketNews.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-5 py-12 text-center text-slate-500">
                          {newsLoading
                            ? 'Loading market news...'
                            : 'No market news headlines yet. Click "Add Market News" to create one.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WEBSITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in duration-200">
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white">Website Configuration</h3>
                <p className="text-xs text-slate-400">
                  Update contact numbers, brand name, social media links, and Google Form URLs.
                </p>
              </div>

              {settingsSuccess && (
                <div className="mb-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Settings updated successfully! Changes reflect on the public website.</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-4">
                
                {/* Brand Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Website Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.brandName || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                {/* WhatsApp Number & Default Message */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      WhatsApp Contact Number (Without + or special characters)
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.whatsappNumber || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                      placeholder="919876543210"
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm font-mono focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      required
                      value={settingsForm.email || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* WhatsApp Default Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Default WhatsApp Pre-filled Enquiry Message
                  </label>
                  <input
                    type="text"
                    value={settingsForm.whatsappDefaultMessage || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsappDefaultMessage: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                {/* Google Form URL */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Google Form URL (Opens when users click Google Form in Navbar or Hero)
                  </label>
                  <input
                    type="url"
                    value={settingsForm.googleFormUrl || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, googleFormUrl: e.target.value })}
                    placeholder="https://docs.google.com/forms/..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                {/* Physical Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Office / Center Address
                  </label>
                  <input
                    type="text"
                    value={settingsForm.address || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                {/* Social Channels */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.instagramUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                      placeholder="https://instagram.com/..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.youtubeUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                      placeholder="https://youtube.com/..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Telegram URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.telegramUrl || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, telegramUrl: e.target.value })}
                      placeholder="https://t.me/..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs focus:border-brand-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Regulatory Risk Disclaimer */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Regulatory Risk Disclosure Footer Notice
                  </label>
                  <textarea
                    rows={3}
                    value={settingsForm.riskDisclaimer || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, riskDisclaimer: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={settingsSaving}
                    className="px-6 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs sm:text-sm shadow-glow-gold/20 flex items-center gap-2"
                  >
                    {settingsSaving ? 'Saving Changes...' : 'Save Website Settings'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* TAB 5: SECURITY */}
        {activeTab === 'security' && (
          <div className="max-w-md space-y-6 animate-in fade-in duration-200">
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border">
              <h3 className="text-lg font-bold text-white mb-1">Change Admin Password</h3>
              <p className="text-xs text-slate-400 mb-5">
                Update the password used to access this administrative portal.
              </p>

              {passwordStatus && (
                <div
                  className={`mb-4 p-3 rounded-lg text-xs ${
                    passwordStatus.type === 'success'
                      ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/10 border border-red-500/30 text-red-300'
                  }`}
                >
                  {passwordStatus.msg}
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    New Password (Min 6 chars)
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full py-2.5 rounded-xl bg-brand-gold text-slate-950 font-bold text-xs sm:text-sm shadow-glow-gold/20 hover:bg-brand-goldLight"
                >
                  {passwordLoading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>

      {/* LEAD DETAIL & NOTES MODAL */}
      {isLeadDetailModalOpen && selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#14233D] border border-brand-border p-6 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between pb-4 border-b border-brand-border mb-4">
              <div>
                <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider">
                  Enquiry Record
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{selectedLead.fullName}</h3>
              </div>
              <button
                onClick={() => setIsLeadDetailModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 p-3 rounded-xl bg-[#0B1220]/70 border border-brand-border">
                <div>
                  <div className="text-slate-400">WhatsApp Number</div>
                  <div className="font-mono font-bold text-white mt-0.5">
                    +91 {selectedLead.whatsappNumber}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Interested In</div>
                  <div className="font-bold text-white mt-0.5">
                    {selectedLead.interestedService}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Submission Date</div>
                  <div className="font-bold text-slate-300 mt-0.5">
                    {new Date(selectedLead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Current Status</div>
                  <div className="mt-0.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(selectedLead.status)}`}>
                      {selectedLead.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-bold text-slate-300 mb-1">Question / User Query</div>
                <div className="p-3 rounded-lg bg-[#0B1220] border border-brand-border text-slate-200 italic">
                  {selectedLead.question || 'No question provided'}
                </div>
              </div>

              {/* Internal Notes Editor */}
              <div>
                <div className="font-bold text-slate-300 mb-1">Internal Admin Notes</div>
                <textarea
                  rows={3}
                  value={internalNoteInput}
                  onChange={(e) => setInternalNoteInput(e.target.value)}
                  placeholder="Record call outcome, preferred timing, or notes..."
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-brand-border">
                <a
                  href={`https://wa.me/91${selectedLead.whatsappNumber}?text=Hello%20${encodeURIComponent(selectedLead.fullName)},%20reaching%20out%20from%20Trendex%20Intelligence.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Message on WhatsApp</span>
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLeadDetailModalOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveNotes}
                    className="px-4 py-1.5 rounded-lg bg-brand-gold text-slate-950 font-bold"
                  >
                    Save Notes
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* SERVICE MODAL (ADD / EDIT) */}
      {isServiceModalOpen && editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#14233D] border border-brand-border p-6 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4">
              <h3 className="text-lg font-bold text-white">
                {editingService._id ? 'Edit Service' : 'Add New Educational Service'}
              </h3>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-medium text-slate-300 mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={editingService.title || ''}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  placeholder="e.g. Algorithmic Trading Concepts"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDescription || ''}
                  onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                  placeholder="Brief 1-2 sentence description for the card"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">Detailed Description (Optional)</label>
                <textarea
                  rows={3}
                  value={editingService.fullDescription || ''}
                  onChange={(e) => setEditingService({ ...editingService, fullDescription: e.target.value })}
                  placeholder="Comprehensive curriculum details shown in popup"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Icon</label>
                  <select
                    value={editingService.icon || 'TrendingUp'}
                    onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                  >
                    <option value="TrendingUp">TrendingUp</option>
                    <option value="Activity">Activity</option>
                    <option value="BarChart2">BarChart2</option>
                    <option value="PieChart">PieChart</option>
                    <option value="BookOpen">BookOpen</option>
                    <option value="Headphones">Headphones</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-300 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingService.order ?? 0}
                    onChange={(e) => setEditingService({ ...editingService, order: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                  />
                </div>
              </div>

              {/* High Risk Toggle */}
              <div className="p-3 rounded-lg bg-[#0B1220] border border-brand-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-300">Contains High Risk Warning (e.g. F&O)?</span>
                  <input
                    type="checkbox"
                    checked={editingService.isHighRisk || false}
                    onChange={(e) => setEditingService({ ...editingService, isHighRisk: e.target.checked })}
                    className="h-4 w-4 rounded border-brand-border bg-[#0B1220] text-amber-500 focus:ring-amber-500"
                  />
                </div>

                {editingService.isHighRisk && (
                  <div>
                    <label className="block font-medium text-amber-300 mb-1">Regulatory Risk Warning Text</label>
                    <textarea
                      rows={2}
                      value={editingService.riskWarning || ''}
                      onChange={(e) => setEditingService({ ...editingService, riskWarning: e.target.value })}
                      placeholder="e.g. SEBI 9 out of 10 individual traders incur net losses..."
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#14233D] border border-amber-500/40 text-amber-200 text-xs focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="svc-active"
                  checked={editingService.isActive ?? true}
                  onChange={(e) => setEditingService({ ...editingService, isActive: e.target.checked })}
                  className="h-4 w-4 rounded border-brand-border bg-[#0B1220] text-brand-gold"
                />
                <label htmlFor="svc-active" className="text-slate-300">Active (Visible on public landing page)</label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-gold text-slate-950 font-bold"
                >
                  Save Service
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* MARKET NEWS MODAL (ADD / EDIT) */}
      {isNewsModalOpen && editingNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#14233D] border border-brand-border p-6 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4">
              <h3 className="text-lg font-bold text-white">
                {editingNews._id ? 'Edit Market News' : 'Add Market News Headline'}
              </h3>
              <button
                onClick={() => setIsNewsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-medium text-slate-300 mb-1">
                  Headline Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={240}
                  value={editingNews.title || ''}
                  onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                  placeholder="e.g. RBI Repo Rate Outlook 2026: Key Takeaways for Market Learners"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-300 mb-1">
                    Badge Tag (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={editingNews.tag ?? ''}
                    onChange={(e) =>
                      setEditingNews({ ...editingNews, tag: e.target.value.toUpperCase() })
                    }
                    placeholder="UPDATE, BREAKING, IPO..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white uppercase focus:border-brand-gold focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {['UPDATE', 'BREAKING', 'POLICY', 'IPO', 'GLOBAL'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setEditingNews({ ...editingNews, tag: preset })}
                        className="px-2 py-0.5 rounded bg-[#0B1220] border border-brand-border text-[10px] text-slate-300 hover:border-brand-gold hover:text-brand-gold"
                      >
                        {preset}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setEditingNews({ ...editingNews, tag: '' })}
                      className="px-2 py-0.5 rounded bg-[#0B1220] border border-brand-border text-[10px] text-slate-400 hover:text-white"
                    >
                      None
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-slate-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingNews.order ?? 0}
                    onChange={(e) =>
                      setEditingNews({ ...editingNews, order: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">
                  Summary / Educational Context (Shown in View All popup)
                </label>
                <textarea
                  rows={3}
                  value={editingNews.summary || ''}
                  onChange={(e) => setEditingNews({ ...editingNews, summary: e.target.value })}
                  placeholder="Brief explanation or educational context for this headline..."
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">
                  External Reference Link (Optional)
                </label>
                <input
                  type="url"
                  value={editingNews.link || ''}
                  onChange={(e) => setEditingNews({ ...editingNews, link: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white focus:border-brand-gold focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="news-active"
                  checked={editingNews.isActive ?? true}
                  onChange={(e) =>
                    setEditingNews({ ...editingNews, isActive: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-brand-border bg-[#0B1220] text-brand-gold"
                />
                <label htmlFor="news-active" className="text-slate-300">
                  Live (Visible in top Market News ticker & View All modal)
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setIsNewsModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-gold text-slate-950 font-bold"
                >
                  Save News
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
