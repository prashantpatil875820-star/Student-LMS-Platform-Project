'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Heart, Mail, Phone, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';
import { Settings } from '@/lib/types';

export default function Footer() {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#070A12] border-t border-gray-800/80 text-gray-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800/80">
          
          {/* Brand & Description */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow-indigo">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  PAD LE <span className="text-brand-400">BETAA</span>
                </span>
                <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase -mt-1">
                  {settings?.websiteName || 'Study Smart. Score Better.'}
                </p>
              </div>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              {settings?.tagline ||
                'Pad Le Betaa is India’s premier GTU student learning platform providing verified handwritten notes, PYQ paper solutions, practical codes, and GTU news.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs px-3 py-1.5 rounded-full font-medium">
                <ShieldCheck className="w-4 h-4" /> 100% Verified GTU IMPs
              </div>
              <div className="flex items-center gap-1.5 bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs px-3 py-1.5 rounded-full font-medium">
                <Sparkles className="w-4 h-4" /> Direct Drive Downloads
              </div>
            </div>
          </div>

          {/* Quick Semesters */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-400" /> GTU Semesters
            </h3>
            <ul className="space-y-2 text-xs">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <li key={sem}>
                  <Link
                    href={`/search?semester=${sem}`}
                    className="hover:text-brand-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span> Semester {sem} Notes
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Student Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Student Quick Links</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/search?type=FREE" className="hover:text-brand-400 transition-colors">
                  Free Study Notes
                </Link>
              </li>
              <li>
                <Link href="/search?type=PAID" className="hover:text-amber-400 transition-colors text-amber-300 font-semibold">
                  Premium IMP Packages
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-brand-400 transition-colors">
                  GTU News & Notices
                </Link>
              </li>
              <li>
                <Link href="/check-payment" className="hover:text-emerald-400 transition-colors text-emerald-300">
                  Check Paid Note Status
                </Link>
              </li>
              {settings?.telegramUrl && (
                <li>
                  <a href={settings.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                    Official Telegram Channel
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Admin & Support */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact & Admin</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/admin/login" className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
                  🔐 Admin Control Panel
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-gray-500">Official Contact Info:</li>
              <li className="text-xs text-gray-300 leading-relaxed font-mono">
                {settings?.contactInfo || 'Email: support@padlebetaa.com'}
              </li>
              <li className="pt-2 text-[11px] text-gray-500">UPI Payment ID:</li>
              <li className="text-xs text-amber-300 font-mono font-bold">
                {settings?.upiId || 'padlebetaa@upi'}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {settings?.websiteName || 'Pad Le Betaa – GTU'}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for GTU Engineering Students
          </p>
        </div>
      </div>
    </footer>
  );
}
