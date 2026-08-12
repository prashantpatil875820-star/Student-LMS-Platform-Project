'use client';

import React from 'react';
import { TrendingUp, Users, Eye, IndianRupee, Sparkles } from 'lucide-react';

interface ChartDataItem {
  dateLabel: string;
  visitors: number;
  signups: number;
  revenue: number;
}

interface AdminChartsProps {
  data: ChartDataItem[];
}

export default function AdminCharts({ data }: AdminChartsProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-sm">
        No visitor traffic analytics recorded yet.
      </div>
    );
  }

  const maxVisitors = Math.max(...data.map((d) => d.visitors), 1);
  const maxSignups = Math.max(...data.map((d) => d.signups), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* 1. VISITOR TRAFFIC & PAGEVIEWS BAR GRAPH (ADMIN ONLY) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-brand-50 text-brand-600 border border-brand-200 inline-block mb-1">
              Admin Analytics Only
            </span>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-brand-500" /> Visitor Traffic & Pageviews
            </h3>
            <p className="text-xs text-slate-400 font-medium">Daily visits recorded over last 7 days</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black text-brand-600">
              {data.reduce((acc, curr) => acc + curr.visitors, 0)}
            </span>
            <span className="text-xs text-slate-400 block font-bold">Total Pageviews</span>
          </div>
        </div>

        {/* SVG / HTML Bar Graph */}
        <div className="h-52 flex items-end justify-between gap-3 pt-8 pb-2 px-3 bg-slate-50/70 rounded-2xl border border-slate-100">
          {data.map((item, index) => {
            const heightPercent = Math.max((item.visitors / maxVisitors) * 100, 10);
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2 group relative">
                
                {/* Tooltip on Hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 absolute -top-10 bg-slate-900 text-white text-[11px] font-bold py-1 px-2.5 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-30">
                  ⚡ {item.visitors} visits ({item.dateLabel})
                </div>

                {/* Bar */}
                <div className="w-full max-w-[38px] bg-slate-200/60 rounded-t-xl overflow-hidden h-full flex items-end">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full gradient-brand rounded-t-xl group-hover:brightness-125 transition-all duration-500 shadow-pink-glow"
                  />
                </div>

                {/* Date Label */}
                <span className="text-[10px] font-black text-slate-500 truncate w-full text-center">
                  {item.dateLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. STUDENT SIGNUPS GROWTH CHART (ADMIN ONLY) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-block mb-1">
              User Growth Trend
            </span>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600" /> New Student Signups
            </h3>
            <p className="text-xs text-slate-400 font-medium">Daily registered GTU student accounts</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black text-emerald-600">
              {data.reduce((acc, curr) => acc + curr.signups, 0)}
            </span>
            <span className="text-xs text-slate-400 block font-bold">New Signups</span>
          </div>
        </div>

        {/* SVG / HTML Bar Graph for Signups */}
        <div className="h-52 flex items-end justify-between gap-3 pt-8 pb-2 px-3 bg-slate-50/70 rounded-2xl border border-slate-100">
          {data.map((item, index) => {
            const heightPercent = Math.max((item.signups / maxSignups) * 100, 8);
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2 group relative">
                
                {/* Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 absolute -top-10 bg-slate-900 text-white text-[11px] font-bold py-1 px-2.5 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-30">
                  🎓 {item.signups} signups | ₹{item.revenue}
                </div>

                {/* Bar */}
                <div className="w-full max-w-[38px] bg-slate-200/60 rounded-t-xl overflow-hidden h-full flex items-end">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full gradient-emerald rounded-t-xl group-hover:brightness-125 transition-all duration-500 shadow-sm"
                  />
                </div>

                <span className="text-[10px] font-black text-slate-500 truncate w-full text-center">
                  {item.dateLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
