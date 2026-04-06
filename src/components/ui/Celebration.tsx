"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Fire, Medal, Crown } from "@phosphor-icons/react";
import Image from "next/image";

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

type CelebrationEvent =
  | { type: "lesson-complete"; score: number; xp: number; passed: boolean }
  | { type: "level-up"; newLevel: number; levelName: string }
  | { type: "badge-unlock"; badgeName: string; badgeIcon: string; badgeTier: string; badgeId?: string }
  | { type: "streak-milestone"; days: number };

// Simple confetti using DOM elements (no canvas dependency issues)
function DOMConfetti({ active, colors }: { active: boolean; colors: string[] }) {
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; color: string; rotation: number; size: number; delay: number }[]
  >([]);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }
    const p = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 80,
      y: -10,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      size: 6 + Math.random() * 8,
      delay: Math.random() * 0.3,
    }));
    setParticles(p);
  }, [active, colors]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            left: `${p.x}%`,
            top: "-5%",
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            top: "110%",
            rotate: p.rotation + 360 * (Math.random() > 0.5 ? 1 : -1),
            left: `${p.x + (Math.random() - 0.5) * 30}%`,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 1.5,
            delay: p.delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="absolute"
          style={{
            width: p.size,
            height: p.size * (Math.random() > 0.5 ? 1 : 0.6),
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

function CelebrationModal({
  event,
  onDismiss,
}: {
  event: CelebrationEvent;
  onDismiss: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const config = (() => {
    switch (event.type) {
      case "level-up":
        return {
          icon: <Crown weight="fill" className="w-12 h-12 text-white" />,
          bg: "from-violet-500 to-purple-600",
          title: "Level Up!",
          subtitle: event.levelName,
          confettiColors: ["#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe", "#ede9fe"],
        };
      case "badge-unlock":
        return {
          icon: event.badgeId && BADGE_IMAGES[event.badgeId] ? (
            <Image src={`/badges/${BADGE_IMAGES[event.badgeId]}`} alt={event.badgeName} width={80} height={80} className="w-20 h-20 rounded-xl object-cover" />
          ) : (
            <span className="text-5xl">{event.badgeIcon}</span>
          ),
          bg: event.badgeTier === "diamond" ? "from-cyan-400 to-blue-500"
            : event.badgeTier === "gold" ? "from-yellow-400 to-amber-500"
            : event.badgeTier === "silver" ? "from-slate-300 to-slate-400"
            : "from-amber-600 to-amber-700",
          title: "Badge Unlocked!",
          subtitle: event.badgeName,
          confettiColors: ["#f59e0b", "#fbbf24", "#fcd34d", "#fef3c7", "#10b981"],
        };
      case "streak-milestone":
        return {
          icon: <Fire weight="fill" className="w-12 h-12 text-white" />,
          bg: "from-orange-500 to-red-500",
          title: `${event.days}-Day Streak!`,
          subtitle: "You're on fire! Keep going!",
          confettiColors: ["#f97316", "#ef4444", "#f59e0b", "#fbbf24", "#ff6b6b"],
        };
      default:
        return {
          icon: <Trophy weight="fill" className="w-12 h-12 text-white" />,
          bg: "from-primary to-teal-600",
          title: "Great Job!",
          subtitle: "",
          confettiColors: ["#14b8a6", "#0d9488", "#2dd4bf", "#5eead4", "#99f6e4"],
        };
    }
  })();

  return (
    <>
      <DOMConfetti active colors={config.confettiColors} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onDismiss}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Icon with glow */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br ${config.bg} flex items-center justify-center shadow-2xl`}
          >
            {config.icon}
          </motion.div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-black text-white drop-shadow-lg"
          >
            {config.title}
          </motion.h2>

          {config.subtitle && (
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-lg font-semibold text-white/80"
            >
              {config.subtitle}
            </motion.p>
          )}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-sm text-white/50"
          >
            Tap to continue
          </motion.p>
        </motion.div>
      </motion.div>
    </>
  );
}

// ── Celebration Manager ─────────────────────────────────

type CelebrationQueue = CelebrationEvent[];

let globalQueue: CelebrationQueue = [];
let globalListener: (() => void) | null = null;

export function triggerCelebration(event: CelebrationEvent) {
  globalQueue.push(event);
  globalListener?.();
}

export function CelebrationProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<CelebrationEvent | null>(null);

  const processQueue = useCallback(() => {
    if (current) return; // already showing one
    const next = globalQueue.shift();
    if (next) {
      setCurrent(next);
    }
  }, [current]);

  useEffect(() => {
    globalListener = processQueue;
    return () => { globalListener = null; };
  }, [processQueue]);

  // Check queue on mount and after dismiss
  useEffect(() => {
    processQueue();
  }, [processQueue]);

  function handleDismiss() {
    setCurrent(null);
    // Process next in queue after a brief pause
    setTimeout(() => {
      const next = globalQueue.shift();
      if (next) setCurrent(next);
    }, 300);
  }

  return (
    <>
      {children}
      <AnimatePresence>
        {current && (
          <CelebrationModal
            key={current.type + (current.type === "badge-unlock" ? current.badgeName : "")}
            event={current}
            onDismiss={handleDismiss}
          />
        )}
      </AnimatePresence>
    </>
  );
}
