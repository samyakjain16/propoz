"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Fire,
  BookOpen,
  Medal,
  Lock,
  CheckCircle,
  Target,
  CurrencyDollar,
  Wallet,
  Receipt,
  PencilSimple,
  User,
  EnvelopeSimple,
  Phone,
  FloppyDisk,
} from "@phosphor-icons/react";
import { getProgress, updateBuyerProfile, updateUserInfo } from "@/lib/progress";
import { BADGE_DEFINITIONS } from "@/lib/badges";
import { UserProgress, LEVELS, BuyingTimeline, InvestmentGoal } from "@/lib/types";
import { modules } from "@/data/modules";
import { BadgeIcon } from "@/components/ui/Badge";

// ── Helpers ────────────────────────────────────────────────

const TIMELINE_LABELS: Record<BuyingTimeline, string> = {
  "researching": "Just Researching",
  "6-12 months": "6–12 Months",
  "ready-now": "Ready to Buy",
};

const TIMELINE_PCT: Record<BuyingTimeline, number> = {
  "researching": 2,
  "6-12 months": 50,
  "ready-now": 98,
};

const TIMELINE_COLOR: Record<BuyingTimeline, string> = {
  "researching": "#F43F5E",
  "6-12 months": "#F59E0B",
  "ready-now": "#10B981",
};

const GOAL_LABELS: Record<InvestmentGoal, string> = {
  "first-home": "First Home Buyer",
  "investor": "Property Investor",
  "both": "First Home + Investor",
};

const STATE_EMOJI: Record<string, string> = {
  NSW: "🌊", VIC: "🏙️", QLD: "☀️", WA: "🌾", SA: "🍷", TAS: "🏔️", ACT: "🏛️", NT: "🦘",
};

// Smooth count-up hook
function useCountUp(target: number, duration = 900): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    let startTime: number | null = null;
    let rafId: number;

    function step(ts: number) {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const pct = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3); // ease-out-cubic
      setCount(Math.round(eased * target));
      if (pct < 1) rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return count;
}

// ── Page ──────────────────────────────────────────────────

export default function ProfilePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [showTimelineEdit, setShowTimelineEdit] = useState(false);
  const [showContactEdit, setShowContactEdit] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  useEffect(() => {
    const p = getProgress();
    setProgress(p);
    setContactName(p.name ?? "");
    setContactEmail(p.email ?? "");
    setContactPhone(p.phone ?? "");
  }, []);

  const displayXp = useCountUp(progress?.xp ?? 0);

  function saveContact() {
    const updated = updateUserInfo({
      name: contactName.trim() || undefined,
      email: contactEmail.trim() || undefined,
      phone: contactPhone.trim() || undefined,
    });
    setProgress(updated);
    setShowContactEdit(false);
  }

  if (!progress) return null;

  const currentLevel = LEVELS[progress.level];
  const nextLevel = LEVELS[progress.level + 1];
  const xpIntoLevel = progress.xp - currentLevel.minXp;
  const xpNeededForLevel = nextLevel ? nextLevel.minXp - currentLevel.minXp : xpIntoLevel || 1;
  const levelPct = Math.min((xpIntoLevel / xpNeededForLevel) * 100, 100);
  const xpToNext = nextLevel ? nextLevel.minXp - progress.xp : 0;

  const completedLessons = Object.values(progress.lessons).filter((l) => l.completed).length;
  const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);

  const { buyerProfile } = progress;
  const hasProfile = buyerProfile.timeline || buyerProfile.goal || buyerProfile.estimatedIncome || buyerProfile.estimatedDeposit;

  const allBadges = BADGE_DEFINITIONS;
  const earnedBadges = allBadges.filter((b) => progress.badges.includes(b.id));

  return (
    <main className="min-h-screen bg-background pb-28">

      {/* ── Dark Hero ─────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="relative bg-gradient-to-b from-[#080E1A] via-[#0F172A] to-[#162032] px-5 pt-6 pb-10 overflow-hidden"
      >
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(13,148,136,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-2xl mx-auto relative z-10">
          {/* Top nav row */}
          <div className="flex items-center justify-between mb-10">
            <button
              onClick={() => router.push("/learn")}
              className="flex items-center gap-1.5 text-white/35 hover:text-white/70 transition-colors text-xs font-semibold focus:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-gold/60">
                Level {progress.level + 1}
              </span>
              <div className="w-9 h-9 rounded-full border-2 border-gold/30 flex items-center justify-center text-xl leading-none bg-white/5">
                {STATE_EMOJI[progress.state] ?? "🏠"}
              </div>
            </div>
          </div>

          {/* Level name */}
          <p className="text-white/35 text-xs font-bold tracking-widest uppercase mb-1">
            {progress.state} · Australian Property
          </p>
          <h1 className="text-[2.6rem] font-black text-white tracking-tight leading-[1.05] mb-6">
            {currentLevel.name}
          </h1>

          {/* XP counter */}
          <div className="flex items-end gap-2 mb-5">
            <span className="text-[4.5rem] font-black tabular-nums text-white leading-none">
              {displayXp.toLocaleString()}
            </span>
            <span className="text-2xl font-bold text-white/25 mb-2">XP</span>
          </div>

          {/* Progress bar */}
          <div className="mb-1.5">
            <div className="relative h-1.5 rounded-full bg-white/8 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold via-amber-400 to-yellow-300"
                initial={{ width: 0 }}
                animate={{ width: `${levelPct}%` }}
                transition={{ type: "spring", stiffness: 55, damping: 14, delay: 0.3 }}
              />
              {/* Shimmer */}
              <motion.div
                className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
                initial={{ left: "-10%" }}
                animate={{ left: "110%" }}
                transition={{ duration: 1.6, delay: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 4 }}
              />
            </div>
          </div>
          <div className="flex justify-between text-[11px] font-semibold text-white/28 mb-8">
            <span>{xpIntoLevel.toLocaleString()} XP</span>
            {nextLevel ? (
              <span>{xpToNext.toLocaleString()} XP to {nextLevel.name}</span>
            ) : (
              <span className="text-gold/60">Max Level Achieved</span>
            )}
          </div>

          {/* Stat chips */}
          <div className="flex flex-wrap gap-2">
            {[
              {
                icon: <Fire weight="fill" className="w-3.5 h-3.5 text-orange-400" />,
                text: progress.streak > 0
                  ? `${progress.streak} day streak · ${progress.longestStreak} best`
                  : progress.longestStreak > 0
                  ? `${progress.longestStreak} day best streak`
                  : "No streak yet",
              },
              {
                icon: <BookOpen weight="fill" className="w-3.5 h-3.5 text-teal-400" />,
                text: `${completedLessons} lessons done`,
              },
              {
                icon: <Medal weight="fill" className="w-3.5 h-3.5 text-violet-400" />,
                text: `${earnedBadges.length} / ${allBadges.length} badges`,
              },
            ].map((chip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.07 }}
                className="flex items-center gap-1.5 bg-white/6 border border-white/10 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white/60"
              >
                {chip.icon}
                {chip.text}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Content ──────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">

        {/* Buyer Readiness */}
        {hasProfile && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="bg-surface rounded-2xl border border-border shadow-[0_2px_8px_rgba(0,0,0,0.07)] p-5"
          >
            <div className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">
              Buyer Readiness
            </div>

            {buyerProfile.timeline && (
              <div className="mb-4">
                {/* Gradient track */}
                <div className="relative h-2 rounded-full bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-400 mb-1">
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-[3px]"
                    style={{
                      borderColor: TIMELINE_COLOR[buyerProfile.timeline],
                      boxShadow: `0 0 14px ${TIMELINE_COLOR[buyerProfile.timeline]}80`,
                    }}
                    initial={{ left: "2%" }}
                    animate={{ left: `calc(${TIMELINE_PCT[buyerProfile.timeline]}% - 10px)` }}
                    transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.45 }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-text-secondary mt-2">
                  <span>Researching</span>
                  <span>6–12 months</span>
                  <span>Ready now</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-navy">
                    {TIMELINE_LABELS[buyerProfile.timeline]}
                  </span>
                  <button
                    onClick={() => setShowTimelineEdit((v) => !v)}
                    className="flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-dark transition-colors focus:outline-none"
                  >
                    <PencilSimple className="w-3 h-3" weight="bold" />
                    Update
                  </button>
                </div>

                {/* Inline timeline picker */}
                {showTimelineEdit && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-2 overflow-hidden"
                  >
                    {(["researching", "6-12 months", "ready-now"] as BuyingTimeline[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          const updated = updateBuyerProfile({ timeline: t });
                          setProgress(updated);
                          setShowTimelineEdit(false);
                        }}
                        className={`focus:outline-none w-full flex items-center justify-between px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition-all ${
                          buyerProfile.timeline === t
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-surface text-navy hover:border-primary/40"
                        }`}
                      >
                        <span>{TIMELINE_LABELS[t]}</span>
                        {buyerProfile.timeline === t && (
                          <CheckCircle className="w-4 h-4 text-primary" weight="fill" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {buyerProfile.goal && (
                <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-3 py-1.5">
                  <Target className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-bold text-navy">{GOAL_LABELS[buyerProfile.goal]}</span>
                </div>
              )}
              {buyerProfile.estimatedIncome && (
                <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5">
                  <CurrencyDollar className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-xs font-bold text-navy">${buyerProfile.estimatedIncome.toLocaleString()}/yr</span>
                </div>
              )}
              {buyerProfile.estimatedDeposit && (
                <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5">
                  <Wallet className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-xs font-bold text-navy">${buyerProfile.estimatedDeposit.toLocaleString()} deposit</span>
                </div>
              )}
              {buyerProfile.estimatedDebts && (
                <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 rounded-full px-3 py-1.5">
                  <Receipt className="w-3.5 h-3.5 text-rose-500" />
                  <span className="text-xs font-bold text-navy">${buyerProfile.estimatedDebts.toLocaleString()}/yr expenses</span>
                </div>
              )}
            </div>

            {buyerProfile.graduationOptedIn && (
              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                <span>🎓</span> Strategy session booked — a broker will be in touch.
              </div>
            )}
          </motion.div>
        )}

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.31 }}
          className="bg-surface rounded-2xl border border-border shadow-[0_2px_8px_rgba(0,0,0,0.07)] p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">
              Contact Details
            </div>
            <button
              onClick={() => setShowContactEdit((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-dark transition-colors focus:outline-none"
            >
              <PencilSimple className="w-3 h-3" weight="bold" />
              {showContactEdit ? "Cancel" : "Edit"}
            </button>
          </div>

          {!showContactEdit ? (
            <div className="space-y-2">
              {[
                { icon: User, label: progress.name || "Name not set", muted: !progress.name },
                { icon: EnvelopeSimple, label: progress.email || "Email not set", muted: !progress.email },
                { icon: Phone, label: progress.phone || "Phone not set", muted: !progress.phone },
              ].map(({ icon: Icon, label, muted }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm">
                  <Icon className={`w-4 h-4 shrink-0 ${muted ? "text-text-secondary/40" : "text-primary"}`} />
                  <span className={muted ? "text-text-secondary/50 italic" : "text-navy font-medium"}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-3 overflow-hidden"
            >
              {(
                [
                  { icon: User, placeholder: "Full name", value: contactName, onChange: setContactName, type: "text" },
                  { icon: EnvelopeSimple, placeholder: "Email address", value: contactEmail, onChange: setContactEmail, type: "email" },
                  { icon: Phone, placeholder: "Phone number", value: contactPhone, onChange: setContactPhone, type: "tel" },
                ] as { icon: React.ElementType; placeholder: string; value: string; onChange: (v: string) => void; type: string }[]
              ).map(({ icon: Icon, placeholder, value, onChange, type }) => (
                <div key={placeholder} className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-2.5 focus-within:border-primary transition-colors">
                  <Icon className="w-4 h-4 text-text-secondary shrink-0" />
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                  />
                </div>
              ))}
              <button
                onClick={saveContact}
                className="w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-bold py-3 rounded-xl hover:bg-primary-dark transition-colors focus:outline-none"
              >
                <FloppyDisk className="w-4 h-4" weight="bold" />
                Save Details
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Module Progress */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Module Progress</span>
            <span className="text-xs text-text-secondary">{completedLessons} / {totalLessons} lessons</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {modules.slice(0, 4).map((mod, i) => {
              const done = mod.lessons.filter((l) => progress.lessons[`${mod.id}/${l.id}`]?.completed).length;
              const total = mod.lessons.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const complete = pct === 100;
              const started = done > 0;

              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36 + i * 0.05 }}
                  className={`rounded-xl border-2 p-3.5 ${
                    complete
                      ? "border-success/40 bg-[#D1FAE5]/20"
                      : started
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-muted/50 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black text-text-secondary uppercase tracking-wider">
                      M{mod.number}
                    </span>
                    {complete ? (
                      <CheckCircle weight="fill" className="w-3.5 h-3.5 text-success" />
                    ) : !started ? (
                      <Lock className="w-3 h-3 text-text-secondary opacity-40" />
                    ) : null}
                  </div>
                  <div className="text-xs font-bold text-navy leading-snug mb-2.5 overflow-hidden" style={{ display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>
                    {mod.title}
                  </div>
                  <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${complete ? "bg-success" : "bg-primary"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.42 + i * 0.05 }}
                    />
                  </div>
                  <div className={`text-[10px] font-bold mt-1.5 ${complete ? "text-success" : "text-text-secondary"}`}>
                    {complete ? "Complete ✓" : started ? `${done}/${total} lessons` : "Not started"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Trophy Case */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Achievements</span>
            <button
              onClick={() => router.push("/badges")}
              className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline focus:outline-none"
            >
              Detail view <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-[#0A0F1E] rounded-3xl p-5">
            <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/25 mb-4">
              {earnedBadges.length} of {allBadges.length} unlocked
            </div>
            <div className="grid grid-cols-4 gap-3">
              {allBadges.map((badge, i) => {
                const unlocked = progress.badges.includes(badge.id);
                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.46 + i * 0.03, type: "spring", stiffness: 200, damping: 18 }}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <BadgeIcon badge={badge} unlocked={unlocked} size="sm" />
                    <span
                      className={`text-[9px] font-bold text-center leading-tight ${
                        unlocked ? "text-white/55" : "text-white/18"
                      }`}
                    >
                      {badge.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
