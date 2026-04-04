"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star } from "@phosphor-icons/react";

export default function XpBadge({
  xp,
  gained,
}: {
  xp: number;
  gained?: number;
}) {
  return (
    <div className="relative flex items-center gap-1.5 bg-gold/10 text-gold-dark px-3 py-1.5 rounded-full font-bold text-sm tabular-nums">
      <Star weight="fill" className="w-4 h-4 text-gold" />
      <span>{xp} XP</span>
      <AnimatePresence>
        {gained && gained > 0 && (
          <motion.span
            key={gained}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute -top-1 right-0 text-gold font-bold text-xs"
          >
            +{gained}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
