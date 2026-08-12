'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MaterialCard, { MaterialItem } from '@/components/MaterialCard';
import PaymentModal from '@/components/PaymentModal';
import PaymentStatusModal from '@/components/PaymentStatusModal';
import { Search, Filter, BookOpen, Layers, CheckCircle2, Lock, ArrowLeft, RefreshCw } from 'lucide-react';

function MaterialContent() {
  const searchParams = useSearchParams();

  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedSemester, setSelectedSemester] = useState<number | 'ALL'>('ALL');
  const [selectedType, setSelectedType] = useState<'ALL' | 'FREE' | 'PAID'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedPaidMaterial, setSelectedPaidMaterial] = useState<MaterialItem | null>(null);
  const [statusModalUtr, setStatusModalUtr] = useState<string | null>(null);
  const [showStatusModal, setShowStatusModal] = useState(false);

  useEffect(() => {
    const semParam = searchParams.get('semester');
    if (semParam) {
      const parsed = parseInt(semParam, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 8) {
        setSelectedSemester(parsed);
      }
    }

    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchMaterials();
  }, [selectedSemester, selectedType]);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      let url = '/api/materials?';
      if (selectedSemester !== 'ALL') url += `semester=${selectedSemester}&`;
      if (selectedType !== 'ALL') url += `type=${selectedType}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.success && data.materials) {
        setMaterials(data.materials);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (utr: string) => {
    setSelectedPaidMaterial(null);
    setStatusModalUtr(utr);
    setShowStatusModal(true);
  };

  // Filter materials locally by search query
  const filteredMaterials = materials.filter((material) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      material.title.toLowerCase().includes(q) ||
      material.subject.toLowerCase().includes(q) ||
      material.unit.toLowerCase().includes(q) ||
      (material.description && material.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-8">
      
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider bg-brand-50 text-brand-600 inline-block border border-brand-200">
          GTU Engineering Notes
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900">
          Study Material Repository
        </h1>
        <p className="text-xs sm:text-base text-slate-600 font-medium">
          Access unit-wise handwritten notes, solved papers, and GTU IMP question banks.
        </p>
      </div>

      {/* FILTER & SEARCH BAR SECTION */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-md space-y-4">
        
        {/* Top Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search by subject, paper, or unit (e.g. DBMS, CN, OS, DS)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* SWIPEABLE SEMESTER TABS (MOBILE PERFECT HORIZONTAL SCROLL) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              Filter by GTU Semester:
            </span>
            {selectedSemester !== 'ALL' && (
              <button
                onClick={() => setSelectedSemester('ALL')}
                className="text-[11px] font-extrabold text-brand-600 hover:underline"
              >
                Reset Semester
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-2 px-2">
            <button
              onClick={() => setSelectedSemester('ALL')}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs shrink-0 transition-all ${
                selectedSemester === 'ALL'
                  ? 'gradient-brand text-white shadow-pink-glow'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Semesters
            </button>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <button
                key={sem}
                onClick={() => setSelectedSemester(sem)}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs shrink-0 transition-all ${
                  selectedSemester === sem
                    ? 'gradient-brand text-white shadow-pink-glow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Sem {sem}
              </button>
            ))}
          </div>
        </div>

        {/* TYPE FILTER TABS (FREE / PAID / ALL) */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 mr-1">
              Type:
            </span>
            {(['ALL', 'FREE', 'PAID'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                  selectedType === type
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'ALL' ? 'All Types' : type}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setStatusModalUtr('');
              setShowStatusModal(true);
            }}
            className="text-xs font-extrabold text-brand-600 hover:underline flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" /> Check Paid Link Access
          </button>
        </div>

      </div>

      {/* RESULTS LISTING */}
      {loading ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 text-slate-500 font-extrabold text-sm">
          Loading GTU Study Materials...
        </div>
      ) : filteredMaterials.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-black text-slate-800">No Study Materials Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No materials found matching your current semester or search filter. Try resetting filters.
          </p>
          <button
            onClick={() => {
              setSelectedSemester('ALL');
              setSelectedType('ALL');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-black text-xs uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredMaterials.map((material) => (
            <MaterialCard
              key={material.id}
              material={material}
              onSelectPaid={(m) => setSelectedPaidMaterial(m)}
              onCheckStatus={() => {
                setStatusModalUtr('');
                setShowStatusModal(true);
              }}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {selectedPaidMaterial && (
        <PaymentModal
          material={selectedPaidMaterial}
          onClose={() => setSelectedPaidMaterial(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {showStatusModal && (
        <PaymentStatusModal
          initialUtr={statusModalUtr || ''}
          onClose={() => setShowStatusModal(false)}
        />
      )}
    </div>
  );
}

export default function StudyMaterialPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<div className="text-center py-20 font-bold text-sm">Loading GTU Study Materials...</div>}>
          <MaterialContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
