'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  HelpCircle,
  Clock,
  CheckCircle,
  XCircle,
  Award,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Flame,
  BookOpen,
  Trophy
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function QuizPage() {
  const [selectedSubject, setSelectedSubject] = useState<'dbms' | 'cn' | 'os'>('dbms');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer
  const [isTimerActive, setIsTimerActive] = useState(false);

  const quizData: { [key in 'dbms' | 'cn' | 'os']: Question[] } = {
    dbms: [
      {
        id: 1,
        question: 'Which SQL command is used to remove a table along with its structure and data from a database?',
        options: ['DELETE TABLE', 'REMOVE TABLE', 'DROP TABLE', 'TRUNCATE TABLE'],
        correctAnswer: 2,
        explanation: 'DROP TABLE permanently removes both the table definition and all its rows from the database schema.'
      },
      {
        id: 2,
        question: 'Which Normal Form guarantees the removal of Partial Dependencies?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        correctAnswer: 1,
        explanation: '2NF requires the relation to be in 1NF and no non-prime attribute is dependent on a proper subset of any candidate key.'
      },
      {
        id: 3,
        question: 'In ACID properties, which property ensures that once a transaction completes, its changes persist even during system crashes?',
        options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
        correctAnswer: 3,
        explanation: 'Durability ensures committed transaction changes are permanently recorded in non-volatile storage.'
      },
      {
        id: 4,
        question: 'What is the primary advantage of B+ Trees over B-Trees for relational database indexes?',
        options: ['Smaller tree height', 'Linked leaf nodes enable fast sequential range queries', 'Uses less RAM', 'Does not require key balancing'],
        correctAnswer: 1,
        explanation: 'B+ Trees link all leaf nodes in a doubly-linked list, allowing fast range scans without traversing tree nodes.'
      }
    ],
    cn: [
      {
        id: 1,
        question: 'Which layer of the OSI model is responsible for packet routing across different network subnets?',
        options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
        correctAnswer: 1,
        explanation: 'The Network Layer (Layer 3) handles IP logical addressing and packet routing.'
      },
      {
        id: 2,
        question: 'What is the default port number for secure HTTPS communication?',
        options: ['80', '21', '443', '8080'],
        correctAnswer: 2,
        explanation: 'Port 443 is the standard port for TLS/SSL encrypted HTTPS web traffic.'
      },
      {
        id: 3,
        question: 'Which protocol is connection-oriented and provides reliable byte-stream data transfer?',
        options: ['UDP', 'ICMP', 'TCP', 'ARP'],
        correctAnswer: 2,
        explanation: 'TCP uses a 3-way handshake to establish reliable, flow-controlled connection.'
      }
    ],
    os: [
      {
        id: 1,
        question: 'Which CPU scheduling algorithm may suffer from the Convoy Effect?',
        options: ['First-Come, First-Served (FCFS)', 'Shortest Job First (SJF)', 'Round Robin (RR)', 'Priority Scheduling'],
        correctAnswer: 0,
        explanation: 'In FCFS, long CPU-bound processes cause short I/O bound processes to wait indefinitely (Convoy Effect).'
      },
      {
        id: 2,
        question: 'Which condition is NOT one of the 4 necessary conditions for Deadlock?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
        correctAnswer: 2,
        explanation: 'No Preemption is the condition. If preemption is allowed, deadlock cannot occur.'
      },
      {
        id: 3,
        question: 'What is Belady’s Anomaly in Memory Management?',
        options: ['More page frames lead to more page faults in FIFO', 'RAM utilization exceeds 100%', 'CPU utilization drops to zero', 'Disk thrashing'],
        correctAnswer: 0,
        explanation: 'Belady’s Anomaly occurs in FIFO page replacement where increasing page frames leads to higher page fault rates.'
      }
    ]
  };

  const currentQuestions = quizData[selectedSubject];

  useEffect(() => {
    let timer: any = null;
    if (isTimerActive && timeLeft > 0 && !isSubmitted) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && !isSubmitted) {
      setIsSubmitted(true);
      setIsTimerActive(false);
    }
    return () => clearInterval(timer);
  }, [isTimerActive, timeLeft, isSubmitted]);

  const startQuiz = (subj: 'dbms' | 'cn' | 'os') => {
    setSelectedSubject(subj);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimeLeft(300);
    setIsTimerActive(true);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
  };

  const calculateScore = () => {
    let score = 0;
    currentQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) score += 1;
    });
    return score;
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setIsSubmitted(false);
    setTimeLeft(300);
    setIsTimerActive(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs px-4 py-1.5 rounded-full font-bold">
            <HelpCircle className="w-4 h-4" /> GTU Solved PYQ Practice Arena
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Interactive Practice Quiz Zone
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Test your GTU subject knowledge with timed quizzes, instant answers, and detailed step-by-step explanations.
          </p>
        </div>

        {/* Subject Selector */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => startQuiz('dbms')}
            className={`px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all ${
              selectedSubject === 'dbms'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" /> DBMS (3140709)
          </button>

          <button
            onClick={() => startQuiz('cn')}
            className={`px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all ${
              selectedSubject === 'cn'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Computer Networks (3150710)
          </button>

          <button
            onClick={() => startQuiz('os')}
            className={`px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all ${
              selectedSubject === 'os'
                ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Operating System (3140702)
          </button>
        </div>

        {/* Main Quiz Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 shadow-2xl relative">
          
          {/* Quiz Top Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-wider bg-brand-500/20 text-brand-300 px-3 py-1 rounded-lg border border-brand-500/30">
                Question {currentQuestionIndex + 1} of {currentQuestions.length}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl">
              <Clock className="w-4 h-4" />
              <span>Time Remaining: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-white leading-relaxed">
              {currentQuestions[currentQuestionIndex].question}
            </h2>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestions[currentQuestionIndex].options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
                const isCorrect = currentQuestions[currentQuestionIndex].correctAnswer === oIdx;

                let btnStyle = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-brand-500/50';

                if (isSelected) {
                  btnStyle = 'bg-brand-950/80 border-brand-500 text-white shadow-lg';
                }

                if (isSubmitted) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950/90 border-emerald-500 text-emerald-200';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-red-950/90 border-red-500 text-red-200';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    disabled={isSubmitted}
                    className={`w-full p-4 rounded-2xl border text-left font-bold text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-800 flex items-center justify-center text-xs font-black text-slate-300">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span>{opt}</span>
                    </div>

                    {isSubmitted && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                    {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Banner when Submitted */}
          {isSubmitted && (
            <div className="bg-gradient-to-r from-slate-950 via-indigo-950/50 to-slate-950 border border-indigo-500/40 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-black text-amber-400 flex items-center gap-1">
                <Sparkles className="w-4 h-4" /> GTU PYQ Explanation & Solution:
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {currentQuestions[currentQuestionIndex].explanation}
              </p>
            </div>
          )}

          {/* Bottom Nav Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 font-bold text-xs"
            >
              Previous
            </button>

            {!isSubmitted ? (
              currentQuestionIndex === currentQuestions.length - 1 ? (
                <button
                  onClick={() => setIsSubmitted(true)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow-lg shadow-emerald-500/20"
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestionIndex((prev) => Math.min(currentQuestions.length - 1, prev + 1))}
                  className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs shadow-lg"
                >
                  Next Question
                </button>
              )
            ) : (
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
            )}
          </div>

          {/* Final Scorecard */}
          {isSubmitted && (
            <div className="p-6 bg-slate-950 border border-brand-500/40 rounded-2xl text-center space-y-3">
              <Trophy className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">Quiz Completed!</h3>
              <p className="text-lg font-bold text-brand-300">
                Your Score: <strong className="text-white text-2xl">{calculateScore()} / {currentQuestions.length}</strong> ({Math.round((calculateScore() / currentQuestions.length) * 100)}%)
              </p>
              <p className="text-xs text-slate-400">
                {calculateScore() === currentQuestions.length
                  ? '🎉 Outstanding! You unlocked the "Quiz Master" GTU badge!'
                  : '👍 Good effort! Review the GTU explanations above to aim for 100%!'}
              </p>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
