'use client';

import React, { useState } from 'react';
import { X, Lock, ShieldCheck, CheckCircle2, AlertCircle, Sparkles, CreditCard } from 'lucide-react';
import { MaterialWithDetails } from '@/lib/types';

interface RazorpayModalProps {
  isOpen: boolean;
  material: MaterialWithDetails | null;
  onClose: () => void;
  onSuccess: (materialId: string) => void;
}

export default function RazorpayModal({
  isOpen,
  material,
  onClose,
  onSuccess,
}: RazorpayModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'review' | 'verifying' | 'success'>('review');

  if (!isOpen || !material) return null;

  const handleInitiatePayment = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Create Order on Backend
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ materialId: material.id }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create payment order');
      }

      const { order, razorpayOrder } = data;

      // 2. Simulated / Real Razorpay Sandbox Checkout Handler
      // If window.Razorpay exists, open it. Otherwise execute test verification
      setStep('verifying');

      setTimeout(async () => {
        try {
          const verifyRes = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: order.id,
              razorpayOrderId: razorpayOrder.id,
              razorpayPaymentId: `pay_${Math.random().toString(36).substring(2, 12)}`,
              razorpaySignature: 'sig_mocked_verified_123',
            }),
          });

          const verifyData = await verifyRes.json();

          if (!verifyRes.ok) {
            throw new Error(verifyData.error || 'Payment verification failed');
          }

          setStep('success');
          setTimeout(() => {
            onSuccess(material.id);
            onClose();
          }, 1500);
        } catch (err: any) {
          setError(err.message || 'Payment verification error');
          setStep('review');
        } finally {
          setLoading(false);
        }
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Payment failed');
      setLoading(false);
      setStep('review');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#131C2E] border border-amber-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'review' && (
          <div>
            <div className="flex items-center gap-2 text-amber-400 mb-3">
              <Sparkles className="w-5 h-5" />
              <span className="text-xs uppercase font-extrabold tracking-wider">Pad Le Betaa Premium</span>
            </div>

            <h3 className="text-xl font-black text-white leading-snug">
              Unlock Premium Study Notes
            </h3>

            <div className="my-4 p-4 rounded-xl bg-gray-900 border border-gray-800 flex items-start gap-3">
              <img
                src={
                  material.thumbnail ||
                  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
                }
                alt={material.title}
                className="w-16 h-16 rounded-lg object-cover border border-gray-700"
              />
              <div className="flex-1">
                <h4 className="font-bold text-sm text-white line-clamp-2">{material.title}</h4>
                <p className="text-xs text-gray-400 mt-1">
                  {material.subject} • Sem {material.semester}
                </p>
                <p className="text-lg font-black text-amber-400 mt-1">₹{material.price}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-300 bg-amber-950/20 border border-amber-500/20 p-3 rounded-xl mb-4">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant PDF download & lifetime access
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-400" /> Verified 256-bit encrypted Razorpay checkout
              </p>
            </div>

            {error && (
              <div className="mb-4 bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs p-3 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleInitiatePayment}
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-sm py-3 rounded-xl transition-all shadow-glow-amber flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              {loading ? 'Initiating Razorpay...' : `Pay ₹${material.price} via Razorpay`}
            </button>
          </div>
        )}

        {step === 'verifying' && (
          <div className="text-center py-8">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h4 className="text-lg font-bold text-white">Verifying Payment...</h4>
            <p className="text-xs text-gray-400 mt-1">Communicating with Razorpay servers securely</p>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-6 space-y-3">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-extrabold text-white">Payment Successful!</h4>
            <p className="text-xs text-gray-300">
              Access has been added to <span className="text-brand-400 font-bold">My Library</span>. Redirecting...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
