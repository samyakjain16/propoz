"use client";

import { motion } from "framer-motion";

export default function ProgressBar({
  current,
  total,
  className = "",
  gradient,
}: {
  current: number;
  total: number;
  className?: string;
  gradient?: string;
}) {
  const pct = Math.min((current / total) * 100, 100);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: gradient ?? "linear-gradient(90deg, #0d9488, #2DD4BF)" }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        />
      </div>
      <span className="text-sm font-semibold text-text-secondary tabular-nums">
        {current}/{total}
      </span>
    </div>
  );
}
