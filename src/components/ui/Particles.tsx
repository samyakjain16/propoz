"use client";

import { motion } from "framer-motion";

/** Reusable particle burst that auto-removes after animation */
export function ParticleBurst({
  count = 8,
  colors,
  originX = "50%",
  originY = "50%",
  spread = 60,
}: {
  count?: number;
  colors: string[];
  originX?: string;
  originY?: string;
  spread?: number;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 40 }}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: 0,
            x: (Math.random() - 0.5) * spread * 2,
            y: -10 - Math.random() * spread,
          }}
          transition={{ duration: 0.6 + Math.random() * 0.3, ease: "easeOut", delay: Math.random() * 0.1 }}
          className="absolute rounded-full"
          style={{
            left: originX,
            top: originY,
            width: 4 + Math.random() * 6,
            height: 4 + Math.random() * 6,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          }}
        />
      ))}
    </div>
  );
}

/** Spring animation presets */
export const SPRING = {
  snappy: { type: "spring" as const, stiffness: 400, damping: 25 },
  bouncy: { type: "spring" as const, stiffness: 300, damping: 12, mass: 1.2 },
  gentle: { type: "spring" as const, stiffness: 150, damping: 15 },
};
