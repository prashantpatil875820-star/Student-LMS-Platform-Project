'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Newspaper, Calendar, Bell, ArrowRight, X, ChevronRight } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  status: string;
}

export default function NewsPage() {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeModalItem, setActiveModalItem] = useState<NewsItem | null>(null);

  useEffect(() => {
    fetch('/api/news')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.news) {
          setNewsList(data.news);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />

      <main className="flex-grow py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-orangeBrand-100 text-orangeBrand-700 inline-block mb-3">
              Official GTU Bulletins
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              News & Exam Announcements
            </h1>
            <p className="text-slate-600 text-sm sm:text-base font-medium mt-2">
              Stay updated with Gujarat Technological University exam timetables, notices & portal announcements.
            </p>
          </div>

          {/* News List */}
          {loading ? (
            <div className="py-20 text-center text-slate-500 text-sm font-semibold animate-pulse">
              Loading official announcements...
            </div>
          ) : newsList.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500">
              <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No news announcements published yet</h3>
              <p className="text-xs text-slate-500 mt-1">Check back later for recent GTU exam notifications.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {newsList.map((item) => (
                <div
                  key={item.id}
                  className="card-pink p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-50 text-brand-600 flex items-center gap-1">
                        <Bell className="w-3 h-3" /> GTU Notice
                      </span>
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(item.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-brand-600 transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shrink-0 self-start md:self-center"
                  >
                    Read Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>

      {/* Modal for full detail view */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-brand-100 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-brand-50 text-brand-600 inline-block mb-3">
              Official GTU Notice
            </span>

            <h2 className="text-2xl font-black text-slate-900 mb-2">
              {activeModalItem.title}
            </h2>

            <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-6">
              <Calendar className="w-4 h-4" />
              Published on {new Date(activeModalItem.date).toLocaleString()}
            </div>

            <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed whitespace-pre-line bg-slate-50 p-5 rounded-2xl border border-slate-200">
              {activeModalItem.description}
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-brand-600 transition-colors"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
