import Link from "next/link";
import { StampDutySimulator } from "@/components/simulator/StampDutySimulator";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function Module1Page() {
  return (
    <main className="min-h-screen bg-slate-950 p-4 sm:p-8 md:p-12 font-sans text-slate-200">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col items-start space-y-6">
          <Link 
            href="/" 
            className="group flex items-center space-x-2 bg-slate-800/60 hover:bg-slate-700/80 px-4 py-2 rounded-full border border-slate-700 transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
            <span className="font-semibold text-sm text-slate-300 group-hover:text-white">Back to Map</span>
          </Link>

          <div className="flex items-center space-x-4">
            <div className="bg-indigo-500/20 p-4 rounded-2xl border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
              <BookOpen className="w-10 h-10 text-indigo-400" />
            </div>
            <div>
              <div className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-1">Level 1</div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                The Entry Ticket
              </h1>
            </div>
          </div>
          <p className="text-xl text-slate-400 max-w-2xl font-medium leading-relaxed">
            Before you collect rent, you must buy the ticket. Stamp duty is the biggest hidden cost in property investing. Let's see how much it eats into your deposit.
          </p>
        </div>

        {/* The Game Area */}
        <div className="bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-800 overflow-hidden relative">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-slate-900 to-rose-900/10 pointer-events-none" />
          
          <div className="relative z-10 p-6 md:p-10">
            <StampDutySimulator />
          </div>
        </div>
      </div>
    </main>
  );
}
