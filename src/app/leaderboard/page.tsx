"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Crown, Star, Fire, Medal } from "@phosphor-icons/react";
import { getProgress } from "@/lib/progress";
import { UserProgress, LEVELS } from "@/lib/types";

// Mock leaderboard users — in production these would come from Supabase
const MOCK_USERS = [
  { name: "Sarah K.", xp: 2450, streak: 14, state: "NSW", avatar: "👩‍💼" },
  { name: "James M.", xp: 1980, streak: 8, state: "VIC", avatar: "👨‍💻" },
  { name: "Priya S.", xp: 1650, streak: 21, state: "QLD", avatar: "👩‍🎓" },
  { name: "Tom B.", xp: 1420, streak: 5, state: "WA", avatar: "🧔" },
  { name: "Michelle L.", xp: 1100, streak: 12, state: "SA", avatar: "👩‍🔬" },
  { name: "David W.", xp: 890, streak: 3, state: "NSW", avatar: "👨‍🏫" },
  { name: "Emma R.", xp: 720, streak: 7, state: "VIC", avatar: "👩‍⚕️" },
  { name: "Alex P.", xp: 580, streak: 2, state: "QLD", avatar: "🧑‍💼" },
  { name: "Lisa C.", xp: 430, streak: 4, state: "TAS", avatar: "👩‍🍳" },
  { name: "Ryan H.", xp: 280, streak: 1, state: "ACT", avatar: "👨‍🎤" },
];

const RANK_STYLES = [
  { bg: "bg-gradient-to-r from-amber-100 to-yellow-50", border: "border-amber-300", icon: "🥇" },
  { bg: "bg-gradient-to-r from-slate-100 to-gray-50", border: "border-slate-300", icon: "🥈" },
  { bg: "bg-gradient-to-r from-orange-100 to-amber-50", border: "border-orange-300", icon: "🥉" },
];

export default function LeaderboardPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (!progress) return null;

  // Insert user into leaderboard
  const userEntry = {
    name: "You",
    xp: progress.xp,
    streak: progress.streak,
    state: progress.state,
    avatar: "🏠",
    isUser: true,
  };

  const allEntries = [...MOCK_USERS.map((u) => ({ ...u, isUser: false })), userEntry]
    .sort((a, b) => b.xp - a.xp);

  const userRank = allEntries.findIndex((e) => e.isUser) + 1;

  const top3 = allEntries.slice(0, 3);
  // Podium order: 2nd (left), 1st (center, tallest), 3rd (right)
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);
  const podiumHeights = [100, 136, 82]; // px
  const podiumColors = ["#94A3B8", "#F59E0B", "#F97316"];
  const podiumRanks = [2, 1, 3];

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* ── Header ─────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] px-4 pt-5 pb-0">
        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%)", filter: "blur(32px)" }} />
        </div>

        {/* Nav */}
        <div className="relative z-10 max-w-2xl mx-auto flex items-center justify-between mb-6">
          <button onClick={() => router.push("/learn")} className="text-white/50 hover:text-white/90 transition-colors focus:outline-none">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <h1 className="text-lg font-black text-white tracking-tight">Leaderboard</h1>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Resets every Monday</p>
          </div>
          {/* User rank pill */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3 py-1.5 text-center">
            <div className="text-white font-black text-sm">#{userRank}</div>
            <div className="text-white/50 text-[10px] font-bold">You</div>
          </div>
        </div>

        {/* ── SVG Podium ──────────────────────────────────── */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="flex items-end justify-center gap-3 px-4">
            {podiumOrder.map((entry, i) => {
              if (!entry) return null;
              const height = podiumHeights[i];
              const color = podiumColors[i];
              const rank = podiumRanks[i];
              const isFirst = rank === 1;

              return (
                <motion.div
                  key={entry.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 200, damping: 22 }}
                  className="flex flex-col items-center flex-1 max-w-[100px]"
                >
                  {/* Crown on #1 */}
                  {isFirst && (
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      className="mb-1"
                    >
                      <svg viewBox="0 0 40 28" width="36" height="25">
                        <path d="M4,24 L8,8 L16,18 L20,4 L24,18 L32,8 L36,24 Z" fill="#F59E0B" />
                        <circle cx="8" cy="8" r="3" fill="#FCD34D" />
                        <circle cx="20" cy="4" r="3" fill="#FCD34D" />
                        <circle cx="32" cy="8" r="3" fill="#FCD34D" />
                        <rect x="4" y="22" width="32" height="4" rx="2" fill="#D97706" />
                        {/* Sparkle */}
                        <motion.path
                          d="M38,2 L39,5 L42,6 L39,7 L38,10 L37,7 L34,6 L37,5 Z"
                          fill="#FCD34D"
                          animate={{ opacity: [1, 0.2, 1], scale: [1, 0.8, 1] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          style={{ transformOrigin: "38px 6px" }}
                        />
                      </svg>
                    </motion.div>
                  )}

                  {/* Avatar */}
                  <div
                    className={`mb-2 rounded-full flex items-center justify-center font-bold border-2 ${isFirst ? "w-14 h-14 text-2xl border-amber-300" : "w-11 h-11 text-xl border-white/20"}`}
                    style={{ background: isFirst ? "rgba(245,158,11,0.2)" : "rgba(255,255,255,0.1)" }}
                  >
                    {entry.avatar}
                  </div>

                  {/* Name */}
                  <div className={`text-center mb-2 ${isFirst ? "text-white" : "text-white/70"}`}>
                    <div className={`font-bold truncate max-w-[88px] ${isFirst ? "text-sm" : "text-xs"}`}>{entry.name}</div>
                    <div className="text-[10px] text-white/40 flex items-center justify-center gap-0.5 mt-0.5">
                      <Star weight="fill" className="w-2.5 h-2.5 text-amber-300" />
                      {entry.xp.toLocaleString()}
                    </div>
                  </div>

                  {/* Platform */}
                  <div
                    className="w-full rounded-t-xl flex items-start justify-center pt-2"
                    style={{ height: `${height}px`, background: `linear-gradient(180deg, ${color}cc 0%, ${color}88 100%)` }}
                  >
                    <span className="text-white/90 font-black text-lg">#{rank}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-2">
        {allEntries.map((entry, i) => {
          const rank = i + 1;
          const rankStyle = rank <= 3 ? RANK_STYLES[rank - 1] : null;
          const isUser = entry.isUser;

          return (
            <motion.div
              key={entry.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all ${
                isUser
                  ? "border-primary bg-primary-light/30 shadow-[0_0_16px_rgba(13,148,136,0.15)]"
                  : rankStyle
                  ? `${rankStyle.bg} ${rankStyle.border}`
                  : "border-border bg-white"
              }`}
            >
              {/* Rank */}
              <div className="w-8 text-center font-extrabold text-lg shrink-0">
                {rankStyle ? (
                  <span className="text-xl">{rankStyle.icon}</span>
                ) : (
                  <span className="text-navy/40">{rank}</span>
                )}
              </div>

              {/* Avatar */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                isUser ? "bg-primary text-white" : "bg-muted"
              }`}>
                {entry.avatar}
              </div>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <div className={`font-bold text-sm ${isUser ? "text-primary-dark" : "text-navy"}`}>
                  {entry.name}
                  {isUser && <span className="text-xs text-primary ml-1">(you)</span>}
                </div>
                <div className="text-[10px] text-text-secondary">{entry.state}</div>
              </div>

              {/* Streak */}
              {entry.streak > 0 && (
                <div className="flex items-center gap-0.5 text-xs text-streak font-bold">
                  <Fire weight="fill" className="w-3 h-3" />
                  {entry.streak}
                </div>
              )}

              {/* XP */}
              <div className="flex items-center gap-1 text-sm font-bold text-navy tabular-nums">
                <Star weight="fill" className="w-3.5 h-3.5 text-gold" />
                {entry.xp.toLocaleString()}
              </div>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
