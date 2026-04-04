"use client";

import { UserProgress, AustralianState, LessonProgress, LEVELS, MAX_HEARTS } from "./types";

const STORAGE_KEY = "au-property-learner-progress";

const DEFAULT_PROGRESS: UserProgress = {
  state: "NSW",
  xp: 0,
  level: 0,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: "",
  hearts: MAX_HEARTS,
  heartsLastRefill: "",
  dailyChallengeDate: "",
  lessons: {},
  badges: [],
};

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return DEFAULT_PROGRESS;
  try {
    const p = JSON.parse(raw) as UserProgress;
    // Migrate old data missing new fields
    return {
      ...DEFAULT_PROGRESS,
      ...p,
      hearts: p.hearts ?? MAX_HEARTS,
      heartsLastRefill: p.heartsLastRefill ?? "",
      dailyChallengeDate: p.dailyChallengeDate ?? "",
      longestStreak: p.longestStreak ?? p.streak ?? 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function hasCompletedOnboarding(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}

export function completeOnboarding(state: AustralianState): UserProgress {
  const progress: UserProgress = {
    ...DEFAULT_PROGRESS,
    state,
    lastActiveDate: new Date().toISOString().split("T")[0],
    heartsLastRefill: new Date().toISOString().split("T")[0],
  };
  saveProgress(progress);
  return progress;
}

// ── Hearts ──────────────────────────────────────────────────

export function getHeartsWithRefill(): { hearts: number; refilled: boolean } {
  const progress = getProgress();
  const today = new Date().toISOString().split("T")[0];

  if (progress.heartsLastRefill !== today && progress.hearts < MAX_HEARTS) {
    // New day — refill hearts
    const updated = { ...progress, hearts: MAX_HEARTS, heartsLastRefill: today };
    saveProgress(updated);
    return { hearts: MAX_HEARTS, refilled: true };
  }
  return { hearts: progress.hearts, refilled: false };
}

export function loseHeart(): UserProgress {
  const progress = getProgress();
  const updated = { ...progress, hearts: Math.max(0, progress.hearts - 1) };
  saveProgress(updated);
  return updated;
}

export function hasHearts(): boolean {
  const { hearts } = getHeartsWithRefill();
  return hearts > 0;
}

// ── Daily Challenge ─────────────────────────────────────────

export function hasDoneDailyChallenge(): boolean {
  const progress = getProgress();
  const today = new Date().toISOString().split("T")[0];
  return progress.dailyChallengeDate === today;
}

export function completeDailyChallenge(xpEarned: number): UserProgress {
  const progress = getProgress();
  const today = new Date().toISOString().split("T")[0];
  const updated = {
    ...progress,
    dailyChallengeDate: today,
    xp: progress.xp + xpEarned,
  };
  saveProgress(updated);
  return updated;
}

// ── Lesson Results ──────────────────────────────────────────

export function recordLessonResult(
  moduleId: string,
  lessonId: string,
  score: number,
  xpEarned: number
): UserProgress {
  const progress = getProgress();
  const key = `${moduleId}/${lessonId}`;
  const prev = progress.lessons[key];

  const lessonProgress: LessonProgress = {
    completed: score >= 70,
    score,
    bestScore: prev ? Math.max(prev.bestScore, score) : score,
    xpEarned: prev ? Math.max(prev.xpEarned, xpEarned) : xpEarned,
  };

  const xpDelta = prev ? Math.max(0, xpEarned - prev.xpEarned) : xpEarned;
  const newXp = progress.xp + xpDelta;
  const newLevel = LEVELS.findIndex(
    (l, i) => i === LEVELS.length - 1 || LEVELS[i + 1].minXp > newXp
  );

  // Streak logic
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  let newStreak = progress.streak;
  if (progress.lastActiveDate === yesterday) {
    newStreak = progress.streak + 1;
  } else if (progress.lastActiveDate !== today) {
    newStreak = 1;
  }

  const longestStreak = Math.max(progress.longestStreak, newStreak);

  const updated: UserProgress = {
    ...progress,
    xp: newXp,
    level: newLevel,
    streak: newStreak,
    longestStreak,
    lastActiveDate: today,
    lessons: { ...progress.lessons, [key]: lessonProgress },
  };

  // Check for new badges
  const newBadges = checkNewBadges(updated);
  updated.badges = [...new Set([...updated.badges, ...newBadges])];

  saveProgress(updated);
  return updated;
}

// ── Badges ──────────────────────────────────────────────────

import { BADGE_DEFINITIONS } from "./badges";

export function checkNewBadges(progress: UserProgress): string[] {
  return BADGE_DEFINITIONS
    .filter((b) => !progress.badges.includes(b.id) && b.condition(progress))
    .map((b) => b.id);
}

// ── Module Gating ───────────────────────────────────────────

export function isModuleUnlocked(moduleNumber: number, progress: UserProgress): boolean {
  // DEV: all modules unlocked for testing
  return true;
  const prevModuleId = `module-${moduleNumber - 1}`;
  const prevLessons = Object.entries(progress.lessons).filter(([key]) =>
    key.startsWith(prevModuleId + "/")
  );
  return prevLessons.length > 0 && prevLessons.every(([, lp]) => lp.completed);
}

export function getModuleProgress(moduleId: string, totalLessons: number, progress: UserProgress) {
  const completedLessons = Object.entries(progress.lessons).filter(
    ([key, lp]) => key.startsWith(moduleId + "/") && lp.completed
  ).length;
  return { completedLessons, totalLessons, pct: Math.round((completedLessons / totalLessons) * 100) };
}
