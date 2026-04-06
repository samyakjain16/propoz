"use client";

import { motion } from "framer-motion";

/**
 * Soft floating gradient orbs for atmospheric depth.
 * Use inside a `relative overflow-hidden` parent.
 */
export default function AmbientOrbs() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Teal orb — top-left */}
      <motion.div
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(13,148,136,0.09) 0%, transparent 65%)",
          filter: "blur(48px)",
        }}
      />
      {/* Gold orb — top-right */}
      <motion.div
        animate={{ x: [0, -36, 0], y: [0, 26, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        className="absolute -top-20 -right-40 w-[440px] h-[440px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 65%)",
          filter: "blur(48px)",
        }}
      />
      {/* Purple orb — bottom-center */}
      <motion.div
        animate={{ x: [0, 18, 0], y: [0, -28, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute -bottom-24 left-1/4 w-[500px] h-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)",
          filter: "blur(48px)",
        }}
      />
    </div>
  );
}
