"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BalanceScaleQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { SPRING } from "@/components/ui/Particles";

export default function BalanceScale({
  question,
  onAnswer,
}: {
  question: BalanceScaleQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [placed, setPlaced] = useState<boolean[]>(question.items.map(() => false));
  const [followUpSelected, setFollowUpSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [phase, setPhase] = useState<"place" | "answer">("place");

  const leftTotal = question.items.reduce(
    (sum, item, i) => (placed[i] && item.side === "left" ? sum + item.value : sum), 0
  );
  const rightTotal = question.items.reduce(
    (sum, item, i) => (placed[i] && item.side === "right" ? sum + item.value : sum), 0
  );

  const diff = leftTotal - rightTotal;
  const tilt = diff === 0 ? 0 : Math.max(-12, Math.min(12, diff / 60));
  const allPlaced = placed.every(Boolean);
  const isCorrect = followUpSelected === question.correctFollowUp;

  const unplacedItems = question.items.map((item, idx) => ({ ...item, idx })).filter((_, i) => !placed[i]);

  function togglePlace(idx: number) {
    if (phase !== "place") return;
    setPlaced((prev) => { const n = [...prev]; n[idx] = !n[idx]; return n; });
  }

  const leftItems = question.items.map((item, idx) => ({ ...item, idx })).filter((item, i) => placed[i] && item.side === "left");
  const rightItems = question.items.map((item, idx) => ({ ...item, idx })).filter((item, i) => placed[i] && item.side === "right");

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {/* Unplaced items as tap-to-place buttons */}
      {phase === "place" && unplacedItems.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center">
          {unplacedItems.map((item) => (
            <motion.button
              key={item.idx}
              layout
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.04, y: -2 }}
              onClick={() => togglePlace(item.idx)}
              className="focus:outline-none px-3 py-2 bg-white border-2 border-border rounded-2xl text-sm font-semibold text-navy shadow-md hover:shadow-lg hover:border-primary transition-all"
            >
              {item.label}
              <span className="ml-2 text-xs text-text-secondary">${item.value.toLocaleString()}</span>
            </motion.button>
          ))}
        </div>
      )}

      {phase === "place" && unplacedItems.length > 0 && (
        <p className="text-center text-xs text-text-secondary">Tap items to place them on the scale</p>
      )}

      {/* Scale — fulcrum + tilting beam with pans */}
      <div className="flex flex-col items-center">
        <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[24px] border-l-transparent border-r-transparent border-b-navy/15" />
        <motion.div
          animate={{ rotate: tilt }}
          transition={{ type: "spring", stiffness: 80, damping: 8, mass: 1.5 }}
          className="w-full max-w-[420px] -mt-1"
          style={{ transformOrigin: "center top" }}
        >
          {/* Beam bar */}
          <div className="h-2.5 bg-gradient-to-r from-teal-400 via-navy/20 to-violet-400 rounded-full mx-6 shadow-inner" />

          {/* Pans — rotate inside the beam so they tilt together */}
          <div className="grid grid-cols-2 gap-3 mt-3 px-1">
            {/* Left pan — Income */}
            <motion.div
              animate={{ rotate: -tilt }}
              transition={{ type: "spring", stiffness: 80, damping: 8, mass: 1.5 }}
              className="bg-gradient-to-b from-teal-50 to-teal-100/50 border-2 border-teal-300/40 rounded-2xl min-h-[90px] p-3 shadow-inner"
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-base">💰</span>
                <span className="text-[9px] font-extrabold text-teal-700 uppercase tracking-widest">{question.leftLabel}</span>
              </div>
              <div className="space-y-1.5">
                <AnimatePresence>
                  {leftItems.map((item) => (
                    <motion.div
                      key={item.idx}
                      initial={{ opacity: 0, y: -20, scale: 0.7 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={SPRING.bouncy}
                      onClick={() => phase === "place" && togglePlace(item.idx)}
                      className="bg-white/80 border border-teal-200 rounded-xl px-2 py-1.5 cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      <div className="text-xs font-semibold text-navy leading-tight">{item.label}</div>
                      <div className="text-[10px] font-bold text-teal-600 tabular-nums">${item.value.toLocaleString()}/mo</div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              {leftTotal > 0 && (
                <div className="mt-2 text-center text-sm font-extrabold text-teal-700 tabular-nums">
                  ${leftTotal.toLocaleString()}/mo
                </div>
              )}
            </motion.div>

            {/* Right pan — Costs */}
            <motion.div
              animate={{ rotate: -tilt }}
              transition={{ type: "spring", stiffness: 80, damping: 8, mass: 1.5 }}
              className="bg-gradient-to-b from-rose-50 to-rose-100/50 border-2 border-rose-300/40 rounded-2xl min-h-[90px] p-3 shadow-inner"
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-base">💸</span>
                <span className="text-[9px] font-extrabold text-rose-700 uppercase tracking-widest">{question.rightLabel}</span>
              </div>
              <div className="space-y-1.5">
                <AnimatePresence>
                  {rightItems.map((item) => (
                    <motion.div
                      key={item.idx}
                      initial={{ opacity: 0, y: -20, scale: 0.7 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={SPRING.bouncy}
                      onClick={() => phase === "place" && togglePlace(item.idx)}
                      className="bg-white/80 border border-rose-200 rounded-xl px-2 py-1.5 cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      <div className="text-xs font-semibold text-navy leading-tight">{item.label}</div>
                      <div className="text-[10px] font-bold text-rose-600 tabular-nums">${item.value.toLocaleString()}/mo</div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              {rightTotal > 0 && (
                <div className="mt-2 text-center text-sm font-extrabold text-rose-700 tabular-nums">
                  ${rightTotal.toLocaleString()}/mo
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {phase === "place" && allPlaced && (
        <Button onClick={() => setPhase("answer")} className="w-full">Continue</Button>
      )}

      {phase === "answer" && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <h3 className="text-lg font-bold text-navy">{question.followUpQuestion}</h3>
          <div className="space-y-2">
            {question.followUpOptions.map((opt, i) => {
              let cls = "border-border bg-white";
              if (submitted && i === question.correctFollowUp) cls = "border-emerald-400 bg-emerald-50";
              else if (submitted && i === followUpSelected) cls = "border-rose-400 bg-rose-50";
              else if (i === followUpSelected) cls = "border-primary bg-primary-light";
              return (
                <motion.button key={i} whileTap={!submitted ? { scale: 0.98 } : undefined} onClick={() => !submitted && setFollowUpSelected(i)} disabled={submitted}
                  className={`focus:outline-none w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all shadow-sm ${cls}`}
                >{opt}</motion.button>
              );
            })}
          </div>

          {submitted && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className={`p-5 rounded-2xl text-sm ${isCorrect ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800" : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"}`}
            ><p className="leading-relaxed">{question.explanation}</p></motion.div>
          )}

          <Button onClick={submitted ? () => onAnswer(isCorrect) : () => { if (followUpSelected === null) return; setSubmitted(true); }} disabled={followUpSelected === null} className="w-full">
            {submitted ? "Continue" : "Check Answer"}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
