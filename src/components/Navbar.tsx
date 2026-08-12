'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  BookOpen,
  Search,
  Newspaper,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  Menu,
  X,
  Lock,
  CheckCircle,
} from 'lucide-react';
import { Settings } from '@/lib/types';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
    } catch (err) {}
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F19]/90 backdrop-blur-md border-b border-gray-800/80">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white text-xs py-1.5 px-4 font-medium flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap max-w-5xl mx-auto text-center justify-center w-full">
          <span className="bg-white/20 text-white text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" /> GTU UPDATES
          </span>
          <span className="truncate">
            {settings?.tagline || '⚡ GTU B.E. Sem 1-8 Notes, PYQ & Solutions Available!'}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow-indigo group-hover:scale-105 transition-transform overflow-hidden">
            {settings?.logoUrl && settings.logoUrl !== '/logo.png' ? (
              <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <GraduationCap className="w-6 h-6" />
            )}
          </div>
          <div>
            <div className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
              PAD LE <span className="text-brand-400">BETAA</span>
            </div>
            <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase -mt-1 hidden sm:block">
              {settings?.websiteName || 'Study Smart. Score Better.'}
            </p>
          </div>
        </Link>

        {/* Quick Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search Notes, DBMS, OS, Computer Networks, PYQ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900/80 border border-gray-700/80 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:border-brand-500 shadow-glow-indigo"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
        </form>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link href="/semesters" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <BookOpen className="w-4 h-4" /> Semesters
          </Link>

          <Link href="/news" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <Newspaper className="w-4 h-4" /> GTU News
          </Link>

          <Link href="/check-payment" className="hover:text-amber-400 transition-colors flex items-center gap-1 text-amber-300">
            <CheckCircle className="w-4 h-4" /> Check My Note Status
          </Link>
        </nav>

        {/* Admin Link & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin/login"
            className="bg-purple-950/80 border border-purple-600/50 text-purple-300 hover:text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-glow-indigo"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-purple-400" /> Admin
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#131C2E] border-b border-gray-800 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </form>

          <nav className="flex flex-col gap-2 pt-2 text-sm font-medium text-gray-300">
            <Link
              href="/semesters"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800"
            >
              <BookOpen className="w-4 h-4 text-brand-400" /> Semesters 1 to 8
            </Link>
            <Link
              href="/news"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800"
            >
              <Newspaper className="w-4 h-4 text-sky-400" /> GTU News
            </Link>
            <Link
              href="/check-payment"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 text-amber-300"
            >
              <CheckCircle className="w-4 h-4 text-amber-400" /> Check Paid Note Access Status
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
