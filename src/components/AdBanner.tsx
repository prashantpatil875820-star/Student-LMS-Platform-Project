'use client';

import React, { useEffect, useState } from 'react';
import { ExternalLink, Sparkles, Megaphone } from 'lucide-react';
import { AdvertisementItem, AdPosition } from '@/lib/types';

interface AdBannerProps {
  position: AdPosition;
  className?: string;
}

export default function AdBanner({ position, className = '' }: AdBannerProps) {
  const [ad, setAd] = useState<AdvertisementItem | null>(null);

  useEffect(() => {
    fetchAd();
  }, [position]);

  const fetchAd = async () => {
    try {
      const res = await fetch(`/api/ads?position=${position}&limit=1`);
      const data = await res.json();
      if (data.ads && data.ads.length > 0) {
        setAd(data.ads[0]);
      }
    } catch (err) {}
  };

  if (!ad) return null;

  const handleClick = async () => {
    try {
      await fetch('/api/ads/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adId: ad.id, type: 'click' }),
      });
    } catch (e) {}
    window.open(ad.targetUrl || ad.redirectUrl || '#', '_blank');
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-indigo-950/40 p-4 sm:p-6 transition-all hover:border-amber-400/80 shadow-2xl ${className}`}
    >
      <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider text-amber-300 border border-amber-500/20">
        <Megaphone className="w-3 h-3 text-amber-400" /> SPONSORED
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        <div className="w-full sm:w-48 h-28 rounded-xl overflow-hidden shrink-0 border border-gray-700">
          <img
            src={ad.bannerImage || ad.imageUrl}
            alt={ad.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h4 className="text-lg sm:text-xl font-black text-white group-hover:text-amber-300 transition-colors flex items-center justify-center sm:justify-start gap-2">
            {ad.title}
            <ExternalLink className="w-4 h-4 text-amber-400 shrink-0" />
          </h4>
          {ad.description && (
            <p className="text-xs sm:text-sm text-gray-300 mt-1 line-clamp-2 leading-relaxed">
              {ad.description}
            </p>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-400 mt-3 group-hover:underline">
            Learn More & Explore <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
          </span>
        </div>
      </div>
    </div>
  );
}
