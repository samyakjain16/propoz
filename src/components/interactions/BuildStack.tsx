"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HardHat } from "@phosphor-icons/react";
import { BuildStackQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

const BLOCK_COLORS = [
  { bg: "from-teal-400 to-teal-500", face: "bg-teal-600", top: "bg-teal-300" },
  { bg: "from-violet-400 to-violet-500", face: "bg-violet-600", top: "bg-violet-300" },
  { bg: "from-amber-400 to-amber-500", face: "bg-amber-600", top: "bg-amber-300" },
  { bg: "from-sky-400 to-sky-500", face: "bg-sky-600", top: "bg-sky-300" },
  { bg: "from-rose-400 to-rose-500", face: "bg-rose-600", top: "bg-rose-300" },
  { bg: "from-emerald-400 to-emerald-500", face: "bg-emerald-600", top: "bg-emerald-300" },
  { bg: "from-indigo-400 to-indigo-500", face: "bg-indigo-600", top: "bg-indigo-300" },
  { bg: "from-orange-400 to-orange-500", face: "bg-orange-600", top: "bg-orange-300" },
];

export default function BuildStack({
  question, onAnswer,
}: { question: BuildStackQuestion; onAnswer: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<boolean[]>(question.availableBlocks.map(() => false));
  const [submitted, setSubmitted] = useState(false);
  const [lastToggled, setLastToggled] = useState<number | null>(null);

  const total = question.availableBlocks.reduce((sum, block, i) => selected[i] ? sum + block.value : sum, 0);
  const isCorrect = Math.abs(total - question.correctTotal) <= question.tolerance;
  const selectedBlocks = question.availableBlocks.map((b, i) => ({ ...b, idx: i })).filter((_, i) => selected[i]);

  function toggle(idx: number) {
    if (submitted) return;
    setSelected((p) => { const n = [...p]; n[idx] = !n[idx]; return n; });
    setLastToggled(idx);
    setTimeout(() => setLastToggled(null), 500);
  }

  return (
    <div className="space-y-5">
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>
      <h2 className="text-lg font-extrabold text-navy">{question.instruction}</h2>

      <div className="flex gap-5">
        {/* Visual stack with 3D effect */}
        <div className="w-36 shrink-0">
          <div className="relative bg-gradient-to-b from-slate-100 to-slate-50 border-2 border-slate-200 rounded-2xl h-72 flex flex-col-reverse overflow-hidden shadow-inner">
            {/* Foundation */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-400 to-slate-300 shadow-inner" />

            {/* Ruler marks on left */}
            <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-end">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="h-[12.5%] border-t border-slate-200/60 relative">
                  <div className="absolute right-0 top-0 w-2 h-px bg-slate-300" />
                </div>
              ))}
            </div>

            {/* Construction crane hint */}
            {selectedBlocks.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-2">
                <HardHat className="w-8 h-8 opacity-30" weight="fill" />
                <span className="text-[10px] font-medium text-center px-2">Tap items to build</span>
              </div>
            )}

            {/* 3D Blocks */}
            <AnimatePresence>
              {selectedBlocks.map((block, displayIdx) => {
                const color = BLOCK_COLORS[block.idx % BLOCK_COLORS.length];
                const isNew = lastToggled === block.idx;
                return (
                  <motion.div
                    key={block.idx}
                    initial={{ opacity: 0, y: -80, scaleY: 0.6 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scaleY: isNew ? [0.85, 1.08, 1] : 1,
                      scaleX: isNew ? [1.08, 0.96, 1] : 1,
                    }}
                    exit={{ opacity: 0, y: -30, scale: 0.8 }}
                    transition={SPRING.bouncy}
                    className="relative"
                  >
                    {/* Main face */}
                    <div className={`bg-gradient-to-r ${color.bg} px-2 py-2 border-t border-white/20`}>
                      <div className="text-[9px] font-bold text-white/80 truncate">{block.label}</div>
                      <div className="text-xs font-extrabold text-white tabular-nums">{question.unit}{block.value.toLocaleString()}</div>
                    </div>
                    {/* Right 3D face */}
                    <div className={`absolute right-0 top-0 bottom-0 w-2 ${color.face} opacity-60 skew-y-[-8deg] origin-right`} />
                    {/* Top 3D face */}
                    {displayIdx === selectedBlocks.length - 1 && (
                      <div className={`absolute -top-1 left-0 right-2 h-1.5 ${color.top} opacity-50 skew-x-[-4deg]`} />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Milestone burst */}
            {selectedBlocks.length > 0 && selectedBlocks.length % 3 === 0 && lastToggled !== null && (
              <ParticleBurst count={8} colors={["#f59e0b", "#fbbf24", "#fcd34d"]} originY="30%" />
            )}
          </div>

          {/* Total */}
          <div className="mt-3 text-center">
            <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Total</div>
            <motion.div key={total} initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={SPRING.snappy}
              className={`text-2xl font-black tabular-nums ${submitted ? (isCorrect ? "text-emerald-500" : "text-rose-500") : "text-navy"}`}
            >
              {question.unit}{total.toLocaleString()}
            </motion.div>
          </div>
        </div>

        {/* Available blocks */}
        <div className="flex-1 space-y-2">
          {question.availableBlocks.map((block, i) => {
            const isSelected = selected[i];
            const blockCorrect = submitted && block.included === isSelected;
            const blockWrong = submitted && block.included !== isSelected;
            const color = BLOCK_COLORS[i % BLOCK_COLORS.length];

            return (
              <motion.button key={i}
                whileHover={!submitted ? { scale: 1.02, x: -4 } : undefined}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggle(i)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl border-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                  submitted ? (blockCorrect ? "border-emerald-300 bg-emerald-50 shadow-[0_0_12px_rgba(16,185,129,0.15)]" : "border-rose-300 bg-rose-50 shadow-[0_0_12px_rgba(244,63,94,0.15)]")
                  : isSelected ? "border-primary bg-primary-light shadow-md" : "border-border bg-white hover:border-primary/30 shadow-sm"
                }`}
              >
                <motion.div animate={isSelected ? { rotate: 0 } : { rotate: 0 }}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                    isSelected ? `bg-gradient-to-br ${color.bg}` : "bg-muted"
                  }`}
                >
                  {isSelected
                    ? <Minus className="w-4 h-4 text-white" weight="bold" />
                    : <Plus className="w-4 h-4 text-text-secondary" weight="bold" />
                  }
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-navy truncate">{block.label}</div>
                </div>
                <div className="text-sm font-bold text-navy tabular-nums shrink-0">{question.unit}{block.value.toLocaleString()}</div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {submitted && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className={`relative p-5 rounded-2xl text-sm overflow-hidden ${isCorrect ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800" : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"}`}
        >
          {isCorrect && <ParticleBurst count={14} colors={["#10b981", "#14b8a6", "#34d399", "#6ee7b7"]} />}
          <p className="font-bold text-base mb-1">{isCorrect ? "🎯 Correct!" : `Target: ${question.unit}${question.correctTotal.toLocaleString()}`}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button onClick={submitted ? () => onAnswer(isCorrect) : () => setSubmitted(true)} disabled={total === 0 && !submitted} className="w-full">
        {submitted ? "Continue" : "Check Total"}
      </Button>
    </div>
  );
}
