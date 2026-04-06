"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crosshair, Warning, CheckCircle } from "@phosphor-icons/react";
import { DealScannerQuestion } from "@/lib/types";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

export default function DealScanner({
  question,
  onAnswer,
}: {
  question: DealScannerQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const shuffled = useMemo(
    () => [...question.deals].sort(() => Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [idx, setIdx] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [choice, setChoice] = useState<"risk" | "clean" | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [allDone, setAllDone] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const deal = shuffled[idx];
  const score = results.filter(Boolean).length;
  const passed = score >= question.passMark;

  function handleChoice(c: "risk" | "clean") {
    if (!scanDone || choice !== null) return;
    const correct = (c === "risk") === deal.isRisk;
    setChoice(c);
    setResults((r) => [...r, correct]);
    if (correct) {
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 800);
    }
    setTimeout(() => {
      if (idx + 1 >= shuffled.length) {
        setAllDone(true);
      } else {
        setIdx((i) => i + 1);
        setScanDone(false);
        setChoice(null);
        setShowBurst(false);
      }
    }, 1400);
  }

  if (allDone) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-navy">{question.instruction}</h2>
        <div
          className={`relative p-5 rounded-2xl overflow-hidden text-sm ${
            passed
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          {passed && (
            <ParticleBurst
              count={14}
              colors={["#10B981", "#F59E0B"]}
              originX="50%"
              originY="30%"
              spread={100}
            />
          )}
          <p className="font-bold text-base mb-1">
            {passed
              ? `🎯 ${score}/${shuffled.length} detected!`
              : `${score}/${shuffled.length} — missed some`}
          </p>
          <p className="leading-relaxed">{question.explanation}</p>
        </div>
        <Button onClick={() => onAnswer(passed)} className="w-full">
          Continue
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.instruction}
      </h2>

      {/* Progress */}
      <div className="flex gap-1.5">
        {shuffled.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < results.length
                ? results[i]
                  ? "bg-emerald-400"
                  : "bg-rose-400"
                : i === idx
                ? "bg-primary"
                : "bg-border"
            }`}
          />
        ))}
      </div>

      {/* Deal card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={deal.id}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={SPRING.bouncy}
          className={`relative rounded-2xl border-2 overflow-hidden shadow-sm transition-colors ${
            choice !== null
              ? (choice === "risk") === deal.isRisk
                ? deal.isRisk
                  ? "border-rose-300 bg-rose-50"
                  : "border-emerald-300 bg-emerald-50"
                : "border-slate-200 bg-slate-50"
              : "border-slate-200 bg-white"
          }`}
        >
          {showBurst && (
            <ParticleBurst
              count={10}
              colors={["#10B981", "#F59E0B"]}
              originX="50%"
              originY="30%"
              spread={80}
            />
          )}

          {/* Header */}
          <div className="px-4 pt-4 pb-3 border-b border-slate-100 flex items-start justify-between">
            <div>
              <p className="font-extrabold text-navy text-base">{deal.name}</p>
              <p className="text-xs text-text-secondary mt-0.5">{deal.location}</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-500 font-bold px-2 py-1 rounded-full">
              {idx + 1}/{shuffled.length}
            </span>
          </div>

          {/* Scan zone */}
          <div className="relative px-4 py-4" style={{ minHeight: 130 }}>
            {/* Beam */}
            {scanning && (
              <motion.div
                className="absolute left-0 right-0 pointer-events-none z-10"
                style={{ height: 3 }}
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 1.5, ease: "linear" }}
                onAnimationComplete={() => {
                  setScanning(false);
                  setScanDone(true);
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #0D9488, #14B8A6, #0D9488, transparent)",
                    boxShadow: "0 0 12px 6px rgba(13,148,136,0.35)",
                  }}
                />
              </motion.div>
            )}

            {/* Lease terms */}
            <div className="mb-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary/50 mb-1">
                Lease Terms
              </p>
              <p className="text-sm font-semibold text-navy">{deal.leaseHeadline}</p>
            </div>

            {/* Scan result */}
            <AnimatePresence>
              {scanDone && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={SPRING.gentle}
                  className="border-t border-dashed border-slate-200 pt-3"
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary/50 mb-1">
                    Scan Result
                  </p>
                  <p
                    className={`text-sm font-bold ${
                      deal.hiddenRisk ? "text-rose-600" : "text-emerald-600"
                    }`}
                  >
                    {deal.hiddenRisk ?? "No incentive deed found. Bond confirmed held."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Actions */}
      {!scanDone && !scanning && (
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setScanning(true)}
          className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
        >
          <Crosshair size={18} weight="bold" />
          Scan for Hidden Terms
        </motion.button>
      )}

      {scanning && (
        <div className="w-full py-3.5 rounded-2xl bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            Scanning...
          </motion.span>
        </div>
      )}

      {scanDone && choice === null && (
        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => handleChoice("clean")}
            className="flex-1 py-3.5 rounded-2xl bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <CheckCircle size={18} weight="bold" />
            Clean Deal
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => handleChoice("risk")}
            className="flex-1 py-3.5 rounded-2xl bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <Warning size={18} weight="bold" />
            Red Flag
          </motion.button>
        </div>
      )}

      {choice !== null && (
        <p
          className={`text-center text-sm font-bold py-1 ${
            (choice === "risk") === deal.isRisk ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {(choice === "risk") === deal.isRisk ? "✓ Correct!" : "✗ Missed that one"}
        </p>
      )}
    </div>
  );
}
