'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  BookOpen,
  Sparkles,
  ArrowRight,
  Flame,
  Award,
  Newspaper,
  CheckCircle,
} from 'lucide-react';
import MaterialCard from '@/components/MaterialCard';
import PaymentModal from '@/components/PaymentModal';
import { Material, News, Advertisement, Settings } from '@/lib/types';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [materials, setMaterials] = useState<Material[]>([]);
  const [newsList, setNewsList] = useState<News[]>([]);
  const [adsList, setAdsList] = useState<Advertisement[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedPaidMaterial, setSelectedPaidMaterial] = useState<Material | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [matRes, newsRes, adsRes, setRes] = await Promise.all([
        fetch('/api/materials'),
        fetch('/api/news'),
        fetch('/api/ads'),
        fetch('/api/settings'),
      ]);

      const matData = await matRes.json();
      const newsData = await newsRes.json();
      const adsData = await adsRes.json();
      const setData = await setRes.json();

      if (matData.materials) setMaterials(matData.materials);
      if (newsData.news) setNewsList(newsData.news);
      if (adsData.ads) setAdsList(adsData.ads);
      if (setData.settings) setSettings(setData.settings);
    } catch (err) {
      console.error('Failed to load homepage data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleBuy = (material: Material) => {
    setSelectedPaidMaterial(material);
    setIsPaymentModalOpen(true);
  };

  const freeNotes = materials.filter((m) => m.type === 'FREE');
  const paidNotes = materials.filter((m) => m.type === 'PAID');

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-16 pb-24 border-b border-slate-800">
        
        {/* Glow Aura Backgrounds */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-500/25 via-purple-500/20 to-amber-500/25 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-brand-500/40 text-slate-200 text-xs sm:text-sm px-4 py-2 rounded-full font-black shadow-2xl backdrop-blur-xl">
            <Flame className="w-4.5 h-4.5 text-amber-400 fill-amber-400 animate-bounce" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-brand-300 to-indigo-300">
              #1 GTU & Engineering Student LMS Platform
            </span>
            <Sparkles className="w-4 h-4 text-brand-400" />
          </div>

          {/* Attractive Title */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight max-w-5xl mx-auto leading-none text-white drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)]">
            <span className="inline-block hover:scale-105 transition-transform duration-300">PAD LE</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-pink-400 via-indigo-400 to-amber-300 drop-shadow-[0_10px_30px_rgba(255,45,85,0.5)]">
              BETAA
            </span> 🚀
          </h1>

          <p className="text-xl sm:text-2xl text-slate-200 font-extrabold max-w-3xl mx-auto tracking-tight">
            “Study Smart. Beat Procrastination. Score 8+ SPI!” 🎓
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Free unit-wise handwritten notes, GTU PYQ paper solutions, MIMP question banks, Pomodoro focus timer, and instant AI doubt solver.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto mt-8 relative">
            <div className="relative flex items-center shadow-2xl">
              <input
                type="text"
                placeholder="Search DBMS, Computer Networks, OS, Data Structures, PYQ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#131C2E] border-2 border-brand-500/60 rounded-2xl pl-12 pr-32 py-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:border-brand-400 shadow-glow-indigo"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-4" />

              <button
                type="submit"
                className="absolute right-2 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all shadow-glow-indigo flex items-center gap-1.5"
              >
                Search <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Trending Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-gray-400">
            <span className="font-semibold text-gray-300">Popular GTU Subjects:</span>
            <Link href="/search?q=DBMS" className="bg-gray-900 border border-gray-800 px-2.5 py-1 rounded-lg hover:border-brand-500 hover:text-white transition-colors">
              DBMS (3140709)
            </Link>
            <Link href="/search?q=Computer+Networks" className="bg-gray-900 border border-gray-800 px-2.5 py-1 rounded-lg hover:border-brand-500 hover:text-white transition-colors">
              Computer Networks (3150710)
            </Link>
            <Link href="/search?q=Operating+System" className="bg-gray-900 border border-gray-800 px-2.5 py-1 rounded-lg hover:border-brand-500 hover:text-white transition-colors">
              Operating System
            </Link>
            <Link href="/search?type=PAID" className="bg-amber-950/40 border border-amber-500/30 text-amber-300 px-2.5 py-1 rounded-lg hover:border-amber-400 transition-colors font-bold">
              GTU 8+ SPI IMPs
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive LMS Quick Launchers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard"
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-indigo-500/30 hover:border-indigo-400 transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                📊
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded-full">
                LMS Hub
              </span>
            </div>
            <div>
              <h3 className="font-black text-white text-base group-hover:text-indigo-300 transition-colors">
                Student Dashboard
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Track study hours, enrollment, badges & GTU progress
              </p>
            </div>
            <div className="text-xs font-bold text-indigo-400 flex items-center gap-1">
              Open Dashboard →
            </div>
          </Link>

          <Link
            href="/study-material"
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-emerald-500/30 hover:border-emerald-400 transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                📚
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full">
                GTU Notes
              </span>
            </div>
            <div>
              <h3 className="font-black text-white text-base group-hover:text-emerald-300 transition-colors">
                Notes & Solved PYQs
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Handwritten notes, MIMP questions & paper solutions
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              Browse Notes →
            </div>
          </Link>

          <Link
            href="/ai-assistant"
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 border border-brand-500/30 hover:border-brand-400 transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
                🤖
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-brand-300 bg-brand-500/20 px-2 py-0.5 rounded-full">
                AI Doubts
              </span>
            </div>
            <div>
              <h3 className="font-black text-white text-base group-hover:text-brand-300 transition-colors">
                Padh Le Betaa AI Bot
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Ask GTU doubts, generate flashcards & summaries
              </p>
            </div>
            <div className="text-xs font-bold text-brand-400 flex items-center gap-1">
              Ask AI →
            </div>
          </Link>
        </div>
      </section>

      {/* Advertisements Banner */}
      {adsList.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {adsList.map((ad) => (
              <a
                key={ad.id}
                href={ad.redirectUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-indigo-950/40 p-4 transition-all hover:border-amber-400"
              >
                <div className="flex items-center gap-4">
                  <div className="w-32 h-20 rounded-xl overflow-hidden shrink-0 border border-gray-700">
                    <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-amber-300">{ad.title}</h4>
                    <span className="text-xs text-amber-400 font-semibold mt-1 inline-block">Explore Now →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Semester Selection Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-brand-400 text-xs font-extrabold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" /> GTU B.E. Semesters
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Select Semester to Access Study Notes
            </h2>
          </div>
          <Link
            href="/semesters"
            className="text-sm font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            View All Semesters & Subjects →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((semNum) => (
            <Link
              key={semNum}
              href={`/search?semester=${semNum}`}
              className="glass-card p-4 rounded-2xl text-center border border-gray-800 hover:border-brand-500 transition-all group flex flex-col items-center justify-center space-y-2 hover:scale-105"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-600/20 text-brand-400 group-hover:bg-brand-600 group-hover:text-white flex items-center justify-center font-black text-lg transition-colors">
                S{semNum}
              </div>
              <div className="font-bold text-sm text-white">Sem {semNum}</div>
              <span className="text-[10px] text-gray-400 font-medium group-hover:text-brand-300">
                Explore
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Free Study Notes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Free Study Materials
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Free Handwritten Notes & Practical Codes
            </h2>
          </div>
          <Link
            href="/search?type=FREE"
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            Browse All Free Notes ({freeNotes.length}) →
          </Link>
        </div>

        {freeNotes.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-400">
            No free notes published yet. Add notes from Admin panel!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {freeNotes.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        )}
      </section>

      {/* Premium Notes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-950/30 via-indigo-950/30 to-purple-950/30 border border-amber-500/30 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-wider">
                <Award className="w-4 h-4" /> GTU Exam Topper Question Banks
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Premium GTU IMP Question Banks & Solved PYQs
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">
                Pay via GPay/PhonePe/Paytm UPI. Admin verifies UTR reference and approves instant drive download.
              </p>
            </div>
            <Link
              href="/search?type=PAID"
              className="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              Browse Premium Notes ({paidNotes.length}) →
            </Link>
          </div>

          {paidNotes.length === 0 ? (
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 text-center text-gray-400">
              No premium notes published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paidNotes.map((m) => (
                <MaterialCard key={m.id} material={m} onBuy={handleBuy} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GTU News Section */}
      {newsList.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-sky-400 text-xs font-extrabold uppercase tracking-wider">
                <Newspaper className="w-4 h-4" /> Latest Notices
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                GTU Official News & Exam Announcements
              </h2>
            </div>
            <Link href="/news" className="text-sm font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1">
              All GTU News Portal →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsList.map((item) => (
              <div key={item.id} className="glass-card rounded-2xl p-5 border border-gray-800 space-y-3">
                <div className="text-[11px] font-bold text-sky-400 uppercase">GTU Notice</div>
                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{item.description}</p>
                <div className="pt-2 text-[11px] text-gray-500">
                  Published: {new Date(item.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Payment Submission Modal */}
      {isPaymentModalOpen && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          material={selectedPaidMaterial}
          settings={settings}
          onClose={() => setIsPaymentModalOpen(false)}
          onSuccess={() => {
            setIsPaymentModalOpen(false);
            router.push('/check-payment');
          }}
        />
      )}
    </div>
  );
}
