'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Youtube, Send, Instagram, Mail, Phone, MapPin, GraduationCap, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface Settings {
  websiteName?: string;
  tagline?: string;
  youtubeUrl?: string;
  telegramUrl?: string;
  instagramUrl?: string;
  contactInfo?: string;
}

export default function AboutPage() {
  const [settings, setSettings] = useState<Settings>({
    websiteName: 'Pad Le Betaa – GTU',
    tagline: 'Your Ultimate GTU Study Companion! Free & Paid Notes, Exam Updates & GTU IMPs.',
    contactInfo: 'Email: support@padlebetaa.com | Telegram: @padlebetaagtu',
    youtubeUrl: 'https://youtube.com/@padlebetaa',
    telegramUrl: 'https://t.me/padlebetaagtu',
    instagramUrl: 'https://instagram.com/padlebetaa',
  });

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />

      <main className="flex-grow py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-brand-100 text-brand-700 inline-block mb-3">
              About Platform
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              About <span className="gradient-text">{settings.websiteName}</span>
            </h1>
            <p className="text-slate-600 text-base font-medium mt-3 leading-relaxed">
              {settings.tagline || 'Empowering Gujarat Technological University (GTU) students with accessible, high-quality study materials, handwritten notes, exam solutions, and top IMP question banks.'}
            </p>
          </div>

          {/* Mission & Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-pink p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-black text-xl">
                📚
              </div>
              <h3 className="text-lg font-black text-slate-900">Curated Notes</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Unit-wise structured notes tailored specifically to GTU engineering syllabus and paper formats.
              </p>
            </div>

            <div className="card-pink p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-orangeBrand-50 text-orangeBrand-600 flex items-center justify-center font-black text-xl">
                ⚡
              </div>
              <h3 className="text-lg font-black text-slate-900">GTU IMP Questions</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Handpicked high-weightage GTU exam questions with step-by-step master solutions for maximum SPI.
              </p>
            </div>

            <div className="card-pink p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-black text-xl">
                🔒
              </div>
              <h3 className="text-lg font-black text-slate-900">Direct Student Access</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                No complicated passwords or logins required. Access free notes instantly and submit payment UTR for paid notes.
              </p>
            </div>
          </div>

          {/* Social Links Section */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Connect With Us On Social Media
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              Join thousands of GTU engineering students on our official channels for instant IMP notes, exam updates, and video tutorials.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-2">
              {settings.telegramUrl && (
                <a
                  href={settings.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white transition-all border border-sky-100 flex flex-col items-center gap-2 group shadow-sm"
                >
                  <Send className="w-8 h-8 text-sky-600 group-hover:text-white" />
                  <span className="font-extrabold text-sm">Telegram Channel</span>
                  <span className="text-[11px] opacity-80">Instant GTU Alerts</span>
                </a>
              )}

              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white transition-all border border-red-100 flex flex-col items-center gap-2 group shadow-sm"
                >
                  <Youtube className="w-8 h-8 text-red-600 group-hover:text-white" />
                  <span className="font-extrabold text-sm">YouTube Channel</span>
                  <span className="text-[11px] opacity-80">Video Tutorials</span>
                </a>
              )}

              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl bg-pink-50 text-pink-700 hover:bg-pink-600 hover:text-white transition-all border border-pink-100 flex flex-col items-center gap-2 group shadow-sm"
                >
                  <Instagram className="w-8 h-8 text-pink-600 group-hover:text-white" />
                  <span className="font-extrabold text-sm">Instagram</span>
                  <span className="text-[11px] opacity-80">Community & Updates</span>
                </a>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 space-y-6">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Mail className="w-6 h-6 text-brand-400" /> Contact Support
            </h2>
            <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed">
              <p>
                Have a query regarding study materials, notes, or payment verification? Reach out to our support team:
              </p>
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 font-mono text-xs sm:text-sm text-brand-300">
                {settings.contactInfo || 'Email: support@padlebetaa.com | Telegram: @padlebetaagtu'}
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
