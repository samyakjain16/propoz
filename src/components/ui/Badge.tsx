"use client";

import { motion } from "framer-motion";
import { BadgeDefinition } from "@/lib/types";
import { Lock } from "@phosphor-icons/react";
import Image from "next/image";

// Map badge IDs to image filenames in /public/badges/
const BADGE_IMAGES: Record<string, string> = {
  "first-steps": "first_steps.png",
  "quick-learner": "quick_learner.png",
  "module-master": "module_master.png",
  "double-down": "double_down.png",
  "property-scholar": "property_scholar.png",
  "century": "century.png",
  "xp-hunter": "xp_hunter.png",
  "xp-legend": "xp_legend.png",
  "on-fire": "on_fire.png",
  "week-warrior": "week_warrior.png",
  "unstoppable": "unstoppable.png",
  "perfectionist": "perfectionist.png",
  "flawless": "flawless.png",
  "informed-buyer": "informed_buyer.png",
  "property-analyst": "property_analyst.png",
  "portfolio-strategist": "portfolio_strategist.png",
};

const TIER_STYLES = {
  bronze: {
    ring: "ring-amber-400/60",
    shadow: "shadow-[0_0_16px_rgba(217,119,6,0.35)]",
    shimmer: "from-amber-300/0 via-amber-200/50 to-amber-300/0",
    label: "text-amber-700 bg-amber-100",
    cardBg: "linear-gradient(135deg, #ffedd5, #fed7aa, #fdba74)",
    cardShadow: "0 4px 16px rgba(249,115,22,0.18)",
  },
  silver: {
    ring: "ring-slate-300/60",
    shadow: "shadow-[0_0_16px_rgba(148,163,184,0.4)]",
    shimmer: "from-slate-200/0 via-white/50 to-slate-200/0",
    label: "text-slate-600 bg-slate-100",
    cardBg: "linear-gradient(135deg, #f1f5f9, #e2e8f0, #f8fafc)",
    cardShadow: "0 4px 16px rgba(148,163,184,0.2)",
  },
  gold: {
    ring: "ring-yellow-400/60",
    shadow: "shadow-[0_0_20px_rgba(234,179,8,0.45)]",
    shimmer: "from-yellow-200/0 via-white/60 to-yellow-200/0",
    label: "text-yellow-700 bg-yellow-100",
    cardBg: "linear-gradient(135deg, #fef9c3, #fef08a, #fde68a)",
    cardShadow: "0 4px 20px rgba(234,179,8,0.25)",
  },
  diamond: {
    ring: "ring-cyan-400/60",
    shadow: "shadow-[0_0_24px_rgba(6,182,212,0.45)]",
    shimmer: "from-cyan-200/0 via-white/70 to-cyan-200/0",
    label: "text-cyan-700 bg-cyan-100",
    cardBg: "linear-gradient(135deg, #ecfeff, #cffafe, #e0f2fe)",
    cardShadow: "0 4px 20px rgba(6,182,212,0.2)",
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
  const sizeClasses = { sm: "w-14 h-14", md: "w-18 h-18", lg: "w-24 h-24" };
  const imgSizes = { sm: 56, md: 72, lg: 96 };
  const tier = TIER_STYLES[badge.tier];
  const imgFile = BADGE_IMAGES[badge.id];

  return (
    <motion.div
      initial={shouldAnimate ? { scale: 0, rotate: -180 } : false}
      animate={shouldAnimate ? { scale: 1, rotate: 0 } : undefined}
      transition={shouldAnimate ? { type: "spring", stiffness: 150, damping: 12 } : undefined}
      className="relative"
    >
      <div
        className={`
          ${sizeClasses[size]} rounded-2xl relative overflow-hidden
          ${unlocked
            ? `${tier.ring} ring-2 ring-offset-2 ${tier.shadow}`
            : "ring-2 ring-slate-200 ring-offset-2"
          }
        `}
      >
        {/* Shimmer effect for unlocked */}
        {unlocked && (
          <motion.div
            animate={{ x: [-80, 80] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className={`absolute inset-y-0 w-10 bg-gradient-to-r ${tier.shimmer} skew-x-[-20deg] z-20`}
          />
        )}

        {/* Badge image */}
        {imgFile ? (
          <Image
            src={`/badges/${imgFile}`}
            alt={badge.name}
            width={imgSizes[size]}
            height={imgSizes[size]}
            className={`w-full h-full object-cover ${unlocked ? "" : "grayscale opacity-40"}`}
          />
        ) : (
          /* Fallback for missing images */
          <div className={`w-full h-full flex items-center justify-center ${unlocked ? "bg-gradient-to-br from-slate-700 to-slate-900" : "bg-slate-200"}`}>
            <span className={`text-2xl ${unlocked ? "" : "grayscale opacity-30"}`}>{badge.icon}</span>
          </div>
        )}
      </div>

      {/* Lock overlay */}
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/20">
          <div className="w-6 h-6 rounded-full bg-slate-300/80 flex items-center justify-center">
            <Lock weight="bold" className="w-3.5 h-3.5 text-slate-500" />
          </div>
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
          ? "border-transparent"
          : "border-border/50 bg-muted/50 opacity-60"
      }`}
      style={unlocked ? { background: tier.cardBg, boxShadow: tier.cardShadow } : undefined}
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
