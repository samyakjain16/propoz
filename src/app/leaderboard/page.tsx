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

  return (
    <main className="min-h-screen bg-background pb-24">
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={() => router.push("/learn")} className="text-white/70 hover:text-white mb-4">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <Crown weight="fill" className="w-8 h-8 text-amber-300" />
            <div>
              <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
              <p className="text-white/60 text-sm">Weekly rankings — resets every Monday</p>
            </div>
          </div>

          {/* User rank highlight */}
          <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                🏠
              </div>
              <div>
                <div className="text-white font-bold">Your Rank</div>
                <div className="text-white/60 text-sm">{LEVELS[progress.level].name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-white">#{userRank}</div>
              <div className="text-white/60 text-sm flex items-center gap-1">
                <Star weight="fill" className="w-3 h-3 text-amber-300" />
                {progress.xp} XP
              </div>
            </div>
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
