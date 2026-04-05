"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CalendarBlank } from "@phosphor-icons/react";
import { dismissGraduationOffer } from "@/lib/progress";
import { ParticleBurst } from "./Particles";

// Replace with your actual Calendly / waitlist URL when you have a partner
const BROKER_CTA_URL = "https://calendly.com/your-broker-partner";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GraduationModal({ open, onClose }: Props) {
  function handleOptIn() {
    dismissGraduationOffer(true);
    window.open(BROKER_CTA_URL, "_blank", "noopener");
    onClose();
  }

  function handleDismiss() {
    dismissGraduationOffer(false);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/70 backdrop-blur-sm z-50"
            onClick={handleDismiss}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed inset-x-4 bottom-6 sm:inset-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-md sm:w-full z-50"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Gold accent top bar */}
              <div className="h-1.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

              {/* Particle burst behind icon */}
              <div className="relative pt-8 pb-2 flex justify-center">
                <ParticleBurst count={16} colors={["#f59e0b", "#fbbf24", "#fcd34d", "#10b981"]} originY="50%" />
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200">
                  <span className="text-4xl">🎓</span>
                </div>
              </div>

              {/* Dismiss button */}
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center text-text-secondary hover:bg-navy/10 transition-colors focus:outline-none"
              >
                <X className="w-4 h-4" weight="bold" />
              </button>

              <div className="px-6 pb-7 pt-3 space-y-4 text-center">
                <div>
                  <h2 className="text-2xl font-extrabold text-navy">You're Ready.</h2>
                  <p className="text-sm text-text-secondary mt-1">
                    Top 10% of learners reach this milestone.
                  </p>
                </div>

                <p className="text-sm text-navy/80 leading-relaxed">
                  You've mastered the fundamentals of Australian property investing.
                  Most learners at this stage have questions that a 30-minute strategy
                  session with a senior mortgage broker can answer — for <strong>free</strong>.
                </p>

                {/* Trust signals */}
                <div className="flex justify-center gap-4 text-xs text-text-secondary">
                  <div className="flex items-center gap-1">
                    <span className="text-emerald-500">✓</span> No obligation
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-emerald-500">✓</span> Free 30 min
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-emerald-500">✓</span> AU licensed
                  </div>
                </div>

                {/* Primary CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleOptIn}
                  className="focus:outline-none w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-shadow"
                >
                  <CalendarBlank className="w-5 h-5" weight="bold" />
                  Book a Free Strategy Session
                  <ArrowRight className="w-4 h-4" weight="bold" />
                </motion.button>

                {/* Secondary */}
                <button
                  onClick={handleDismiss}
                  className="focus:outline-none w-full text-sm text-text-secondary hover:text-navy transition-colors py-1"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
