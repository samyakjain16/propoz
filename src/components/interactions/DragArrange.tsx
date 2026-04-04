"use client";

import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { DotsSixVertical } from "@phosphor-icons/react";
import { DragArrangeQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

const STEP_EMOJIS = ["🔑", "🔍", "🏠", "🔨", "📝", "🎉", "💰", "📊"];

const STEP_COLORS = [
  "from-teal-400 to-teal-500",
  "from-sky-400 to-sky-500",
  "from-violet-400 to-violet-500",
  "from-amber-400 to-amber-500",
  "from-rose-400 to-rose-500",
  "from-emerald-400 to-emerald-500",
  "from-indigo-400 to-indigo-500",
  "from-orange-400 to-orange-500",
];

export default function DragArrange({
  question, onAnswer,
}: { question: DragArrangeQuestion; onAnswer: (correct: boolean) => void }) {
  const shuffled = useMemo(() => {
    const indices = question.items.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    if (JSON.stringify(indices) === JSON.stringify(question.correctOrder)) {
      [indices[0], indices[1]] = [indices[1], indices[0]];
    }
    return indices;
  }, [question.items, question.correctOrder]);

  const [order, setOrder] = useState<number[]>(shuffled);
  const [submitted, setSubmitted] = useState(false);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isCorrect = JSON.stringify(order) === JSON.stringify(question.correctOrder);
  const correctPositions = submitted
    ? order.filter((itemIdx, pos) => question.correctOrder[pos] === itemIdx).length
    : 0;

  function handleDragOver(targetPosition: number) {
    if (draggingIdx === null || draggingIdx === targetPosition) return;
    setOrder((prev) => {
      const next = [...prev];
      const [moved] = next.splice(draggingIdx, 1);
      next.splice(targetPosition, 0, moved);
      return next;
    });
    setDraggingIdx(targetPosition);
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {!submitted && (
        <div className="flex items-center justify-center gap-2 text-xs text-text-secondary font-medium">
          <DotsSixVertical className="w-4 h-4" weight="bold" />
          <span>Hold and drag to reorder</span>
        </div>
      )}

      {/* Journey path */}
      <div className="relative" ref={containerRef}>
        {/* Vertical road with gradient */}
        <div className="absolute left-[27px] top-6 bottom-6 w-2 rounded-full overflow-hidden z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-navy/5 via-navy/10 to-navy/5" />
          {/* Progress fill (gold) when submitted and correct */}
          {submitted && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(correctPositions / order.length) * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-amber-400 to-emerald-400 rounded-full"
            />
          )}
        </div>

        {/* Dashed center line */}
        <div className="absolute left-[30px] top-6 bottom-6 w-px z-0"
          style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent, transparent 6px, rgba(30,41,59,0.1) 6px, rgba(30,41,59,0.1) 12px)" }}
        />

        <div className="space-y-3 relative z-10">
          {order.map((itemIdx, position) => {
            const color = STEP_COLORS[position % STEP_COLORS.length];
            const stepCorrect = submitted && question.correctOrder[position] === itemIdx;
            const stepWrong = submitted && question.correctOrder[position] !== itemIdx;
            const isDragging = draggingIdx === position;

            return (
              <motion.div
                key={itemIdx}
                layout
                transition={SPRING.snappy}
                onPointerDown={() => !submitted && setDraggingIdx(position)}
                onPointerUp={() => setDraggingIdx(null)}
                onPointerEnter={() => {
                  if (draggingIdx !== null && draggingIdx !== position) handleDragOver(position);
                }}
                className={`flex items-center gap-3 rounded-2xl border-2 pl-2.5 pr-4 py-3 select-none transition-colors ${
                  submitted
                    ? stepCorrect
                      ? "border-emerald-300 bg-emerald-50 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                      : "border-rose-300 bg-rose-50 shadow-[0_0_12px_rgba(244,63,94,0.15)]"
                    : isDragging
                    ? "border-primary bg-primary-light/50 shadow-xl scale-[1.03] cursor-grabbing z-20"
                    : "border-border bg-white shadow-sm hover:shadow-md hover:border-primary/30 cursor-grab"
                }`}
              >
                <div className="flex items-center gap-2">
                  {!submitted && (
                    <div className="w-5 text-navy/20">
                      <DotsSixVertical className="w-5 h-5" weight="bold" />
                    </div>
                  )}
                  <motion.div
                    animate={submitted && stepCorrect ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ delay: position * 0.1 }}
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${
                      submitted ? (stepCorrect ? "from-emerald-400 to-emerald-500" : "from-rose-400 to-rose-500") : color
                    } flex items-center justify-center shrink-0 shadow-lg`}
                  >
                    <span className="text-white font-extrabold text-sm">{position + 1}</span>
                  </motion.div>
                </div>

                <span className="text-xl mr-1">{STEP_EMOJIS[itemIdx % STEP_EMOJIS.length]}</span>
                <span className="flex-1 text-sm font-semibold text-navy leading-snug">{question.items[itemIdx].label}</span>

                {submitted && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING.bouncy, delay: position * 0.08 }}
                    className="text-lg">{stepCorrect ? "✓" : "✗"}</motion.span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {submitted && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className={`relative p-5 rounded-2xl text-sm overflow-hidden ${
            isCorrect
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          {isCorrect && <ParticleBurst count={14} colors={["#f59e0b", "#10b981", "#14b8a6", "#34d399"]} />}
          <p className="font-bold text-base mb-1">{isCorrect ? "🎯 Perfect order!" : `${correctPositions}/${order.length} in the right position`}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button onClick={submitted ? () => onAnswer(isCorrect) : () => setSubmitted(true)} className="w-full">
        {submitted ? "Continue" : "Check Order"}
      </Button>
    </div>
  );
}
