import { BadgeDefinition, UserProgress } from "./types";

function completedLessons(p: UserProgress): number {
  return Object.values(p.lessons).filter((l) => l.completed).length;
}

function completedModules(p: UserProgress): number {
  const moduleIds = new Set(
    Object.keys(p.lessons).map((k) => k.split("/")[0])
  );
  let count = 0;
  for (const modId of moduleIds) {
    const lessons = Object.entries(p.lessons).filter(
      ([k, l]) => k.startsWith(modId + "/") && l.completed
    );
    if (lessons.length >= 3) count++; // 3 lessons per module
  }
  return count;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  // ── Getting Started ──
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your first lesson",
    icon: "🏠",
    tier: "bronze",
    condition: (p) => completedLessons(p) >= 1,
  },
  {
    id: "quick-learner",
    name: "Quick Learner",
    description: "Complete 3 lessons",
    icon: "📚",
    tier: "bronze",
    condition: (p) => completedLessons(p) >= 3,
  },
  {
    id: "module-master",
    name: "Module Master",
    description: "Complete your first full module",
    icon: "🎓",
    tier: "silver",
    condition: (p) => completedModules(p) >= 1,
  },
  {
    id: "double-down",
    name: "Double Down",
    description: "Complete 2 full modules",
    icon: "✌️",
    tier: "silver",
    condition: (p) => completedModules(p) >= 2,
  },
  {
    id: "property-scholar",
    name: "Property Scholar",
    description: "Complete all 4 modules",
    icon: "🏆",
    tier: "diamond",
    condition: (p) => completedModules(p) >= 4,
  },

  // ── XP Milestones ──
  {
    id: "century",
    name: "Century",
    description: "Earn 100 XP",
    icon: "💯",
    tier: "bronze",
    condition: (p) => p.xp >= 100,
  },
  {
    id: "xp-hunter",
    name: "XP Hunter",
    description: "Earn 500 XP",
    icon: "⭐",
    tier: "silver",
    condition: (p) => p.xp >= 500,
  },
  {
    id: "xp-legend",
    name: "XP Legend",
    description: "Earn 1,500 XP",
    icon: "🌟",
    tier: "gold",
    condition: (p) => p.xp >= 1500,
  },

  // ── Streaks ──
  {
    id: "on-fire",
    name: "On Fire",
    description: "3-day streak",
    icon: "🔥",
    tier: "bronze",
    condition: (p) => p.longestStreak >= 3,
  },
  {
    id: "week-warrior",
    name: "Week Warrior",
    description: "7-day streak",
    icon: "⚡",
    tier: "silver",
    condition: (p) => p.longestStreak >= 7,
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "30-day streak",
    icon: "💎",
    tier: "diamond",
    condition: (p) => p.longestStreak >= 30,
  },

  // ── Perfection ──
  {
    id: "perfectionist",
    name: "Perfectionist",
    description: "Score 100% on any lesson",
    icon: "🎯",
    tier: "silver",
    condition: (p) =>
      Object.values(p.lessons).some((l) => l.bestScore >= 100),
  },
  {
    id: "flawless",
    name: "Flawless",
    description: "Score 100% on 5 different lessons",
    icon: "💫",
    tier: "gold",
    condition: (p) =>
      Object.values(p.lessons).filter((l) => l.bestScore >= 100).length >= 5,
  },

  // ── Level Ups ──
  {
    id: "informed-buyer",
    name: "Informed Buyer",
    description: "Reach Level 2",
    icon: "🧠",
    tier: "silver",
    condition: (p) => p.level >= 1,
  },
  {
    id: "property-analyst",
    name: "Property Analyst",
    description: "Reach Level 3",
    icon: "📊",
    tier: "gold",
    condition: (p) => p.level >= 2,
  },
  {
    id: "portfolio-strategist",
    name: "Portfolio Strategist",
    description: "Reach Level 4",
    icon: "👑",
    tier: "diamond",
    condition: (p) => p.level >= 3,
  },
];
