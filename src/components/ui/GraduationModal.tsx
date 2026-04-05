"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, User, ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { getProgress, saveProgress, dismissGraduationOffer } from "@/lib/progress";
import { UserProgress } from "@/lib/types";
import { ParticleBurst } from "./Particles";

type View = "collect" | "cta" | "confirmed";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GraduationModal({ open, onClose }: Props) {
  const [view, setView] = useState<View>("collect");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [progress, setProgress] = useState<UserProgress | null>(null);

  // Initialise on open
  useEffect(() => {
    if (!open) return;
    const p = getProgress();
    setProgress(p);
    setName(p.name ?? "");
    setPhone(p.phone ?? "");
    const hasContact = !!(p.name?.trim()) && !!(p.phone?.trim());
    setView(hasContact ? "cta" : "collect");
  }, [open]);

  function handleCollectSubmit() {
    if (!name.trim() || !phone.trim()) return;
    const p = getProgress();
    const updated = { ...p, name: name.trim(), phone: phone.trim() };
    saveProgress(updated);
    setProgress(updated);
    setView("cta");
  }

  function handleOptIn() {
    const p = getProgress();
    const updated: UserProgress = {
      ...p,
      name: name.trim() || p.name,
      phone: phone.trim() || p.phone,
      buyerProfile: {
        ...p.buyerProfile,
        graduationOptedIn: true,
        graduationOfferShown: true,
        graduationOfferDate: new Date().toISOString().split("T")[0],
      },
    };
    saveProgress(updated);
    setView("confirmed");
    setTimeout(onClose, 3000);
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

              {/* Dismiss button */}
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center text-text-secondary hover:bg-navy/10 transition-colors focus:outline-none z-10"
              >
                <X className="w-4 h-4" weight="bold" />
              </button>

              {/* Icon + Particle burst */}
              <div className="relative pt-8 pb-2 flex justify-center">
                <ParticleBurst count={16} colors={["#f59e0b", "#fbbf24", "#fcd34d", "#10b981"]} originY="50%" />
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200">
                  <span className="text-4xl">{view === "confirmed" ? "🎉" : "🎓"}</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* ── VIEW: COLLECT ─────────────────────────────── */}
                {view === "collect" && (
                  <motion.div
                    key="collect"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-7 pt-3 space-y-4"
                  >
                    <div className="text-center">
                      <h2 className="text-2xl font-extrabold text-navy">You're Ready.</h2>
                      <p className="text-sm text-text-secondary mt-1">
                        Top 10% of learners reach this milestone.
                      </p>
                    </div>

                    <p className="text-sm text-navy/80 leading-relaxed text-center">
                      Before we connect you with a broker, let us know who you are.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-3 focus-within:border-amber-400 transition-colors">
                        <User className="w-4 h-4 text-text-secondary shrink-0" />
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-3 focus-within:border-amber-400 transition-colors">
                        <Phone className="w-4 h-4 text-text-secondary shrink-0" />
                        <input
                          type="tel"
                          placeholder="Mobile number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleCollectSubmit}
                      disabled={!name.trim() || !phone.trim()}
                      className="focus:outline-none w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" weight="bold" />
                    </motion.button>

                    <button
                      onClick={handleDismiss}
                      className="focus:outline-none w-full text-sm text-text-secondary hover:text-navy transition-colors py-1 text-center"
                    >
                      Maybe later
                    </button>
                  </motion.div>
                )}

                {/* ── VIEW: CTA ─────────────────────────────────── */}
                {view === "cta" && (
                  <motion.div
                    key="cta"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-7 pt-3 space-y-4 text-center"
                  >
                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">You're Ready.</h2>
                      <p className="text-sm text-text-secondary mt-1">
                        Top 10% of learners reach this milestone.
                      </p>
                    </div>

                    <p className="text-sm text-navy/80 leading-relaxed">
                      You've mastered the fundamentals of Australian property investing.
                      Would you like a broker to reach out for a <strong>free 30-minute strategy session</strong>?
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

                    {/* Name preview chip */}
                    {(name || progress?.name) && (
                      <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 text-xs font-semibold text-amber-900">
                        <User className="w-3.5 h-3.5" />
                        {name || progress?.name}
                      </div>
                    )}

                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleOptIn}
                        className="focus:outline-none w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-shadow"
                      >
                        Yes, connect me with a broker
                        <ArrowRight className="w-4 h-4" weight="bold" />
                      </motion.button>

                      <button
                        onClick={handleDismiss}
                        className="focus:outline-none w-full text-sm text-text-secondary hover:text-navy transition-colors py-1"
                      >
                        No thanks, maybe later
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── VIEW: CONFIRMED ───────────────────────────── */}
                {view === "confirmed" && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="px-6 pb-7 pt-3 space-y-4 text-center"
                  >
                    <div className="flex justify-center">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle weight="fill" className="w-7 h-7 text-emerald-500" />
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">You're on the list!</h2>
                      <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                        A licensed Australian broker will be in touch soon.
                        In the meantime, you've unlocked exclusive content.
                      </p>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm font-semibold text-amber-900 flex items-center gap-2 justify-center">
                      <span>🔓</span>
                      Module 13: Your Broker Roadmap — now unlocked!
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
