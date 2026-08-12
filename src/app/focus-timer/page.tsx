'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Flame,
  Zap,
  Sparkles,
  Award,
  Music,
  Headphones,
  CheckCircle,
  Coffee
} from 'lucide-react';

export default function FocusTimerPage() {
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(3);
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const desiQuotes = [
    "🔥 Padh Le Betaa! Mobile side per rakho, exam 2 haftay mein hai!",
    "⚡ Sharma ji ka beta is currently studying Unit 4. What are you doing?",
    "🎯 GTU target: 70/70! Minimum 23 marks for passing... let's aim for 70!",
    "☕ One cup of chai + 25 minutes of deep focus = Backlog cleared!",
    "🚀 Stop scrolling Reels! Future Software Engineer needs to learn Algorithms now!"
  ];

  const timerDurations = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (mode === 'work') {
        setCompletedSessions((prev) => prev + 1);
        alert('🎉 Focus Session Completed! Take a 5 minute break, Betaa!');
        setMode('shortBreak');
        setTimeLeft(timerDurations.shortBreak);
      } else {
        alert('☕ Break is over! Back to deep work session!');
        setMode('work');
        setTimeLeft(timerDurations.work);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const switchMode = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(timerDurations[newMode]);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(timerDurations[mode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % desiQuotes.length);
  };

  const sounds = [
    { id: 'lofi', title: 'Lo-Fi Chill Beats', icon: '🎧', desc: 'Relaxed focus beats' },
    { id: 'rain', title: 'Rain & Thunder', icon: '🌧️', desc: 'Calming rain sound' },
    { id: 'library', title: 'Quiet Library', icon: '📚', desc: 'Deep concentration' },
    { id: 'coffee', title: 'Chai & Cafe Noise', icon: '☕', desc: 'Background chatter' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Title & Motivation Headline */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs px-4 py-1.5 rounded-full font-bold">
            <Flame className="w-4 h-4 animate-bounce" /> Padh Le Betaa Focus Zone
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Pomodoro Study Timer & Soundboard
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Destroy procrastination with 25-minute deep work cycles, ambient focus music, and desi study motivation.
          </p>
        </div>

        {/* Desi Motivation Banner */}
        <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950 border border-brand-500/40 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-black uppercase tracking-wider text-brand-400 bg-brand-500/20 px-2.5 py-1 rounded-md">
                Desi Study Motivation Quote #{(quoteIndex % 5) + 1}
              </span>
              <p className="text-lg sm:text-xl font-black text-white mt-1 italic">
                "{desiQuotes[quoteIndex]}"
              </p>
            </div>
            <button
              onClick={nextQuote}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-lg shrink-0 transition-all active:scale-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Next Motivation
            </button>
          </div>
        </div>

        {/* Timer Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-8 shadow-2xl relative">
          
          {/* Mode Switchers */}
          <div className="inline-flex p-1.5 bg-slate-950 rounded-2xl border border-slate-800 gap-2">
            <button
              onClick={() => switchMode('work')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                mode === 'work'
                  ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔥 Focus (25m)
            </button>
            <button
              onClick={() => switchMode('shortBreak')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                mode === 'shortBreak'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ☕ Short Break (5m)
            </button>
            <button
              onClick={() => switchMode('longBreak')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                mode === 'longBreak'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🌴 Long Break (15m)
            </button>
          </div>

          {/* Clock Display */}
          <div className="relative py-6">
            <div className="text-7xl sm:text-9xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_35px_rgba(255,45,85,0.3)]">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xs uppercase tracking-widest text-brand-400 font-bold mt-2">
              {mode === 'work' ? 'Stay Focused • No Distractions!' : 'Rest & Recharge your brain'}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={toggleTimer}
              className={`px-10 py-4 rounded-2xl text-base sm:text-lg font-black flex items-center gap-3 shadow-2xl transition-all active:scale-95 ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : 'bg-gradient-to-r from-brand-500 to-orange-500 hover:opacity-95 text-white shadow-brand-500/40'
              }`}
            >
              {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
              {isRunning ? 'Pause Timer' : 'Start Focus Session'}
            </button>

            <button
              onClick={resetTimer}
              className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>

          {/* Stats Bar */}
          <div className="pt-6 border-t border-slate-800 flex items-center justify-around text-xs text-slate-400 font-bold">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Completed Today: <strong className="text-white">{completedSessions} Sessions</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>Total Focus: <strong className="text-white">{completedSessions * 25} mins</strong></span>
            </div>
          </div>

        </div>

        {/* Ambient Soundboard */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Headphones className="w-5 h-5 text-indigo-400" />
              Ambient Background Sounds & Lo-Fi
            </h2>
            {activeSound && (
              <button
                onClick={() => setActiveSound(null)}
                className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                <VolumeX className="w-4 h-4" /> Stop Audio
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sounds.map((snd) => {
              const active = activeSound === snd.id;
              return (
                <button
                  key={snd.id}
                  onClick={() => setActiveSound(active ? null : snd.id)}
                  className={`p-5 rounded-2xl border text-left space-y-2 transition-all group ${
                    active
                      ? 'bg-indigo-950/80 border-indigo-500 text-indigo-200 shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{snd.icon}</span>
                    {active ? (
                      <Volume2 className="w-5 h-5 text-indigo-400 animate-pulse" />
                    ) : (
                      <Music className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-black text-white text-sm">{snd.title}</h3>
                    <p className="text-slate-400 text-xs">{snd.desc}</p>
                  </div>
                  {active && (
                    <span className="text-[10px] font-bold text-indigo-400 block pt-1">
                      ▶ Playing Ambience Loop
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
