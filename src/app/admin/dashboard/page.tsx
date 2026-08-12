'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShieldAlert,
  FileText,
  DollarSign,
  Megaphone,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Newspaper,
  BookOpen,
  ShoppingBag,
  TrendingUp,
  Settings as SettingsIcon,
  Clock,
  ExternalLink,
  QrCode,
} from 'lucide-react';
import { Material, News, Advertisement, PaymentRequest, Settings } from '@/lib/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'materials' | 'payments' | 'news' | 'ads' | 'settings'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Data lists
  const [materials, setMaterials] = useState<Material[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);

  // Forms & Modals
  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false);
  const [isAddNewsOpen, setIsAddNewsOpen] = useState(false);
  const [isAddAdOpen, setIsAddAdOpen] = useState(false);

  // Form states
  const [matForm, setMatForm] = useState({
    title: '',
    semester: '4',
    subject: '',
    unit: 'Unit 1 & 2',
    description: '',
    type: 'FREE' as 'FREE' | 'PAID',
    price: '49',
    materialUrl: '',
    thumbnail: '',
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

  useEffect(() => {
    fetchStats();
    fetchMaterials();
    fetchNews();
    fetchAds();
    fetchPayments();
    fetchSettings();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/stats');
      if (res.status === 403) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.stats) setStats(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchMaterials = async () => {
    const res = await fetch('/api/admin/materials');
    const data = await res.json();
    if (data.materials) setMaterials(data.materials);
  };

  const fetchNews = async () => {
    const res = await fetch('/api/admin/news');
    const data = await res.json();
    if (data.news) setNews(data.news);
  };

  const fetchAds = async () => {
    const res = await fetch('/api/admin/ads');
    const data = await res.json();
    if (data.advertisements) setAds(data.advertisements);
  };

  const fetchPayments = async () => {
    const res = await fetch('/api/admin/payments');
    const data = await res.json();
    if (data.paymentRequests) setPayments(data.paymentRequests);
  };

  const fetchSettings = async () => {
    const res = await fetch('/api/settings');
    const data = await res.json();
    if (data.settings) {
      setSettings(data.settings);
      setSettingsForm(data.settings);
    }
  };

  // Material Creation
  const handleCreateMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/materials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(matForm),
      });
      if (res.ok) {
        setIsAddMaterialOpen(false);
        fetchMaterials();
        fetchStats();
      } else {
        const d = await res.json();
        alert(d.error || 'Error creating material');
      }
    } catch (err) {
      alert('Error creating material');
    }
  };

  // News Creation
  const handleCreateNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newsForm),
      });
      if (res.ok) {
        setIsAddNewsOpen(false);
        fetchNews();
        fetchStats();
      } else {
        alert('Error creating news');
      }
    } catch (err) {
      alert('Error creating news');
    }
  };

  // Ad Creation
  const handleCreateAd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adForm),
      });
      if (res.ok) {
        setIsAddAdOpen(false);
        fetchAds();
        fetchStats();
      } else {
        alert('Error creating advertisement');
      }
    } catch (err) {
      alert('Error creating ad');
    }
  };

  // Payment Verification Handler (Approve / Reject)
  const handlePaymentAction = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    await fetch('/api/admin/payments', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    fetchPayments();
    fetchStats();
  };

  // Settings Handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });
      if (res.ok) {
        alert('Website settings & UPI details updated successfully!');
        fetchSettings();
      } else {
        alert('Failed to update settings');
      }
    } catch (err) {
      alert('Error updating settings');
    }
  };

  // Delete Handlers
  const handleDeleteMaterial = async (id: string) => {
    if (!confirm('Delete material?')) return;
    await fetch(`/api/admin/materials?id=${id}`, { method: 'DELETE' });
    fetchMaterials();
    fetchStats();
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Delete news item?')) return;
    await fetch(`/api/admin/news?id=${id}`, { method: 'DELETE' });
    fetchNews();
    fetchStats();
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('Delete ad banner?')) return;
    await fetch(`/api/admin/ads?id=${id}`, { method: 'DELETE' });
    fetchAds();
    fetchStats();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400 text-sm">Loading Admin Dashboard...</p>
      </div>
    );
  }

  const s = stats?.stats || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-brand-950 border border-purple-500/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-purple-400 text-xs font-extrabold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" /> Administrative Control Panel
          </div>
          <h1 className="text-3xl font-black text-white mt-1">Pad Le Betaa Dashboard</h1>
          <p className="text-sm text-purple-200 mt-1">
            Manage notes, UPI payment requests, GTU news notices, banner ads, and UPI settings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAddMaterialOpen(true)}
            className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-glow-indigo flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Note
          </button>
          <button
            onClick={() => setIsAddNewsOpen(true)}
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Post News
          </button>
          <button
            onClick={() => setIsAddAdOpen(true)}
            className="bg-amber-600 hover:bg-amber-500 text-black font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Ad Banner
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-800 text-xs font-bold">
        {[
          { id: 'overview', label: 'Overview', icon: TrendingUp },
          { id: 'materials', label: `Materials (${materials.length})`, icon: FileText },
          { id: 'payments', label: `UPI Payments (${payments.length})`, icon: ShoppingBag },
          { id: 'news', label: `News (${news.length})`, icon: Newspaper },
          { id: 'ads', label: `Advertisements (${ads.length})`, icon: Megaphone },
          { id: 'settings', label: 'Website Settings', icon: SettingsIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-glow-indigo'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div className="bg-gray-900/80 p-5 rounded-2xl border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center justify-between">
                <span>Total Materials</span>
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-white mt-2">{s.totalMaterials || 0}</div>
              <span className="text-[10px] text-gray-400">
                {s.freeMaterials || 0} Free • {s.paidMaterials || 0} Paid
              </span>
            </div>

            <div className="bg-gray-900/80 p-5 rounded-2xl border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center justify-between">
                <span>Total Revenue</span>
                <DollarSign className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-amber-400 mt-2">₹{s.totalRevenue || 0}</div>
            </div>

            <div className="bg-gray-900/80 p-5 rounded-2xl border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center justify-between">
                <span>Pending Payments</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-amber-300 mt-2">{s.pendingPayments || 0}</div>
            </div>

            <div className="bg-gray-900/80 p-5 rounded-2xl border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center justify-between">
                <span>Approved Payments</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-emerald-400 mt-2">{s.approvedPayments || 0}</div>
            </div>

            <div className="bg-gray-900/80 p-5 rounded-2xl border border-gray-800 col-span-2 sm:col-span-1">
              <div className="text-xs text-gray-400 flex items-center justify-between">
                <span>News & Banners</span>
                <Megaphone className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-black text-purple-300 mt-2">
                {s.newsCount || 0} / {s.adsCount || 0}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4">
            <h3 className="font-bold text-base text-white">Recent Payment Submissions</h3>
            <div className="divide-y divide-gray-800 text-xs">
              {(stats?.recentPayments || []).map((req: any) => (
                <div key={req.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{req.material?.title}</div>
                    <div className="text-gray-400">
                      Student: {req.studentName} ({req.studentEmail}) • UTR: <span className="font-mono text-amber-300">{req.paymentReference}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-amber-400">₹{req.amount}</div>
                    <span
                      className={`text-[10px] font-bold ${
                        req.status === 'APPROVED'
                          ? 'text-emerald-400'
                          : req.status === 'PENDING'
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Materials Tab */}
      {activeTab === 'materials' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">All Study Materials</h2>
            <button
              onClick={() => setIsAddMaterialOpen(true)}
              className="bg-brand-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Material
            </button>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-gray-950 text-gray-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Semester</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Unit</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Drive URL</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {materials.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-800/50">
                    <td className="p-4 font-bold text-white max-w-xs truncate">{m.title}</td>
                    <td className="p-4">Sem {m.semester}</td>
                    <td className="p-4">{m.subject}</td>
                    <td className="p-4">{m.unit}</td>
                    <td className="p-4">
                      <span className={`font-bold px-2 py-0.5 rounded ${m.type === 'PAID' ? 'bg-amber-950 text-amber-400' : 'bg-emerald-950 text-emerald-400'}`}>
                        {m.type}
                      </span>
                    </td>
                    <td className="p-4 font-bold">₹{m.price}</td>
                    <td className="p-4 max-w-xs truncate font-mono text-gray-400">
                      <a href={m.materialUrl} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:underline flex items-center gap-1">
                        Drive Link <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteMaterial(m.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment Requests Tab */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Student Payment Verification Requests</h2>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-gray-950 text-gray-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-4">Material</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Student Email</th>
                  <th className="p-4">UPI UTR Ref ID</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Verification Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-800/50">
                    <td className="p-4 font-bold text-white max-w-xs truncate">{p.material?.title || p.materialId}</td>
                    <td className="p-4">{p.studentName}</td>
                    <td className="p-4 font-mono">{p.studentEmail}</td>
                    <td className="p-4 font-mono font-bold text-amber-300">{p.paymentReference}</td>
                    <td className="p-4 font-bold text-amber-400">₹{p.amount}</td>
                    <td className="p-4">
                      <span
                        className={`font-bold px-2 py-0.5 rounded ${
                          p.status === 'APPROVED'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                            : p.status === 'PENDING'
                            ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                            : 'bg-rose-950 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {p.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handlePaymentAction(p.id, 'APPROVED')}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg"
                          >
                            Approve Access
                          </button>
                          <button
                            onClick={() => handlePaymentAction(p.id, 'REJECTED')}
                            className="bg-rose-900 hover:bg-rose-800 text-rose-200 font-bold text-[11px] px-3 py-1.5 rounded-lg"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {p.status === 'APPROVED' && (
                        <span className="text-emerald-400 text-xs font-semibold">✓ Approved</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">GTU News & Announcements</h2>
            <button
              onClick={() => setIsAddNewsOpen(true)}
              className="bg-sky-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add News
            </button>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-gray-950 text-gray-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {news.map((n) => (
                  <tr key={n.id} className="hover:bg-gray-800/50">
                    <td className="p-4 font-bold text-white max-w-xs truncate">{n.title}</td>
                    <td className="p-4 max-w-md truncate">{n.description}</td>
                    <td className="p-4 font-bold text-sky-400">{n.status}</td>
                    <td className="p-4">{new Date(n.date).toLocaleDateString()}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteNews(n.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ads Tab */}
      {activeTab === 'ads' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Banner Advertisements</h2>
            <button
              onClick={() => setIsAddAdOpen(true)}
              className="bg-amber-600 text-black font-extrabold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Ad Banner
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ads.map((ad) => (
              <div key={ad.id} className="glass-card p-5 rounded-2xl border border-gray-800 space-y-4">
                <div className="h-32 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 relative">
                  <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">{ad.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{ad.redirectUrl}</p>
                  </div>
                  <button onClick={() => handleDeleteAd(ad.id)} className="p-1.5 text-rose-400 hover:text-rose-300">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-6 max-w-3xl">
          <h2 className="text-xl font-bold text-white">Website & UPI Settings</h2>
          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Website Name</label>
                <input
                  type="text"
                  required
                  value={settingsForm.websiteName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, websiteName: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">UPI ID (For Payments)</label>
                <input
                  type="text"
                  required
                  value={settingsForm.upiId}
                  onChange={(e) => setSettingsForm({ ...settingsForm, upiId: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-mono text-amber-300 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Website Tagline</label>
              <input
                type="text"
                required
                value={settingsForm.tagline}
                onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">UPI Payment QR Code Image URL</label>
              <input
                type="text"
                required
                value={settingsForm.paymentQrUrl}
                onChange={(e) => setSettingsForm({ ...settingsForm, paymentQrUrl: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Telegram Group Link</label>
                <input
                  type="text"
                  value={settingsForm.telegramUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, telegramUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">YouTube Channel Link</label>
                <input
                  type="text"
                  value={settingsForm.youtubeUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Contact Info Text</label>
              <input
                type="text"
                value={settingsForm.contactInfo}
                onChange={(e) => setSettingsForm({ ...settingsForm, contactInfo: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
              />
            </div>

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-glow-indigo"
            >
              Save Website Settings
            </button>
          </form>
        </div>
      )}

      {/* Add Material Modal */}
      {isAddMaterialOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#131C2E] border border-gray-700 rounded-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">Add New GTU Study Material</h3>
            <form onSubmit={handleCreateMaterial} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DBMS Unit 1 Handwritten Notes"
                  value={matForm.title}
                  onChange={(e) => setMatForm({ ...matForm, title: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 mb-1">Semester (1 to 8)</label>
                  <select
                    value={matForm.semester}
                    onChange={(e) => setMatForm({ ...matForm, semester: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s.toString()}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Subject Name & Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DBMS (3140709)"
                    value={matForm.subject}
                    onChange={(e) => setMatForm({ ...matForm, subject: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 mb-1">Unit</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Unit 1 & 2 or All Units"
                    value={matForm.unit}
                    onChange={(e) => setMatForm({ ...matForm, unit: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Access Type</label>
                  <select
                    value={matForm.type}
                    onChange={(e) => setMatForm({ ...matForm, type: e.target.value as any })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-bold"
                  >
                    <option value="FREE">FREE</option>
                    <option value="PAID">PAID (UPI Purchase)</option>
                  </select>
                </div>
              </div>

              {matForm.type === 'PAID' && (
                <div>
                  <label className="block text-gray-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={matForm.price}
                    onChange={(e) => setMatForm({ ...matForm, price: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-bold"
                  />
                </div>
              )}

              <div>
                <label className="block text-gray-300 mb-1">Google Drive / Material PDF Link</label>
                <input
                  type="text"
                  required
                  placeholder="https://drive.google.com/..."
                  value={matForm.materialUrl}
                  onChange={(e) => setMatForm({ ...matForm, materialUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddMaterialOpen(false)}
                  className="px-4 py-2 bg-gray-800 text-white rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2 bg-brand-600 text-white font-bold rounded-xl">
                  Publish Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add News Modal */}
      {isAddNewsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#131C2E] border border-gray-700 rounded-2xl max-w-xl w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Post News Notice</h3>
            <form onSubmit={handleCreateNews} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newsForm.title}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Description</label>
                <textarea
                  required
                  rows={4}
                  value={newsForm.description}
                  onChange={(e) => setNewsForm({ ...newsForm, description: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddNewsOpen(false)}
                  className="px-4 py-2 bg-gray-800 text-white rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2 bg-sky-600 text-white font-bold rounded-xl">
                  Publish News
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Ad Modal */}
      {isAddAdOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#131C2E] border border-gray-700 rounded-2xl max-w-xl w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Add Banner Advertisement</h3>
            <form onSubmit={handleCreateAd} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={adForm.title}
                  onChange={(e) => setAdForm({ ...adForm, title: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Banner Image URL</label>
                <input
                  type="text"
                  required
                  placeholder="https://..."
                  value={adForm.imageUrl}
                  onChange={(e) => setAdForm({ ...adForm, imageUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Redirect URL</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={adForm.redirectUrl}
                  onChange={(e) => setAdForm({ ...adForm, redirectUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-white font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddAdOpen(false)}
                  className="px-4 py-2 bg-gray-800 text-white rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2 bg-amber-600 text-black font-extrabold rounded-xl">
                  Activate Banner Ad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
