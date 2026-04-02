"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, ShieldAlert, Play, Star, Map, Lock } from "lucide-react";

export default function Home() {
  const modules = [
    {
      id: 1,
      title: "The Entry Ticket",
      desc: "Stamp duty & hidden costs",
      icon: <Map className="w-8 h-8 text-indigo-500" />,
      color: "bg-indigo-100",
      border: "border-indigo-300",
      locked: false,
      href: "/learn/module-1"
    },
    {
      id: 2,
      title: "The Tax Shield",
      desc: "Negative gearing secrets",
      icon: <ShieldAlert className="w-8 h-8 text-rose-500" />,
      color: "bg-rose-100",
      border: "border-rose-300",
      locked: false,
      href: "/learn/module-2"
    },
    {
      id: 3,
      title: "Cashflow King",
      desc: "Mastering rental yield",
      icon: <TrendingUp className="w-8 h-8 text-amber-500" />,
      color: "bg-amber-100",
      border: "border-amber-300",
      locked: true,
      href: "#"
    },
    {
      id: 4,
      title: "Portfolio Pro",
      desc: "The 10-year strategy",
      icon: <Trophy className="w-8 h-8 text-emerald-500" />,
      color: "bg-emerald-100",
      border: "border-emerald-300",
      locked: true,
      href: "#"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-900 text-slate-50 flex flex-col font-sans overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative pt-20 pb-12 px-4 flex flex-col items-center justify-center text-center overflow-hidden">
        
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-30 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600 blur-[100px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -90, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-rose-600 blur-[100px]"
          />
        </div>

        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-10 space-y-6 max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700 text-indigo-300 text-sm font-bold mb-4 shadow-xl">
            <Star className="w-4 h-4 text-amber-400" />
            <span>Join 5,000+ learning to invest</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500">
            Don't Learn Property<br/>The <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">$31,000</span> Hard Way.
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium">
            Play real-world 2026 scenarios. Make mistakes here, not with your life savings. Level up from newbie to portfolio pro.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/learn/module-1">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-5 rounded-2xl font-bold text-xl shadow-[0_0_40px_rgba(99,102,241,0.5)] hover:shadow-[0_0_60px_rgba(99,102,241,0.7)] transition-all"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>Play Module 1 Free</span>
              </motion.button>
            </Link>
            
            <Link href="/simulator">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 bg-slate-800 hover:bg-slate-700 px-8 py-5 rounded-2xl font-bold text-xl border border-slate-700 transition-all"
              >
                <span>Live Sandbox Simulator</span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Learning Path */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-4 py-16">
        <h2 className="text-3xl font-black text-center mb-12 text-slate-200">Your Journey to Property Mastery</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {modules.map((mod, index) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={mod.href} className={`block relative bg-slate-800 rounded-3xl p-6 border-2 ${mod.locked ? 'border-slate-700 opacity-60 cursor-not-allowed' : 'border-slate-600 hover:border-indigo-500 hover:bg-slate-750 transition-all shadow-xl group'}`}>
                
                {mod.locked && (
                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] rounded-3xl flex items-center justify-center z-10">
                    <div className="bg-slate-800 p-3 rounded-full border border-slate-700 shadow-2xl">
                      <Lock className="w-6 h-6 text-slate-400" />
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-5">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${mod.color} border-2 ${mod.border} shadow-inner shrink-0 group-hover:scale-110 transition-transform`}>
                    {mod.icon}
                  </div>
                  <div>
                    <div className="text-indigo-400 font-bold text-sm tracking-wider uppercase mb-1">Level {mod.id}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{mod.title}</h3>
                    <p className="text-slate-400 font-medium">{mod.desc}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
