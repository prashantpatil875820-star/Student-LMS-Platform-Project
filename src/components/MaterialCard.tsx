'use client';

import React from 'react';
import Link from 'next/link';
import { Download, Lock, Sparkles, ExternalLink, BookOpen } from 'lucide-react';
import { Material } from '@/lib/types';

export type MaterialItem = Material;

export interface MaterialCardProps {
  material: Material;
  onBuy?: (material: Material) => void;
  onSelectPaid?: (material: Material) => void;
  onCheckStatus?: () => void;
}

export default function MaterialCard({ material, onBuy, onSelectPaid }: MaterialCardProps) {
  const handleBuyClick = () => {
    if (onBuy) onBuy(material);
    if (onSelectPaid) onSelectPaid(material);
  };
  const isPaid = material.type === 'PAID';

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full border border-gray-800/80 hover:border-brand-500/50 transition-all">
      {/* Thumbnail & Badges */}
      <div className="relative aspect-[16/9] w-full bg-gray-900 overflow-hidden">
        <img
          src={
            material.thumbnail ||
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
          }
          alt={material.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131C2E] via-transparent to-black/30"></div>

        {/* Free / Paid Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {isPaid ? (
            <span className="badge-paid text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-glow-amber">
              <Sparkles className="w-3 h-3 fill-black" /> ₹{material.price}
            </span>
          ) : (
            <span className="badge-free text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-glow-emerald">
              FREE
            </span>
          )}

          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/60 border border-gray-700 text-gray-200">
            {material.unit}
          </span>
        </div>

        {/* Subject & Semester Tag */}
        <div className="absolute bottom-2 left-3 right-3 text-xs text-gray-300 flex items-center justify-between">
          <span className="bg-black/60 px-2 py-0.5 rounded font-medium text-[11px] truncate max-w-[65%]">
            {material.subject}
          </span>
          <span className="text-[11px] font-extrabold text-brand-300">
            Sem {material.semester}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-bold text-base text-white group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
            {material.title}
          </h3>
          {material.description && (
            <p className="text-xs text-gray-400 line-clamp-2 mt-1.5 leading-relaxed">
              {material.description}
            </p>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
          <div className="text-[11px] text-gray-400">
            {isPaid ? (
              <span className="text-amber-400 font-bold">UPI Payment Verified</span>
            ) : (
              <span className="text-emerald-400 font-bold">Direct Open</span>
            )}
          </div>

          <div>
            {isPaid ? (
              <button
                onClick={handleBuyClick}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-glow-amber"
              >
                <Lock className="w-3.5 h-3.5" /> Buy ₹{material.price}
              </button>
            ) : (
              <a
                href={material.materialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-glow-indigo"
              >
                <Download className="w-3.5 h-3.5" /> Open Drive Note
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
