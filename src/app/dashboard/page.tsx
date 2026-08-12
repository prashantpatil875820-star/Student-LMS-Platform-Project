'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Flame,
  BookOpen,
  Trophy,
  Clock,
  Download,
  Brain,
  Sparkles,
  ArrowRight,
  Target,
  Award,
  Zap,
  TrendingUp,
  HelpCircle,
  Timer
} from 'lucide-react';

export default function StudentDashboardPage() {
  const [studentSession, setStudentSession] = useState<any | null>(null);

  useEffect(() => {
    fetch('/api/student/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.student) {
          setStudentSession(data.student);
        } else {
          setStudentSession({
            name: 'Prashant Patil',
            email: 'prashant@padlebetaa.com',
            branch: 'Computer Engineering',
            semester: 4,
            enrollmentNo: '210120107042',
          });
        }
      })
      .catch(() => {
        setStudentSession({
          name: 'Prashant Patil',
          email: 'prashant@padlebetaa.com',
          branch: 'Computer Engineering',
          semester: 4,
          enrollmentNo: '210120107042',
        });
      });
  }, []);

  const studyCourses = [
    {
      id: 'dbms',
      title: 'Database Management Systems (DBMS)',
      code: '3140709',
      progress: 75,
      totalUnits: 5,
      completedUnits: 4,
      color: 'from-blue-600 to-indigo-700',
      tag: 'GTU IMP',
      materialUrl: 'https://drive.google.com/file/d/1demoDBMSNotesGTUFree/view?usp=sharing'
    },
    {
      id: 'cn',
      title: 'Computer Networks (CN)',
      code: '3150710',
      progress: 60,
      totalUnits: 6,
      completedUnits: 3,
      color: 'from-purple-600 to-pink-600',
      tag: 'PYQ Ready',
      materialUrl: 'https://drive.google.com/file/d/1demoCNNotesGTUFree/view?usp=sharing'
    },
    {
      id: 'os',
      title: 'Operating System (OS)',
      code: '3140702',
      progress: 90,
      totalUnits: 5,
      completedUnits: 4,
      color: 'from-amber-500 to-red-600',
      tag: 'MIMP Solved',
      materialUrl: 'https://drive.google.com/file/d/1secretPaidOSNotesMasterGTU/view?usp=sharing'
    },
    {
      id: 'daa',
      title: 'Design & Analysis of Algorithms (DAA)',
      code: '3150703',
      progress: 40,
      totalUnits: 6,
      completedUnits: 2,
      color: 'from-emerald-500 to-teal-700',
      tag: 'Handwritten',
      materialUrl: 'https://drive.google.com/file/d/1demoDBMSNotesGTUFree/view?usp=sharing'
    }
  ];

  const upcomingDeadlines = [
    { title: 'GTU Mid-Sem DBMS Exam', date: 'In 4 Days', type: 'Exam', urgent: true },
    { title: 'OS CPU Scheduling Practical Submission', date: 'In 6 Days', type: 'Assignment', urgent: false },
    { title: 'CN Subnetting Live Quiz', date: 'This Friday', type: 'Quiz', urgent: false }
  ];

  const badges = [
    { title: 'Night Owl', desc: 'Studied past 12 AM for 3 days', icon: '🌙', color: 'bg-indigo-900/60 border-indigo-500/40 text-indigo-300' },
    { title: 'Procrastination Destroyer', desc: 'Completed 5 PYQ Question Banks', icon: '🔥', color: 'bg-amber-900/60 border-amber-500/40 text-amber-300' },
    { title: 'Quiz Master', desc: 'Scored 100% on 3 practice tests', icon: '⚡', color: 'bg-emerald-900/60 border-emerald-500/40 text-emerald-300' },
    { title: 'Sharma Ji Ka Competitor', desc: 'Active 7-Day Study Streak', icon: '🏆', color: 'bg-purple-900/60 border-purple-500/40 text-purple-300' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Profile Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-brand-500 via-indigo-500 to-amber-400 p-1 shadow-lg shadow-brand-500/30">
                  <div className="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center text-white text-2xl sm:text-3xl font-black">
                    {studentSession?.name ? studentSession.name.charAt(0).toUpperCase() : 'S'}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-slate-900 shadow">
                  ONLINE
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Welcome back, {studentSession?.name || 'Padhao Student'}!
                  </h1>
                  <span className="bg-brand-500/20 text-brand-300 text-xs px-3 py-1 rounded-full font-bold border border-brand-500/40">
                    Sem {studentSession?.semester || 4} • {studentSession?.branch || 'Computer Engg'}
                  </span>
                </div>
                <p className="text-slate-400 text-sm mt-1">
                  “Padh Le Betaa! GTU Exams are approaching — Keep your momentum going!” 🚀
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                  <span>Enrollment: <strong className="text-slate-200 font-mono">{studentSession?.enrollmentNo || '210120107042'}</strong></span>
                </div>
              </div>
            </div>

            {/* Streak & XP Counter */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
              <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Flame className="w-7 h-7 text-amber-400 animate-bounce" />
                <div>
                  <div className="text-amber-300 font-black text-lg sm:text-xl leading-none">7 Days</div>
                  <div className="text-[10px] font-bold text-amber-400/80 uppercase tracking-wider">Study Streak</div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30">
                <Zap className="w-7 h-7 text-purple-400" />
                <div>
                  <div className="text-purple-300 font-black text-lg sm:text-xl leading-none">2,450 XP</div>
                  <div className="text-[10px] font-bold text-purple-400/80 uppercase tracking-wider">Level 5 Scholar</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden group hover:border-brand-500/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Study Time</span>
              <Clock className="w-5 h-5 text-brand-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-2">28.4 <span className="text-sm font-semibold text-slate-400">hrs</span></div>
            <div className="text-[11px] text-emerald-400 font-bold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +15% from last week
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden group hover:border-indigo-500/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quizzes Solved</span>
              <HelpCircle className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-2">14 <span className="text-sm font-semibold text-slate-400">Tests</span></div>
            <div className="text-[11px] text-indigo-300 font-bold mt-1">
              92% Average Score
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden group hover:border-emerald-500/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Downloaded Notes</span>
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-2">9 <span className="text-sm font-semibold text-slate-400">Files</span></div>
            <div className="text-[11px] text-emerald-300 font-bold mt-1">
              All Units Covered
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 relative overflow-hidden group hover:border-amber-500/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">GTU Rank Est.</span>
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-2">Top 5%</div>
            <div className="text-[11px] text-amber-300 font-bold mt-1">
              Batch Performance
            </div>
          </div>
        </div>

        {/* Action Hub Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/study-material"
            className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-500/40 hover:border-emerald-400 transition-all group flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-white text-base">Study Materials & Notes</h3>
                <p className="text-slate-400 text-xs">Access GTU handwritten notes, PYQ solutions & MIMPs</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/ai-assistant"
            className="p-5 rounded-2xl bg-gradient-to-r from-brand-950/60 to-slate-900 border border-brand-500/40 hover:border-brand-400 transition-all group flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-white text-base">Padh Le Betaa AI Bot</h3>
                <p className="text-slate-400 text-xs">Solve doubts, generate flashcards & notes</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-brand-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Main Grid: My Courses & Deadlines */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: Enrolled Courses & Study Material */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-brand-400" />
                  My GTU Study Subjects & Notes
                </h2>
                <p className="text-slate-400 text-xs">Access handwritten notes, PYQ solutions & MIMP questions</p>
              </div>

              <Link
                href="/study-material"
                className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {studyCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-brand-500/40 transition-all flex flex-col justify-between space-y-4 relative group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                        {course.code}
                      </span>
                      <h3 className="font-black text-white text-base mt-2 group-hover:text-brand-300 transition-colors">
                        {course.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
                      {course.tag}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>Syllabus Covered</span>
                      <span className="text-white">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-500`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                    <span>Units: <strong className="text-slate-200">{course.completedUnits}/{course.totalUnits}</strong></span>
                    <a
                      href={course.materialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-black text-white bg-slate-800 hover:bg-brand-600 px-3 py-1.5 rounded-xl transition-all"
                    >
                      <Download className="w-3.5 h-3.5" /> PDF Notes
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Badges & Achievements */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  Unlocked Study Achievements
                </h3>
                <span className="text-xs font-bold text-amber-400">4 / 8 Badges Unlocked</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {badges.map((badge, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border ${badge.color} text-center space-y-1 hover:scale-105 transition-transform`}
                  >
                    <div className="text-3xl mb-1">{badge.icon}</div>
                    <div className="font-black text-xs text-white leading-tight">{badge.title}</div>
                    <div className="text-[10px] text-slate-400 leading-tight">{badge.desc}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Col: Deadlines & Quick Doubt Solver */}
          <div className="space-y-6">
            
            {/* Upcoming GTU Deadlines */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-white text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-red-400" />
                  Upcoming GTU Exams & Deadlines
                </h3>
              </div>

              <div className="space-y-3">
                {upcomingDeadlines.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                      item.urgent
                        ? 'bg-red-950/30 border-red-500/40 text-red-200'
                        : 'bg-slate-800/50 border-slate-700/60 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-black text-xs text-white">{item.title}</div>
                      <span className="text-[10px] text-slate-400 font-semibold">{item.type}</span>
                    </div>
                    <span
                      className={`text-[11px] font-black px-2.5 py-1 rounded-lg ${
                        item.urgent ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick AI Doubt Widget */}
            <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-brand-950 border border-indigo-500/40 rounded-3xl p-6 space-y-4 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-white text-base">Stuck on a GTU Question?</h3>
                  <p className="text-slate-400 text-xs">Ask Padh Le Betaa AI Assistant!</p>
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="e.g. What is B-Tree vs B+ Tree in DBMS?"
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  readOnly
                />
                <Link
                  href="/ai-assistant"
                  className="w-full py-2.5 bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-black text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <Sparkles className="w-4 h-4" /> Ask Instant AI Doubt
                </Link>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
