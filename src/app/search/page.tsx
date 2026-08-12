'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, RefreshCw } from 'lucide-react';
import MaterialCard from '@/components/MaterialCard';
import PaymentModal from '@/components/PaymentModal';
import { Material, Settings } from '@/lib/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [semester, setSemester] = useState(searchParams.get('semester') || 'ALL');
  const [type, setType] = useState(searchParams.get('type') || 'ALL');

  const [materials, setMaterials] = useState<Material[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedPaidMaterial, setSelectedPaidMaterial] = useState<Material | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    fetchMaterials();
  }, [searchParams]);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (semester !== 'ALL') params.set('semester', semester);
      if (type !== 'ALL') params.set('type', type);

      const [matRes, setRes] = await Promise.all([
        fetch(`/api/materials?${params.toString()}`),
        fetch('/api/settings'),
      ]);

      const matData = await matRes.json();
      const setData = await setRes.json();

      if (matData.materials) setMaterials(matData.materials);
      if (setData.settings) setSettings(setData.settings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilter = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (semester !== 'ALL') params.set('semester', semester);
    if (type !== 'ALL') params.set('type', type);

    router.push(`/search?${params.toString()}`);
  };

  const handleResetFilter = () => {
    setQuery('');
    setSemester('ALL');
    setType('ALL');
    router.push('/search');
  };

  const handleBuy = (material: Material) => {
    setSelectedPaidMaterial(material);
    setIsPaymentModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-brand-400 text-xs font-extrabold uppercase tracking-wider">
          <Search className="w-4 h-4" /> Global Search & Filter
        </div>
        <h1 className="text-3xl font-black text-white mt-1">Search GTU Notes & Materials</h1>
      </div>

      {/* Filter Controls */}
      <div className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4">
        <form onSubmit={handleApplyFilter} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search keyword (e.g. DBMS, Computer Networks, OS)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-brand-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </div>

          <button
            type="submit"
            className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all shadow-glow-indigo"
          >
            Apply Search
          </button>
          <button
            type="button"
            onClick={handleResetFilter}
            className="bg-gray-900 border border-gray-700 text-gray-300 text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset
          </button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-800 text-xs">
          <div>
            <label className="block text-gray-400 font-medium mb-1">Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white"
            >
              <option value="ALL">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={s.toString()}>
                  Semester {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-400 font-medium mb-1">Free / Paid</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white"
            >
              <option value="ALL">All Notes</option>
              <option value="FREE">Free Notes Only</option>
              <option value="PAID">Premium Paid IMPs</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <h2 className="text-xl font-bold text-white mb-6">
          Search Results ({materials.length})
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-gray-900 animate-pulse rounded-2xl border border-gray-800"></div>
            ))}
          </div>
        ) : materials.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center text-gray-400 space-y-3">
            <p className="text-lg font-bold text-white">No matching materials found</p>
            <p className="text-xs">Try adjusting search keyword or clearing filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {materials.map((m) => (
              <MaterialCard key={m.id} material={m} onBuy={handleBuy} />
            ))}
          </div>
        )}
      </div>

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

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
