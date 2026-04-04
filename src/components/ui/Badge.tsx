"use client";

import { motion } from "framer-motion";
import { BadgeDefinition } from "@/lib/types";

const TIER_STYLES = {
  bronze: {
    bg: "from-amber-600 to-amber-700",
    ring: "ring-amber-300",
    shadow: "shadow-[0_0_16px_rgba(217,119,6,0.3)]",
    shimmer: "from-amber-300/0 via-amber-200/40 to-amber-300/0",
    label: "text-amber-700 bg-amber-100",
  },
  silver: {
    bg: "from-slate-400 to-slate-500",
    ring: "ring-slate-300",
    shadow: "shadow-[0_0_16px_rgba(148,163,184,0.4)]",
    shimmer: "from-slate-200/0 via-white/50 to-slate-200/0",
    label: "text-slate-600 bg-slate-100",
  },
  gold: {
    bg: "from-yellow-400 to-amber-500",
    ring: "ring-yellow-300",
    shadow: "shadow-[0_0_20px_rgba(234,179,8,0.4)]",
    shimmer: "from-yellow-200/0 via-white/60 to-yellow-200/0",
    label: "text-yellow-700 bg-yellow-100",
  },
  diamond: {
    bg: "from-cyan-400 to-blue-500",
    ring: "ring-cyan-300",
    shadow: "shadow-[0_0_24px_rgba(6,182,212,0.4)]",
    shimmer: "from-cyan-200/0 via-white/70 to-cyan-200/0",
    label: "text-cyan-700 bg-cyan-100",
  },
};

export function BadgeIcon({
  badge,
  unlocked,
  size = "md",
  animate: shouldAnimate = false,
}: {
  badge: BadgeDefinition;
  unlocked: boolean;
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}) {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  };
  const emojiSizes = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };
  const tier = TIER_STYLES[badge.tier];

  return (
    <motion.div
      initial={shouldAnimate ? { scale: 0, rotate: -180 } : false}
      animate={shouldAnimate ? { scale: 1, rotate: 0 } : undefined}
      transition={shouldAnimate ? { type: "spring", stiffness: 150, damping: 12 } : undefined}
      className="relative"
    >
      {/* Badge shape */}
      <div
        className={`
          ${sizeClasses[size]} rounded-2xl flex items-center justify-center relative overflow-hidden
          ${unlocked
            ? `bg-gradient-to-br ${tier.bg} ${tier.ring} ring-2 ring-offset-2 ${tier.shadow}`
            : "bg-slate-200 ring-2 ring-slate-200 ring-offset-2"
          }
        `}
      >
        {/* Shimmer effect for unlocked */}
        {unlocked && (
          <motion.div
            animate={{ x: [-60, 60] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className={`absolute inset-y-0 w-8 bg-gradient-to-r ${tier.shimmer} skew-x-[-20deg]`}
          />
        )}

        {/* Emoji */}
        <span className={`${emojiSizes[size]} relative z-10 ${unlocked ? "" : "grayscale opacity-30"}`}>
          {badge.icon}
        </span>
      </div>

      {/* Lock overlay */}
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-slate-400 text-xs">🔒</span>
        </div>
      )}
    </motion.div>
  );
}

export function BadgeCard({
  badge,
  unlocked,
  isNew = false,
}: {
  badge: BadgeDefinition;
  unlocked: boolean;
  isNew?: boolean;
}) {
  const tier = TIER_STYLES[badge.tier];

  return (
    <motion.div
      initial={isNew ? { scale: 0.8, opacity: 0 } : false}
      animate={isNew ? { scale: 1, opacity: 1 } : undefined}
      className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
        unlocked
          ? "border-border bg-white shadow-sm"
          : "border-border/50 bg-muted/50 opacity-60"
      }`}
    >
      <BadgeIcon badge={badge} unlocked={unlocked} size="md" animate={isNew} />

      <div className="text-center">
        <h4 className="text-sm font-bold text-navy">{badge.name}</h4>
        <p className="text-[10px] text-text-secondary leading-tight mt-0.5">
          {badge.description}
        </p>
      </div>

      {/* Tier pill */}
      <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full ${tier.label}`}>
        {badge.tier}
      </span>
    </motion.div>
  );
}
