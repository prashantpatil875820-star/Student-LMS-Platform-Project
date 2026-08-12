'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminCharts from '@/components/AdminCharts';
import {
  LayoutDashboard,
  BookOpen,
  Newspaper,
  Image as ImageIcon,
  CreditCard,
  Settings as SettingsIcon,
  Users,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  ExternalLink,
  ShieldCheck,
  Search,
  Check,
  X,
  RefreshCw,
  Clock,
  Layers,
  Eye,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'materials' | 'news' | 'ads' | 'payments' | 'settings'>('dashboard');

  const [loading, setLoading] = useState(true);
  const [refreshingAnalytics, setRefreshingAnalytics] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);

  // Collections Data
  const [materials, setMaterials] = useState<any[]>([]);
  const [newsList, setNewsList] = useState<any[]>([]);
  const [adsList, setAdsList] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [analytics, setAnalytics] = useState<any>(null);

  const [studentSearchQuery, setStudentSearchQuery] = useState('');

  // Modals
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<any | null>(null);

  const [showNewsModal, setShowNewsModal] = useState(false);
  const [editingNews, setEditingNews] = useState<any | null>(null);

  const [showAdModal, setShowAdModal] = useState(false);
  const [editingAd, setEditingAd] = useState<any | null>(null);

  // Forms
  const [materialForm, setMaterialForm] = useState({
    title: '',
    semester: 1,
    subject: '',
    unit: 'Unit 1',
    description: '',
    type: 'FREE',
    price: 0,
    materialUrl: '',
    status: 'ACTIVE',
  });

  const [newsForm, setNewsForm] = useState({
    title: '',
    description: '',
    status: 'PUBLISHED',
  });

  const [adForm, setAdForm] = useState({
    title: '',
    imageUrl: '',
    redirectUrl: '',
    status: 'ACTIVE',
  });

  const [settingsForm, setSettingsForm] = useState({
    websiteName: '',
    tagline: '',
    logoUrl: '',
    youtubeUrl: '',
    telegramUrl: '',
    instagramUrl: '',
    contactInfo: '',
    upiId: '',
    paymentQrUrl: '',
  });

  const loadAdminData = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshingAnalytics(true);

    try {
      const meRes = await fetch('/api/admin/me');
      const meData = await meRes.json();

      if (!meRes.ok || !meData.authenticated) {
        router.push('/admin/login');
        return;
      }
      setAdminUser(meData.admin);

      const [matRes, newsRes, adsRes, payRes, setRes, studRes, anaRes] = await Promise.all([
        fetch('/api/materials'),
        fetch('/api/news'),
        fetch('/api/advertisements'),
        fetch('/api/admin/payments'),
        fetch('/api/settings'),
        fetch('/api/admin/users'),
        fetch('/api/admin/analytics'),
      ]);

      const [matData, newsData, adsData, payData, setData, studData, anaData] = await Promise.all([
        matRes.json(),
        newsRes.json(),
        adsRes.json(),
        payRes.json(),
        setRes.json(),
        studRes.json(),
        anaRes.json(),
      ]);

      if (matData.materials) setMaterials(matData.materials);
      if (newsData.news) setNewsList(newsData.news);
      if (adsData.advertisements) setAdsList(adsData.advertisements);
      if (payData.paymentRequests) setPayments(payData.paymentRequests);
      if (studData.students) setStudents(studData.students);
      if (anaData.analytics) setAnalytics(anaData.analytics);
      if (setData.settings) {
        setSettings(setData.settings);
        setSettingsForm({
          websiteName: setData.settings.websiteName || '',
          tagline: setData.settings.tagline || '',
          logoUrl: setData.settings.logoUrl || '',
          youtubeUrl: setData.settings.youtubeUrl || '',
          telegramUrl: setData.settings.telegramUrl || '',
          instagramUrl: setData.settings.instagramUrl || '',
          contactInfo: setData.settings.contactInfo || '',
          upiId: setData.settings.upiId || '',
          paymentQrUrl: setData.settings.paymentQrUrl || '',
        });
      }
    } catch (err) {
      console.error(err);
      if (!silent) router.push('/admin/login');
    } finally {
      setLoading(false);
      setRefreshingAnalytics(false);
    }
  };

  useEffect(() => {
    loadAdminData();

    const interval = setInterval(() => {
      loadAdminData(true);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  // CRUD Functions
  const handleSaveMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingMaterial
        ? `/api/admin/materials/${editingMaterial.id}`
        : '/api/admin/materials';
      const method = editingMaterial ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(materialForm),
      });

      if (!res.ok) throw new Error('Failed to save material');

      setShowMaterialModal(false);
      setEditingMaterial(null);
      loadAdminData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteMaterial = async (id: string) => {
    if (!confirm('Are you sure you want to delete this material?')) return;
    try {
      await fetch(`/api/admin/materials/${id}`, { method: 'DELETE' });
      loadAdminData();
    } catch (err: any) {
      alert('Delete failed');
    }
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingNews
        ? `/api/admin/news/${editingNews.id}`
        : '/api/admin/news';
      const method = editingNews ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newsForm),
      });

      if (!res.ok) throw new Error('Failed to save news');

      setShowNewsModal(false);
      setEditingNews(null);
      loadAdminData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news item?')) return;
    try {
      await fetch(`/api/admin/news/${id}`, { method: 'DELETE' });
      loadAdminData();
    } catch (err: any) {
      alert('Delete failed');
    }
  };

  const handleSaveAd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingAd
        ? `/api/admin/advertisements/${editingAd.id}`
        : '/api/admin/advertisements';
      const method = editingAd ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adForm),
      });

      if (!res.ok) throw new Error('Failed to save advertisement');

      setShowAdModal(false);
      setEditingAd(null);
      loadAdminData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('Are you sure you want to delete this advertisement?')) return;
    try {
      await fetch(`/api/admin/advertisements/${id}`, { method: 'DELETE' });
      loadAdminData();
    } catch (err: any) {
      alert('Delete failed');
    }
  };

  const handleApprovePayment = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/payments/${id}/approve`, { method: 'PUT' });
      if (!res.ok) throw new Error('Approval failed');
      loadAdminData();
    } catch (err: any) {
      alert('Failed to approve payment');
    }
  };

  const handleRejectPayment = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/payments/${id}/reject`, { method: 'PUT' });
      if (!res.ok) throw new Error('Rejection failed');
      loadAdminData();
    } catch (err: any) {
      alert('Failed to reject payment');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });

      if (!res.ok) throw new Error('Failed to update settings');
      alert('Website settings updated successfully!');
      loadAdminData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
        Connecting to Real-Time Admin Analytics...
      </div>
    );
  }

  const totalMaterials = materials.length;
  const pendingPayments = payments.filter((p) => p.status === 'PENDING').length;
  const totalNews = newsList.length;
  const activeAds = adsList.filter((a) => a.status === 'ACTIVE').length;

  const filteredStudents = students.filter((s) => {
    if (!studentSearchQuery.trim()) return true;
    const q = studentSearchQuery.toLowerCase();
    return (
      s.name?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      s.enrollmentNo?.toLowerCase().includes(q) ||
      s.branch?.toLowerCase().includes(q)
    );
  });

  const tabItems = [
    { id: 'dashboard', name: 'Real-Time Analytics', icon: LayoutDashboard },
    { id: 'students', name: 'Students', icon: Users, count: students.length },
    { id: 'materials', name: 'Materials', icon: BookOpen, count: totalMaterials },
    { id: 'news', name: 'News', icon: Newspaper, count: totalNews },
    { id: 'ads', name: 'Ads', icon: ImageIcon, count: activeAds },
    { id: 'payments', name: 'Payments', icon: CreditCard, count: pendingPayments, alert: pendingPayments > 0 },
    { id: 'settings', name: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      
      {/* DESKTOP SIDEBAR NAVIGATION */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-slate-300 flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-white font-extrabold text-lg glow-pink-bg">
              🎓
            </div>
            <div>
              <span className="text-lg font-black text-white block leading-tight">
                Admin Control
              </span>
              <span className="text-[10px] font-extrabold text-brand-400 block flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" /> Real-Time Analytics
              </span>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-black text-xs transition-all ${
                    active
                      ? 'gradient-brand text-white shadow-pink-glow'
                      : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {tab.name}
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        tab.alert
                          ? 'bg-amber-500 text-slate-950 animate-pulse'
                          : active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="text-xs text-slate-400 mb-3 px-2">
            Logged in as <strong className="text-white block truncate">{adminUser?.email}</strong>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white font-black text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* MOBILE TOP NAVIGATION BAR FOR ADMIN */}
      <div className="md:hidden bg-slate-900 text-white p-4 sticky top-0 z-40 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center text-white font-bold text-sm">
              🎓
            </div>
            <span className="font-black text-sm text-white">Admin Control</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-red-600 text-xs font-bold flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>

        {/* Swipeable Mobile Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-2 px-2">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black shrink-0 transition-all ${
                  active
                    ? 'gradient-brand text-white shadow-pink-glow'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.name}
                {tab.count !== undefined && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[9px] bg-white/20">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 sm:p-10 overflow-y-auto">
        
        {/* TAB 1: DASHBOARD OVERVIEW & REAL-TIME VISUAL CHARTS (ADMIN ONLY) */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 sm:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-900 text-white inline-flex items-center gap-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Real-Time Live Syncing
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Admin Dashboard & Visitor Analytics</h1>
                <p className="text-xs text-slate-500 font-medium">
                  Live GTU student signups, visitor pageviews, and revenue metrics generated strictly in real-time.
                </p>
              </div>

              <button
                onClick={() => loadAdminData(true)}
                disabled={refreshingAnalytics}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-extrabold text-xs flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm self-start sm:self-auto"
              >
                <RefreshCw className={`w-4 h-4 ${refreshingAnalytics ? 'animate-spin text-brand-500' : ''}`} />
                {refreshingAnalytics ? 'Syncing...' : 'Sync Live Metrics'}
              </button>
            </div>

            {/* Admin Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase text-slate-400">Students</span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">{analytics?.totalStudents || 0}</div>
                  <div className="text-[10px] text-emerald-600 font-bold">Registered Users</div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase text-slate-400">Pageviews</span>
                  <div className="text-2xl sm:text-3xl font-black text-brand-600 mt-0.5">{analytics?.totalVisitorLogs || 0}</div>
                  <div className="text-[10px] text-slate-500 font-bold">Today: {analytics?.todayVisits || 0}</div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold shrink-0">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase text-slate-400">Revenue</span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">₹{analytics?.totalRevenue || 0}</div>
                  <div className="text-[10px] text-slate-500">Approved sales</div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold shrink-0">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase text-slate-400">Pending</span>
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-0.5">{pendingPayments}</div>
                  <div className="text-[10px] text-slate-500">To verify</div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>

            </div>

            {/* VISUAL ANALYTICS GRAPH COMPONENT */}
            <AdminCharts data={analytics?.chartData || []} />

          </div>
        )}

        {/* TAB 2: REGISTERED GTU STUDENTS (ADMIN ONLY) */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-700 inline-block mb-1">
                  🔒 Live Registered Students List
                </span>
                <h1 className="text-2xl font-black text-slate-900">Registered GTU Students ({students.length})</h1>
                <p className="text-xs text-slate-500 font-medium">Real registered student user accounts on Pad Le Betaa.</p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search student..."
                  value={studentSearchQuery}
                  onChange={(e) => setStudentSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[600px]">
                  <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-4">Student Name & Email</th>
                      <th className="p-4">GTU Enrollment No.</th>
                      <th className="p-4">Branch / Department</th>
                      <th className="p-4">Semester</th>
                      <th className="p-4">Registered Date</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-400 font-semibold">
                          No registered students found. New student registrations will automatically appear here!
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="p-4">
                            <div className="font-extrabold text-slate-900 text-sm">{s.name}</div>
                            <div className="text-slate-500 text-[11px]">{s.email}</div>
                          </td>
                          <td className="p-4 font-mono font-bold text-slate-800">
                            {s.enrollmentNo || 'N/A'}
                          </td>
                          <td className="p-4 font-bold text-slate-800">{s.branch || 'General'}</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full bg-slate-100 font-black text-slate-800 text-[10px]">
                              Sem {s.semester || 1}
                            </span>
                          </td>
                          <td className="p-4 text-slate-500 text-[11px]">
                            {new Date(s.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded-md font-bold text-[10px] bg-emerald-50 text-emerald-600">
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MATERIALS MANAGEMENT */}
        {activeTab === 'materials' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Materials Management</h1>
                <p className="text-xs text-slate-500 font-medium">Add, update, or remove GTU free and paid study notes.</p>
              </div>
              <button
                onClick={() => {
                  setEditingMaterial(null);
                  setMaterialForm({
                    title: '',
                    semester: 1,
                    subject: '',
                    unit: 'Unit 1',
                    description: '',
                    type: 'FREE',
                    price: 0,
                    materialUrl: '',
                    status: 'ACTIVE',
                  });
                  setShowMaterialModal(true);
                }}
                className="px-5 py-2.5 rounded-xl gradient-brand text-white font-black text-xs flex items-center gap-2 shadow-pink-glow self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" /> Add New Material
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[600px]">
                  <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-4">Title & Description</th>
                      <th className="p-4">Semester & Subject</th>
                      <th className="p-4">Unit</th>
                      <th className="p-4">Type / Price</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {materials.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <div className="font-extrabold text-slate-900 text-sm max-w-xs">{m.title}</div>
                          <div className="text-slate-400 text-[11px] truncate max-w-xs">{m.materialUrl}</div>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-slate-900">Sem {m.semester}</div>
                          <div className="text-slate-500 text-[11px]">{m.subject}</div>
                        </td>
                        <td className="p-4 font-bold">{m.unit}</td>
                        <td className="p-4">
                          {m.type === 'FREE' ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-black text-[10px]">
                              FREE
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 font-black text-[10px]">
                              PAID (₹{m.price})
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                              m.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingMaterial(m);
                              setMaterialForm({
                                title: m.title,
                                semester: m.semester,
                                subject: m.subject,
                                unit: m.unit,
                                description: m.description || '',
                                type: m.type,
                                price: m.price,
                                materialUrl: m.materialUrl || '',
                                status: m.status,
                              });
                              setShowMaterialModal(true);
                            }}
                            className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteMaterial(m.id)}
                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: NEWS MANAGEMENT */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900">GTU News & Announcements</h1>
                <p className="text-xs text-slate-500 font-medium">Manage exam updates and site notices.</p>
              </div>
              <button
                onClick={() => {
                  setEditingNews(null);
                  setNewsForm({ title: '', description: '', status: 'PUBLISHED' });
                  setShowNewsModal(true);
                }}
                className="px-5 py-2.5 rounded-xl gradient-brand text-white font-black text-xs flex items-center gap-2 shadow-pink-glow self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" /> Add News Announcement
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {newsList.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black bg-brand-50 text-brand-600">
                        {item.status}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
                    <p className="text-slate-600 text-xs leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingNews(item);
                        setNewsForm({ title: item.title, description: item.description, status: item.status });
                        setShowNewsModal(true);
                      }}
                      className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteNews(item.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ADVERTISEMENTS MANAGEMENT */}
        {activeTab === 'ads' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Advertisement Banners</h1>
                <p className="text-xs text-slate-500 font-medium">Manage promotional banners and target links.</p>
              </div>
              <button
                onClick={() => {
                  setEditingAd(null);
                  setAdForm({ title: '', imageUrl: '', redirectUrl: '', status: 'ACTIVE' });
                  setShowAdModal(true);
                }}
                className="px-5 py-2.5 rounded-xl gradient-brand text-white font-black text-xs flex items-center gap-2 shadow-pink-glow self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" /> Add Banner Ad
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {adsList.map((ad) => (
                <div key={ad.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between">
                  <img src={ad.imageUrl} alt={ad.title} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-sm truncate">{ad.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600">{ad.status}</span>
                    </div>
                    {ad.redirectUrl && <p className="text-xs text-slate-400 truncate">Target: {ad.redirectUrl}</p>}
                    <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingAd(ad);
                          setAdForm({ title: ad.title, imageUrl: ad.imageUrl, redirectUrl: ad.redirectUrl || '', status: ad.status });
                          setShowAdModal(true);
                        }}
                        className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PAYMENT REQUESTS MANAGEMENT */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-slate-900">Payment Request Verification</h1>
              <p className="text-xs text-slate-500 font-medium">Verify student UPI reference (UTR) codes and approve paid material downloads.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[650px]">
                  <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-4">Student Info</th>
                      <th className="p-4">Material</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">UTR Reference</th>
                      <th className="p-4">Submitted At</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {payments.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-400 font-semibold">
                          No payment requests submitted yet. Student UTR submissions will appear here live!
                        </td>
                      </tr>
                    ) : (
                      payments.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="p-4">
                            <div className="font-extrabold text-slate-900 text-sm">{p.studentName}</div>
                            <div className="text-slate-500 text-[11px]">{p.studentEmail}</div>
                          </td>
                          <td className="p-4 font-bold text-slate-900">
                            {p.material?.title || 'Unknown Material'}
                          </td>
                          <td className="p-4 font-extrabold text-brand-600">₹{p.amount}</td>
                          <td className="p-4 font-mono bg-slate-50 font-black text-slate-800 rounded px-2 py-1 border">
                            {p.paymentReference}
                          </td>
                          <td className="p-4 text-slate-500 text-[11px]">
                            {new Date(p.createdAt).toLocaleString()}
                          </td>
                          <td className="p-4">
                            {p.status === 'PENDING' && (
                              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-black text-[10px]">
                                PENDING
                              </span>
                            )}
                            {p.status === 'APPROVED' && (
                              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-black text-[10px]">
                                APPROVED
                              </span>
                            )}
                            {p.status === 'REJECTED' && (
                              <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-black text-[10px]">
                                REJECTED
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-right space-x-2">
                            {p.status === 'PENDING' && (
                              <>
                                <button
                                  onClick={() => handleApprovePayment(p.id)}
                                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] inline-flex items-center gap-1"
                                >
                                  <Check className="w-3.5 h-3.5" /> Approve
                                </button>
                                <button
                                  onClick={() => handleRejectPayment(p.id)}
                                  className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-[11px] inline-flex items-center gap-1"
                                >
                                  <X className="w-3.5 h-3.5" /> Reject
                                </button>
                              </>
                            )}
                            {p.status !== 'PENDING' && (
                              <span className="text-[11px] text-slate-400 italic">
                                Verified {p.verifiedAt ? new Date(p.verifiedAt).toLocaleDateString() : ''}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: WEBSITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h1 className="text-2xl font-black text-slate-900">Website & Payment Settings</h1>
              <p className="text-xs text-slate-500 font-medium">Update GTU site branding, social links, contact info, and UPI payment details.</p>
            </div>

            <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Website Name</label>
                  <input
                    type="text"
                    value={settingsForm.websiteName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, websiteName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">UPI ID</label>
                  <input
                    type="text"
                    value={settingsForm.upiId}
                    onChange={(e) => setSettingsForm({ ...settingsForm, upiId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={settingsForm.tagline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Payment QR Code Image URL</label>
                <input
                  type="text"
                  value={settingsForm.paymentQrUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, paymentQrUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">YouTube URL</label>
                  <input
                    type="text"
                    value={settingsForm.youtubeUrl}
                    onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Telegram URL</label>
                  <input
                    type="text"
                    value={settingsForm.telegramUrl}
                    onChange={(e) => setSettingsForm({ ...settingsForm, telegramUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Instagram URL</label>
                  <input
                    type="text"
                    value={settingsForm.instagramUrl}
                    onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">Contact Information</label>
                <input
                  type="text"
                  value={settingsForm.contactInfo}
                  onChange={(e) => setSettingsForm({ ...settingsForm, contactInfo: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl gradient-brand text-white font-black text-xs uppercase tracking-wider shadow-pink-glow"
              >
                Save Settings
              </button>
            </form>
          </div>
        )}

      </main>

      {/* MODAL: ADD / EDIT MATERIAL */}
      {showMaterialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowMaterialModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-black text-slate-900 mb-4">
              {editingMaterial ? 'Edit Material' : 'Add New Study Material'}
            </h2>
            <form onSubmit={handleSaveMaterial} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Material Title *</label>
                <input
                  type="text"
                  required
                  value={materialForm.title}
                  onChange={(e) => setMaterialForm({ ...materialForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Semester (1-8) *</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    required
                    value={materialForm.semester}
                    onChange={(e) => setMaterialForm({ ...materialForm, semester: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Subject Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DBMS"
                    value={materialForm.subject}
                    onChange={(e) => setMaterialForm({ ...materialForm, subject: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Unit / Topics *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unit 1 or All Units"
                  value={materialForm.unit}
                  onChange={(e) => setMaterialForm({ ...materialForm, unit: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Material Type</label>
                  <select
                    value={materialForm.type}
                    onChange={(e) => setMaterialForm({ ...materialForm, type: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  >
                    <option value="FREE">FREE</option>
                    <option value="PAID">PAID</option>
                  </select>
                </div>
                {materialForm.type === 'PAID' && (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Price (₹)</label>
                    <input
                      type="number"
                      value={materialForm.price}
                      onChange={(e) => setMaterialForm({ ...materialForm, price: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                    />
                  </div>
                )}
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">External Material URL (Drive/PDF) *</label>
                <input
                  type="url"
                  required
                  placeholder="https://drive.google.com/..."
                  value={materialForm.materialUrl}
                  onChange={(e) => setMaterialForm({ ...materialForm, materialUrl: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={materialForm.description}
                  onChange={(e) => setMaterialForm({ ...materialForm, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand text-white font-black uppercase shadow-pink-glow mt-2"
              >
                Save Material
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT NEWS */}
      {showNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative">
            <button onClick={() => setShowNewsModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-black text-slate-900 mb-4">
              {editingNews ? 'Edit News' : 'Add GTU Announcement'}
            </h2>
            <form onSubmit={handleSaveNews} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newsForm.title}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={4}
                  required
                  value={newsForm.description}
                  onChange={(e) => setNewsForm({ ...newsForm, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand text-white font-black uppercase shadow-pink-glow mt-2"
              >
                Save Announcement
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT AD */}
      {showAdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative">
            <button onClick={() => setShowAdModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-black text-slate-900 mb-4">
              {editingAd ? 'Edit Banner Ad' : 'Add New Banner Ad'}
            </h2>
            <form onSubmit={handleSaveAd} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={adForm.title}
                  onChange={(e) => setAdForm({ ...adForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Banner Image URL *</label>
                <input
                  type="url"
                  required
                  value={adForm.imageUrl}
                  onChange={(e) => setAdForm({ ...adForm, imageUrl: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Redirect / Target Link</label>
                <input
                  type="text"
                  value={adForm.redirectUrl}
                  onChange={(e) => setAdForm({ ...adForm, redirectUrl: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand text-white font-black uppercase shadow-pink-glow mt-2"
              >
                Save Banner
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
