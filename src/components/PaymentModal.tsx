'use client';

import React, { useState } from 'react';
import { X, QrCode, CheckCircle2, AlertCircle, Copy, ArrowRight, ShieldCheck } from 'lucide-react';
import { Material, Settings } from '@/lib/types';

interface PaymentModalProps {
  isOpen?: boolean;
  material: Material | null;
  settings?: Settings | null;
  onClose: () => void;
  onSuccess?: (utr: string) => void;
}

export default function PaymentModal({
  isOpen = true,
  material,
  settings,
  onClose,
  onSuccess,
}: PaymentModalProps) {
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [paymentReference, setPaymentReference] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !material) return null;

  const upiId = settings?.upiId || 'padlebetaa@upi';
  const qrUrl =
    settings?.paymentQrUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(upiId)}&pn=Pad%20Le%20Betaa%20GTU&am=${material.price}&cu=INR`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/payments/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          materialId: material.id,
          studentName,
          studentEmail,
          paymentReference,
          amount: material.price,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit payment reference');
      }

      setSubmitted(true);
      setTimeout(() => {
        if (onSuccess) onSuccess(paymentReference);
      }, 3000);
    } catch (err: any) {
      setError(err.message || 'Error submitting payment request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#131C2E] border border-amber-500/40 rounded-3xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-4">
            <div className="text-center">
              <span className="bg-amber-950/80 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full">
                ⚡ Direct UPI Instant Payment
              </span>
              <h3 className="text-xl font-black text-white mt-2">Unlock Premium Study Material</h3>
              <p className="text-xs text-gray-400 mt-1">{material.title}</p>
              <div className="text-2xl font-black text-amber-400 mt-1">₹{material.price}</div>
            </div>

            {/* QR Code Section */}
            <div className="bg-gray-900/90 border border-gray-800 p-4 rounded-2xl text-center space-y-3">
              <div className="w-44 h-44 mx-auto bg-white p-2 rounded-xl shadow-md border border-gray-700">
                <img src={qrUrl} alt="UPI Payment QR Code" className="w-full h-full object-contain" />
              </div>

              <div className="flex items-center justify-between bg-black/50 px-3 py-2 rounded-xl border border-gray-800 text-xs">
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">UPI ID</div>
                  <div className="font-mono font-bold text-amber-300">{upiId}</div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="text-[11px] text-gray-400">
                Scan QR or copy UPI ID using GPay, PhonePe, Paytm, or BHIM.
              </p>
            </div>

            {error && (
              <div className="bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs p-3 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prashant Patil"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Your Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="student@gmail.com"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">
                  UPI UTR / Transaction Reference Number (12 digits)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 423819283719"
                  value={paymentReference}
                  onChange={(e) => setPaymentReference(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-white font-mono focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-sm py-3 rounded-xl transition-all shadow-glow-amber flex items-center justify-center gap-2 mt-2"
              >
                {loading ? 'Submitting UTR Reference...' : 'Submit Payment UTR Reference'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-white">Payment Reference Submitted!</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Your UTR Reference ID (<span className="font-mono text-amber-300">{paymentReference}</span>) has been received. 
              The Admin will verify your payment and grant instant download access.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
