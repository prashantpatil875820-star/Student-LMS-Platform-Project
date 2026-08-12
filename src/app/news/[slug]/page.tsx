'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Newspaper, Calendar, ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { NewsItem } from '@/lib/types';

export default function NewsDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();

  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/news/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.news) setNews(data.news);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400 text-sm">Loading Article...</p>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Article Not Found</h2>
        <Link href="/news" className="inline-block bg-sky-600 text-white text-xs font-bold px-4 py-2 rounded-xl">
          Back to News Portal
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to News List
      </button>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-gray-800 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sky-400 text-xs font-extrabold uppercase tracking-wider">
            <Newspaper className="w-4 h-4" /> {(news.category || 'GTU_NOTICE').replace('_', ' ')}
            {news.isBreaking && (
              <span className="bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded-full font-black">
                BREAKING
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            {news.title}
          </h1>

          <div className="flex items-center gap-4 text-xs text-gray-400 pt-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              Published: {new Date(news.publishedAt || news.date).toLocaleDateString()}
            </span>
          </div>
        </div>

        {news.imageUrl && (
          <div className="w-full h-80 rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
            <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="text-sm sm:text-base text-gray-200 leading-relaxed whitespace-pre-line border-t border-gray-800 pt-6">
          {news.content}
        </div>

        {news.externalLink && (
          <div className="pt-4 border-t border-gray-800">
            <a
              href={news.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-glow-indigo"
            >
              Visit Official Link / Form <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
