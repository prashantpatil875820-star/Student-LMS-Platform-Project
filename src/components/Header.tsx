'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, GraduationCap, Newspaper, Info, Menu, X, User, LogOut, LayoutDashboard, HelpCircle, Timer, Sparkles } from 'lucide-react';
import StudentAuthModal from './StudentAuthModal';

interface Settings {
  logoUrl?: string;
  websiteName?: string;
  youtubeUrl?: string;
  telegramUrl?: string;
  instagramUrl?: string;
}

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    websiteName: 'Pad Le Betaa – GTU',
  });

  const [studentSession, setStudentSession] = useState<any | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {});

    fetch('/api/student/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.student) {
          setStudentSession(data.student);
        }
      })
      .catch(() => {});

    if (typeof window !== 'undefined') {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: pathname }),
      }).catch(() => {});
    }
  }, [pathname]);

  const handleStudentLogout = async () => {
    await fetch('/api/student/logout', { method: 'POST' });
    setStudentSession(null);
  };

  const navLinks = [
    { name: 'Home', href: '/', icon: GraduationCap },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Notes & IMPs', href: '/study-material', icon: BookOpen },
    { name: 'AI Doubt AI', href: '/ai-assistant', icon: Sparkles },
    { name: 'News', href: '/news', icon: Newspaper },
  ];

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-brand-100/60 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & GTU Brand */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 via-indigo-500 to-amber-400 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-300 group-hover:scale-105" />
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-950 border border-brand-500/50 flex items-center justify-center text-2xl sm:text-3xl shadow-2xl group-hover:scale-105 transition-transform">
                🎓
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-pink-400 to-amber-300 drop-shadow-[0_2px_10px_rgba(255,45,85,0.4)]">
                  PAD LE <span className="text-white">BETAA</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-brand-500 to-amber-500 text-white shadow-sm hidden lg:inline-block animate-pulse">
                  LMS 2.0
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 block -mt-1 tracking-wider uppercase">
                Engineering Notes & Exam Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/70">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs transition-all ${
                    active
                      ? 'gradient-brand text-white shadow-pink-glow scale-105'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Student Account Button */}
          <div className="hidden md:flex items-center gap-3">
            {studentSession ? (
              <div className="flex items-center gap-2.5 bg-white border border-brand-200 p-1.5 pl-3 rounded-2xl shadow-sm hover:border-brand-500 transition-all">
                <div className="w-8 h-8 rounded-xl gradient-brand text-white font-black text-xs flex items-center justify-center shadow-sm">
                  {studentSession.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-xs pr-1">
                  <span className="font-black text-slate-900 block leading-tight truncate max-w-[120px]">{studentSession.name}</span>
                  <span className="text-[10px] text-brand-600 font-bold block">{studentSession.branch || 'Student'}</span>
                </div>
                <button
                  onClick={handleStudentLogout}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Sign Out Account"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setAuthModalMode('login'); setShowAuthModal(true); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-brand text-white font-black text-xs transition-all shadow-pink-glow hover:opacity-95"
              >
                <User className="w-4 h-4" /> Student Login
              </button>
            )}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-1.5">
            {studentSession ? (
              <div className="flex items-center gap-1 bg-white border border-brand-200 p-1 rounded-xl shadow-sm">
                <div className="w-7 h-7 rounded-lg gradient-brand text-white font-black text-xs flex items-center justify-center">
                  {studentSession.name.charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={handleStudentLogout}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setAuthModalMode('login'); setShowAuthModal(true); }}
                className="px-3 py-1.5 rounded-xl gradient-brand text-white font-black text-[11px] shadow-sm flex items-center gap-1 active:scale-95 transition-transform"
              >
                <User className="w-3.5 h-3.5" /> Login
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors active:scale-95"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-4 py-4 space-y-2 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-black text-sm transition-all active:scale-[0.98] ${
                  active
                    ? 'gradient-brand text-white shadow-pink-glow'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {link.name}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-around">
            {studentSession ? (
              <button
                onClick={handleStudentLogout}
                className="w-full flex items-center justify-center gap-2 text-xs font-black text-red-600 bg-red-50 py-3 rounded-xl"
              >
                <LogOut className="w-4 h-4" /> Sign Out ({studentSession.name})
              </button>
            ) : (
              <button
                onClick={() => { setAuthModalMode('login'); setShowAuthModal(true); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 text-xs font-black text-white gradient-brand py-3 rounded-xl shadow-pink-glow"
              >
                <User className="w-4 h-4" /> Student Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}

      {/* Student Auth Modal */}
      {showAuthModal && (
        <StudentAuthModal
          initialMode={authModalMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={(student) => setStudentSession(student)}
        />
      )}
    </header>
  );
}
