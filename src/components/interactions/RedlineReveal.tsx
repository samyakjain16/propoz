"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RedlineRevealQuestion } from "@/lib/types";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

export default function RedlineReveal({
  question,
  onAnswer,
}: {
  question: RedlineRevealQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [tapped, setTapped] = useState<Set<string>>(new Set());
  const [counter, setCounter] = useState(question.incomeLine.leaseValue);
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [showBurst, setShowBurst] = useState(false);

  const allRevealed = tapped.size === question.clauses.length;
  const isCorrect = selected === question.correctFollowUp;

  useEffect(() => {
    if (!allRevealed) return;
    const start = question.incomeLine.leaseValue;
    const end = question.incomeLine.realValue;
    const steps = 60;
    const stepMs = 1200 / steps;
    const stepVal = (end - start) / steps;
    let step = 0;
    let current = start;
    const id = setInterval(() => {
      step++;
      current += stepVal;
      setCounter(Math.round(step < steps ? current : end));
      if (step >= steps) clearInterval(id);
    }, stepMs);
    return () => clearInterval(id);
  }, [allRevealed, question.incomeLine.leaseValue, question.incomeLine.realValue]);

  function tapClause(id: string) {
    if (tapped.has(id) || submitted) return;
    setTapped((prev) => new Set([...prev, id]));
  }

  function handleCheck() {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect) {
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 900);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.title}
      </h2>
      <p className="text-xs text-text-secondary font-semibold">
        Tap each highlighted clause to reveal what the incentive deed says.
      </p>

      {/* Document card */}
      <motion.div
        animate={submitted && !isCorrect ? { x: [-4, 4, -4, 0] } : {}}
        transition={SPRING.snappy}
        className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm"
      >
        {/* Doc header */}
        <div className="bg-slate-800 px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">
            Commercial Lease
          </p>
          <p className="font-extrabold text-white text-sm">{question.title}</p>
        </div>

        {/* Clauses */}
        <div className="divide-y divide-slate-100">
          {question.clauses.map((clause) => {
            const revealed = tapped.has(clause.id);
            return (
              <div key={clause.id} className="px-4 py-3">
                <div className="relative">
                  <motion.button
                    onClick={() => tapClause(clause.id)}
                    disabled={revealed || submitted}
                    whileTap={!revealed ? { scale: 0.98 } : {}}
                    className={`w-full text-left ${
                      !revealed ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold text-navy inline-block px-1.5 py-0.5 rounded transition-colors ${
                        !revealed ? "bg-amber-100" : ""
                      }`}
                    >
                      {clause.leaseText}
                    </p>
                  </motion.button>

                  {/* Strikethrough */}
                  {revealed && clause.deedType === "override" && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={SPRING.snappy}
                      className="absolute top-1/2 left-0 h-0.5 bg-rose-500 w-full pointer-events-none"
                      style={{ transformOrigin: "left" }}
                    />
                  )}
                </div>

                <AnimatePresence>
                  {revealed && clause.deedType === "override" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={SPRING.gentle}
                      className="overflow-hidden"
                    >
                      <p className="text-sm font-bold text-rose-600 mt-1.5 pl-3 border-l-2 border-rose-400">
                        Incentive Deed: {clause.deedText}
                      </p>
                    </motion.div>
                  )}
                  {revealed && clause.deedType === "unchanged" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={SPRING.gentle}
                      className="overflow-hidden"
                    >
                      <p className="text-xs text-emerald-600 font-semibold mt-1 pl-3">
                        ✓ No change in deed
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Income line */}
        <div className="px-4 py-3 bg-slate-50 border-t-2 border-slate-200 flex items-center justify-between">
          <p className="text-sm font-bold text-navy">
            {question.incomeLine.label}
          </p>
          <motion.p
            animate={
              allRevealed && counter === question.incomeLine.realValue
                ? { color: "#F43F5E" }
                : { color: "#1E293B" }
            }
            transition={{ duration: 0.4, delay: 1.3 }}
            className="text-lg font-extrabold tabular-nums"
          >
            ${counter.toLocaleString()}
            {question.incomeLine.unit}
          </motion.p>
        </div>
      </motion.div>

      {!allRevealed && (
        <p className="text-center text-xs text-text-secondary/40 font-semibold">
          {tapped.size} / {question.clauses.length} clauses revealed
        </p>
      )}

      {/* MCQ after all revealed */}
      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING.gentle, delay: 1.6 }}
            className="space-y-3 relative"
          >
            {showBurst && (
              <ParticleBurst
                count={10}
                colors={["#10B981", "#F59E0B"]}
                originX="50%"
                originY="0%"
                spread={80}
              />
            )}

            <p className="font-bold text-navy text-sm">
              {question.followUpQuestion}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {question.followUpOptions.map((opt, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => !submitted && setSelected(i)}
                  className={`p-3 rounded-xl border-2 text-sm font-bold text-left transition-colors ${
                    selected === i
                      ? submitted
                        ? i === question.correctFollowUp
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                          : "bg-rose-50 border-rose-400 text-rose-800"
                        : "bg-primary/5 border-primary text-primary"
                      : submitted && i === question.correctFollowUp
                      ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                      : "bg-white border-border text-navy"
                  }`}
                >
                  {opt}
                </motion.button>
              ))}
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl text-sm ${
                  isCorrect
                    ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
                    : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
                }`}
              >
                <p className="font-bold mb-1">
                  {isCorrect ? "✓ Exactly right." : "Not quite."}
                </p>
                <p className="leading-relaxed">{question.explanation}</p>
              </motion.div>
            )}

            {selected !== null && (
              <Button
                onClick={submitted ? () => onAnswer(isCorrect) : handleCheck}
                className="w-full"
              >
                {submitted ? "Continue" : "Check Answer"}
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
