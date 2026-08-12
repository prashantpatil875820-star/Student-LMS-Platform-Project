'use client';

import React, { useState, useEffect } from 'react';
import { X, Search, CheckCircle, Clock, XCircle, ExternalLink, AlertCircle } from 'lucide-react';

interface PaymentStatusModalProps {
  initialUtr?: string;
  onClose: () => void;
}

export default function PaymentStatusModal({ initialUtr = '', onClose }: PaymentStatusModalProps) {
  const [query, setQuery] = useState(initialUtr);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [error, setError] = useState('');

  const fetchStatus = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const res = await fetch(`/api/payments/verify?reference=${encodeURIComponent(searchQuery.trim())}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No matching payment request found.');
      }

      setResults(data.paymentRequests);
    } catch (err: any) {
      setError(err.message || 'Payment record not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialUtr) {
      fetchStatus(initialUtr);
    }
  }, [initialUtr]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStatus(query);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-brand-100 max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-50 text-sky-600 inline-block mb-2">
            Payment Verification & Access
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Check Payment Approval Status
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter your 12-digit UTR/Reference number or Email to retrieve paid note access.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter UTR code or Email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-brand-600 transition-colors flex items-center gap-1.5"
          >
            <Search className="w-4 h-4" /> Search
          </button>
        </form>

        {loading && (
          <div className="py-8 text-center text-slate-500 text-sm font-semibold animate-pulse">
            Checking admin verification status...
          </div>
        )}

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 text-red-600 text-xs font-bold flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {results && results.length > 0 && (
          <div className="space-y-4">
            {results.map((req) => (
              <div
                key={req.id}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-900 text-sm">
                    {req.material.title}
                  </span>

                  {req.status === 'APPROVED' && (
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-700 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> APPROVED
                    </span>
                  )}
                  {req.status === 'PENDING' && (
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> PENDING
                    </span>
                  )}
                  {req.status === 'REJECTED' && (
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-red-100 text-red-700 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> REJECTED
                    </span>
                  )}
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <p><strong className="text-slate-800">Student:</strong> {req.studentName} ({req.studentEmail})</p>
                  <p><strong className="text-slate-800">UTR / Ref:</strong> <code className="font-mono bg-white px-1.5 py-0.5 rounded border">{req.paymentReference}</code></p>
                  <p><strong className="text-slate-800">Submitted:</strong> {new Date(req.createdAt).toLocaleString()}</p>
                </div>

                {req.status === 'APPROVED' && req.material.materialUrl ? (
                  <a
                    href={req.material.materialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full mt-2 py-3 px-4 rounded-xl bg-brand-gradient text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-pink-glow"
                  >
                    Open Paid Material <ExternalLink className="w-4 h-4" />
                  </a>
                ) : req.status === 'PENDING' ? (
                  <p className="text-xs text-amber-700 font-semibold bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                    ⏳ Admin is verifying your payment UTR. Please check back in a few minutes or refresh.
                  </p>
                ) : (
                  <p className="text-xs text-red-700 font-semibold bg-red-50 p-2.5 rounded-xl border border-red-200">
                    ❌ Payment rejected. Please re-check your UTR or contact admin support.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
