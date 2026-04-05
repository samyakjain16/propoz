"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  House,
  Bank,
  Lock,
  CheckCircle,
  Star,
  Fire,
  Trophy,
  Target,
  MapPin,
  ChartLineUp,
  Lightning,
  Heart,
  Crown,
  Medal,
  Scales,
  Receipt,
  HouseLine,
  MagnifyingGlass,
  Buildings,
  CurrencyDollar,
  Vault,
  TreeStructure,
  UserCircle,
} from "@phosphor-icons/react";
import { modules } from "@/data/modules";
import { BADGE_DEFINITIONS } from "@/lib/badges";
import {
  getProgress,
  hasCompletedOnboarding,
  isModuleUnlocked,
  getModuleProgress,
  getHeartsWithRefill,
  hasDoneDailyChallenge,
} from "@/lib/progress";
import { UserProgress, LEVELS } from "@/lib/types";
import ProgressBar from "@/components/ui/ProgressBar";
import XpBadge from "@/components/ui/XpBadge";
import Hearts from "@/components/ui/Hearts";
import Card from "@/components/ui/Card";

const iconMap: Record<string, React.ElementType> = {
  House,
  Bank,
  MapPin,
  ChartLineUp,
  Scales,
  Receipt,
  HouseLine,
  MagnifyingGlass,
  Buildings,
  CurrencyDollar,
  Vault,
  TreeStructure,
};

function QuickActions({ progress, router }: { progress: UserProgress; router: ReturnType<typeof useRouter> }) {
  const dailyDone = hasDoneDailyChallenge();
  const badgeCount = progress.badges.length;

  return (
    <div className="grid grid-cols-3 gap-3">
      {/* Daily Challenge */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push("/daily")}
        className={`relative rounded-2xl border-2 p-3 text-center transition-all ${
          dailyDone
            ? "border-border bg-muted opacity-60"
            : "border-amber-300 bg-gradient-to-b from-amber-50 to-orange-50 shadow-sm hover:shadow-md"
        }`}
      >
        <Lightning weight="fill" className={`w-6 h-6 mx-auto mb-1 ${dailyDone ? "text-text-secondary" : "text-amber-500"}`} />
        <div className="text-[11px] font-bold text-navy">Daily</div>
        {!dailyDone && (
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
        )}
      </motion.button>

      {/* Badges */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push("/badges")}
        className="rounded-2xl border-2 border-border p-3 text-center bg-white hover:border-primary/30 hover:shadow-sm transition-all"
      >
        <Medal weight="fill" className="w-6 h-6 mx-auto mb-1 text-violet-500" />
        <div className="text-[11px] font-bold text-navy">{badgeCount} Badges</div>
      </motion.button>

      {/* Leaderboard */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push("/leaderboard")}
        className="rounded-2xl border-2 border-border p-3 text-center bg-white hover:border-primary/30 hover:shadow-sm transition-all"
      >
        <Crown weight="fill" className="w-6 h-6 mx-auto mb-1 text-purple-500" />
        <div className="text-[11px] font-bold text-navy">Rankings</div>
      </motion.button>
    </div>
  );
}

function StatsSidebar({ progress, router }: { progress: UserProgress; router: ReturnType<typeof useRouter> }) {
  const currentLevel = LEVELS[progress.level];
  const nextLevel = LEVELS[progress.level + 1];
  const xpToNext = nextLevel ? nextLevel.minXp - progress.xp : 0;

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = Object.values(progress.lessons).filter(
    (lp) => lp.completed
  ).length;
  const { hearts } = getHeartsWithRefill();

  return (
    <div className="space-y-4">
      {/* Quick actions */}
      <QuickActions progress={progress} router={router} />

      {/* Profile card */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center">
            <House weight="fill" className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <div className="font-bold text-navy">{currentLevel.name}</div>
            <div className="text-xs text-text-secondary">{progress.state}</div>
          </div>
          <Hearts count={hearts} />
        </div>
        {nextLevel && (
          <div>
            <div className="flex justify-between text-xs font-medium text-text-secondary mb-1">
              <span>Level {progress.level + 1}</span>
              <span>{xpToNext} XP to {nextLevel.name}</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-levelup to-purple-400"
                initial={{ width: 0 }}
                animate={{
                  width: `${
                    ((progress.xp - currentLevel.minXp) /
                      (nextLevel.minXp - currentLevel.minXp)) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        )}
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="!p-4 text-center">
          <Star weight="fill" className="w-6 h-6 text-gold mx-auto mb-1" />
          <div className="text-xl font-bold text-navy tabular-nums">
            {progress.xp}
          </div>
          <div className="text-[11px] font-medium text-text-secondary uppercase">
            Total XP
          </div>
        </Card>
        <Card className="!p-4 text-center">
          <Fire weight="fill" className="w-6 h-6 text-streak mx-auto mb-1" />
          <div className="text-xl font-bold text-navy tabular-nums">
            {progress.streak}
          </div>
          <div className="text-[11px] font-medium text-text-secondary uppercase">
            Day Streak
          </div>
        </Card>
        <Card className="!p-4 text-center">
          <Trophy weight="fill" className="w-6 h-6 text-primary mx-auto mb-1" />
          <div className="text-xl font-bold text-navy tabular-nums">
            {completedLessons}
          </div>
          <div className="text-[11px] font-medium text-text-secondary uppercase">
            Lessons Done
          </div>
        </Card>
        <Card className="!p-4 text-center">
          <Target weight="fill" className="w-6 h-6 text-error mx-auto mb-1" />
          <div className="text-xl font-bold text-navy tabular-nums">
            {totalLessons - completedLessons}
          </div>
          <div className="text-[11px] font-medium text-text-secondary uppercase">
            Remaining
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LearnPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    if (!hasCompletedOnboarding()) {
      router.replace("/onboarding");
      return;
    }
    setProgress(getProgress());
  }, [router]);

  if (!progress) return null;

  const currentLevel = LEVELS[progress.level];

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-surface border-b border-border px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
              <House weight="fill" className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm font-bold text-navy">
                {currentLevel.name}
              </div>
              <div className="text-xs text-text-secondary">
                {progress.state}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {progress.streak > 0 && (
              <div className="flex items-center gap-1 text-streak font-bold text-sm">
                <Fire weight="fill" className="w-4 h-4" />
                {progress.streak}
              </div>
            )}
            <XpBadge xp={progress.xp} />
            <button
              onClick={() => router.push("/profile")}
              className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-text-secondary hover:text-navy hover:bg-border transition-colors focus:outline-none"
              aria-label="View profile"
            >
              <UserCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Main — Module List */}
          <div className="flex-1 min-w-0">
            {/* Mobile quick actions */}
            <div className="lg:hidden mb-6">
              <QuickActions progress={progress} router={router} />
            </div>

            <h1 className="text-2xl font-bold text-navy mb-6">
              Your Learning Path
            </h1>

            <div className="space-y-4">
              {modules.map((mod, index) => {
                const Icon = iconMap[mod.icon] || House;
                const unlocked = isModuleUnlocked(mod.number, progress);
                const modProgress = getModuleProgress(
                  mod.id,
                  mod.lessons.length,
                  progress
                );
                const allComplete =
                  modProgress.completedLessons === modProgress.totalLessons &&
                  modProgress.totalLessons > 0;

                return (
                  <motion.div
                    key={mod.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <button
                      onClick={() =>
                        unlocked && router.push(`/learn/${mod.id}`)
                      }
                      disabled={!unlocked}
                      className={`
                        w-full text-left rounded-2xl border-2 overflow-hidden transition-all
                        ${
                          !unlocked
                            ? "border-border bg-muted opacity-60 cursor-not-allowed"
                            : allComplete
                            ? "border-success/40 hover:border-success"
                            : "border-border bg-surface hover:border-primary shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                        }
                      `}
                    >
                      {/* Module image */}
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={mod.image}
                          alt={mod.title}
                          className={`w-full h-full object-cover ${!unlocked ? "grayscale" : ""}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        {/* Top badges */}
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="text-[10px] font-bold bg-black/40 text-white px-2.5 py-1 rounded-full uppercase backdrop-blur-sm">
                            Module {mod.number}
                          </span>
                          {mod.free ? (
                            <span className="text-[10px] font-bold bg-primary/90 text-white px-2.5 py-1 rounded-full uppercase">
                              Free
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2.5 py-1 rounded-full uppercase">
                              Premium
                            </span>
                          )}
                        </div>

                        {/* Status icon */}
                        {!unlocked ? (
                          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                            <Lock className="w-4 h-4 text-white" />
                          </div>
                        ) : allComplete ? (
                          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-success flex items-center justify-center">
                            <CheckCircle weight="fill" className="w-5 h-5 text-white" />
                          </div>
                        ) : null}

                        {/* Title overlay */}
                        <div className="absolute bottom-3 left-3 right-3">
                          <h3 className="text-lg font-bold text-white drop-shadow-md">
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      {/* Card body */}
                      <div className="p-4">
                        <p className="text-sm text-text-secondary">
                          {mod.description}
                        </p>
                        {unlocked && modProgress.totalLessons > 0 && (
                          <ProgressBar
                            current={modProgress.completedLessons}
                            total={modProgress.totalLessons}
                            className="mt-3"
                          />
                        )}
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sidebar — Stats (desktop only) */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24">
              <StatsSidebar progress={progress} router={router} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
