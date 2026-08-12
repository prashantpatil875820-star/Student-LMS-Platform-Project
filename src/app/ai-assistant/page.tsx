'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Sparkles,
  Send,
  Brain,
  BookOpen,
  Zap,
  HelpCircle,
  Copy,
  Check,
  RefreshCw,
  FileText,
  Lightbulb
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  flashcards?: { question: string; answer: string }[];
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Namaste Betaa! 🎓 I am **Padh Le Betaa AI**, your personal GTU engineering study buddy. Ask me any doubt, request note summaries, GTU PYQ weightage, or instant flashcards!",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const presetQuestions = [
    "Explain B-Tree vs B+ Tree in DBMS (GTU 7-Mark Question)",
    "Summary of OSI 7 Layers with easy shortcuts",
    "Explain Deadlock Prevention vs Detection in OS",
    "Generate 3 Flashcards for Time Complexity of Sorting Algos"
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    // AI Response Logic (Mocked intelligent GTU study response)
    setTimeout(() => {
      let aiText = '';
      let flashcards: { question: string; answer: string }[] | undefined = undefined;

      const lower = query.toLowerCase();
      if (lower.includes('b-tree') || lower.includes('dbms')) {
        aiText = `### 📚 **DBMS Answer: B-Tree vs B+ Tree**\n\n**1. Data Storage:**\n- **B-Tree**: Data pointers exist in both internal nodes and leaf nodes.\n- **B+ Tree**: Data pointers exist **only in leaf nodes**, making internal nodes smaller and faster to load in RAM.\n\n**2. Linked Leaf Nodes:**\n- **B+ Tree**: Leaf nodes are linked together via a doubly linked list, enabling **ultra-fast range queries** (\`SELECT * WHERE age BETWEEN 20 AND 30\`).\n- **B-Tree**: Leaf nodes are not linked.\n\n**GTU Tip 💡**: Always draw leaf node linked lists in GTU 7-mark questions to get full marks!`;
      } else if (lower.includes('osi') || lower.includes('network')) {
        aiText = `### 🌐 **OSI Model 7 Layers (Shortcut: "Please Do Not Touch Steve's Pet Alligator")**\n\n1. **Physical**: Bits (Hubs, Cables)\n2. **Data Link**: Frames (MAC Addresses, Switches)\n3. **Network**: Packets (IP Addresses, Routers)\n4. **Transport**: Segments (TCP / UDP Ports)\n5. **Session**: Sessions (NetBIOS, Sockets)\n6. **Presentation**: Format, Encryption (SSL/TLS)\n7. **Application**: UI (HTTP, FTP, SMTP)`;
      } else if (lower.includes('deadlock') || lower.includes('os')) {
        aiText = `### ⚙️ **Operating Systems: Deadlock Conditions & Solution**\n\n4 Necessary Conditions for Deadlock:\n1. **Mutual Exclusion**\n2. **Hold and Wait**\n3. **No Preemption**\n4. **Circular Wait**\n\n**Banker's Algorithm** is used for Deadlock Avoidance. Always calculate \`Need Matrix = Max - Allocation\` first!`;
      } else if (lower.includes('flashcard') || lower.includes('sorting')) {
        aiText = `Here are 3 instant study flashcards created for Time Complexity:`;
        flashcards = [
          { question: 'What is QuickSort Average & Worst Case Time Complexity?', answer: 'Average: O(N log N), Worst: O(N²)' },
          { question: 'Which sorting algorithm is guaranteed O(N log N) in worst case?', answer: 'MergeSort & HeapSort' },
          { question: 'What is Bubble Sort Best Case Complexity?', answer: 'O(N) when array is already sorted' }
        ];
      } else {
        aiText = `### 💡 **Padh Le Betaa AI Response to: "${query}"**\n\nGreat question! For GTU exam preparation, keep these core concepts in mind:\n- Focus on definition, block diagram, and numerical steps.\n- Practicing Previous Year Questions (PYQ) from 2021-2025 gives 80%+ weightage overlap.\n- Keep revising using our handwritten notes!`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        flashcards
      };

      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 1000);
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-500 to-indigo-600 flex items-center justify-center text-white text-xl shadow-lg shadow-brand-500/20">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                Padh Le Betaa AI <span className="text-xs bg-brand-500/20 text-brand-300 font-bold px-2 py-0.5 rounded-full border border-brand-500/30">GTU Tutor 2.0</span>
              </h1>
              <p className="text-slate-400 text-xs">Instant doubt solver, note generator & PYQ explanation bot</p>
            </div>
          </div>
        </div>

        {/* Preset Prompt Pills */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Quick GTU Practice Prompts:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 text-slate-300 hover:text-white text-xs font-semibold transition-all shrink-0"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 bg-slate-900/60 border border-slate-800/80 rounded-3xl p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[550px] min-h-[400px]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  🤖
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 space-y-3 relative group ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-xl'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm leading-relaxed font-sans">
                  {msg.text}
                </div>

                {/* Flashcards Render if Present */}
                {msg.flashcards && (
                  <div className="mt-4 space-y-2 pt-3 border-t border-slate-800">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> Generated Flashcards:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {msg.flashcards.map((card, fIdx) => (
                        <div key={fIdx} className="bg-slate-950 border border-slate-800 p-3 rounded-xl space-y-1">
                          <div className="text-xs font-bold text-white">Q: {card.question}</div>
                          <div className="text-xs text-brand-300 font-medium">A: {card.answer}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'ai' && (
                    <button
                      onClick={() => copyText(msg.id, msg.text)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-white flex items-center gap-1"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedId === msg.id ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  👤
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-400 text-xs">
              <div className="w-8 h-8 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center animate-spin">
                <RefreshCw className="w-4 h-4" />
              </div>
              <span>Padh Le Betaa AI is thinking & generating GTU response...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-2xl p-2 focus-within:border-brand-500 transition-all shadow-2xl"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Padh Le Betaa AI any GTU doubt, PYQ solution, or topic summary..."
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-black text-xs disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg"
            >
              <span>Ask AI</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </main>

      <Footer />
    </div>
  );
}
