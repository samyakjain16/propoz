import Link from "next/link";
import { NegativeGearingSimulator } from "@/components/simulator/NegativeGearingSimulator";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function Module2Page() {
  return (
    <main className="min-h-screen bg-slate-950 p-4 sm:p-8 md:p-12 font-sans text-slate-200">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col items-start space-y-6">
          <Link 
            href="/learn/module-1" 
            className="group flex items-center space-x-2 bg-slate-800/60 hover:bg-slate-700/80 px-4 py-2 rounded-full border border-slate-700 transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
            <span className="font-semibold text-sm text-slate-300 group-hover:text-white">Back to Module 1</span>
          </Link>

          <div className="flex items-center space-x-4">
            <div className="bg-rose-500/20 p-4 rounded-2xl border border-rose-500/30 shadow-[0_0_30px_rgba(244,63,94,0.2)]">
              <ShieldAlert className="w-10 h-10 text-rose-400" />
            </div>
            <div>
              <div className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-1">Level 2</div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                The Tax Shield
              </h1>
            </div>
          </div>
          <p className="text-xl text-slate-400 max-w-2xl font-medium leading-relaxed">
            Negative gearing sounds scary ("I'm losing money!"), but the ATO effectively subsidises your loss. Watch how your day job salary changes your true out-of-pocket holding costs.
          </p>
        </div>

        {/* The Game Area */}
        <div className="bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-800 overflow-hidden relative">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-slate-900 to-indigo-900/10 pointer-events-none" />
          
          <div className="relative z-10 p-6 md:p-10">
            <NegativeGearingSimulator />
          </div>
        </div>
      </div>
    </main>
  );
}
