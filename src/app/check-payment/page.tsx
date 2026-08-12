'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, CheckCircle2, Clock, XCircle, ExternalLink, Mail, ArrowRight } from 'lucide-react';
import { PaymentRequest } from '@/lib/types';

export default function CheckPaymentPage() {
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(`/api/payments/check?email=${encodeURIComponent(email.trim())}`);
      const data = await res.json();
      if (data.requests) setRequests(data.requests);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-black text-white">Check Paid Note Access Status</h1>
        <p className="text-sm text-gray-400 max-w-lg mx-auto">
          Enter the email address you used when submitting your UPI UTR reference to check approval status.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="glass-card rounded-2xl p-6 border border-gray-800 space-y-4 max-w-xl mx-auto">
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-1">Registered Student Email</label>
          <div className="relative">
            <input
              type="email"
              required
              placeholder="student@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-amber-500"
            />
            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-sm py-3 rounded-xl transition-all shadow-glow-amber flex items-center justify-center gap-2"
        >
          {loading ? 'Searching Requests...' : 'Check Payment Status'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Results */}
      {searched && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Payment Requests ({requests.length})</h2>

          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading payment requests...</div>
          ) : requests.length === 0 ? (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-400">
              No payment requests found for email <span className="text-white font-bold">{email}</span>.
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="glass-card rounded-2xl p-5 border border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-base">{req.material?.title || 'Study Note'}</span>
                      {req.status === 'APPROVED' && (
                        <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> APPROVED
                        </span>
                      )}
                      {req.status === 'PENDING' && (
                        <span className="bg-amber-950 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          <Clock className="w-3 h-3" /> PENDING VERIFICATION
                        </span>
                      )}
                      {req.status === 'REJECTED' && (
                        <span className="bg-rose-950 text-rose-400 border border-rose-500/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          <XCircle className="w-3 h-3" /> REJECTED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">
                      UTR Ref: <span className="font-mono text-amber-300">{req.paymentReference}</span> • Amount: ₹{req.amount}
                    </p>
                  </div>

                  <div>
                    {req.status === 'APPROVED' && req.material?.materialUrl ? (
                      <a
                        href={req.material.materialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-glow-emerald"
                      >
                        Open Google Drive Note <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : req.status === 'PENDING' ? (
                      <span className="text-xs text-amber-400 font-semibold italic">
                        Under Admin Review (Approve soon)
                      </span>
                    ) : (
                      <span className="text-xs text-rose-400 font-semibold">
                        Reference Invalid or Unverified
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
