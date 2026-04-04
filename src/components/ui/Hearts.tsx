"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "@phosphor-icons/react";
import { MAX_HEARTS } from "@/lib/types";

export default function Hearts({
  count,
  lostHeart = false,
}: {
  count: number;
  lostHeart?: boolean;
}) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: MAX_HEARTS }).map((_, i) => {
        const filled = i < count;
        const isLost = lostHeart && i === count;

        return (
          <motion.div
            key={i}
            animate={
              isLost
                ? { scale: [1, 1.4, 0], rotate: [0, -15, 30], opacity: [1, 1, 0] }
                : filled
                ? { scale: 1 }
                : { scale: 0.85 }
            }
            transition={isLost ? { duration: 0.5 } : undefined}
          >
            <Heart
              weight={filled ? "fill" : "regular"}
              className={`w-5 h-5 ${
                filled ? "text-rose-500" : "text-rose-200"
              }`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
