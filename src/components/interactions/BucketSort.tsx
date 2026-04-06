"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { BucketSortQuestion } from "@/lib/types";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

const BIN_THEMES = [
  {
    label: "text-teal-700",
    labelBg: "bg-teal-100",
    labelBorder: "border-teal-200",
    bin: "bg-teal-50/60 border-teal-200/80",
    binGlow: "shadow-teal-200/50",
    item: "bg-white border-teal-200/60 text-navy",
    dot: "bg-teal-400",
    particle: ["#0D9488", "#14B8A6", "#5EEAD4"],
    arrow: "bg-teal-100 border-teal-300 text-teal-700",
  },
  {
    label: "text-violet-700",
    labelBg: "bg-violet-100",
    labelBorder: "border-violet-200",
    bin: "bg-violet-50/60 border-violet-200/80",
    binGlow: "shadow-violet-200/50",
    item: "bg-white border-violet-200/60 text-navy",
    dot: "bg-violet-400",
    particle: ["#7C3AED", "#8B5CF6", "#A78BFA"],
    arrow: "bg-violet-100 border-violet-300 text-violet-700",
  },
];

export default function BucketSort({
  question,
  onAnswer,
}: {
  question: BucketSortQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [placements, setPlacements] = useState<number[]>(
    question.items.map(() => -1)
  );
  const [submitted, setSubmitted] = useState(false);
  const [showBurst, setShowBurst] = useState<number | null>(null);
  const [lastDropped, setLastDropped] = useState<{ bucket: number; key: number } | null>(null);
  const dragX = useMotionValue(0);

  const unplacedIndices = question.items
    .map((_, idx) => idx)
    .filter((i) => placements[i] === -1);

  const currentItem = unplacedIndices.length > 0 ? unplacedIndices[0] : null;
  const allPlaced = placements.every((p) => p !== -1);
  const placedCount = placements.filter((p) => p !== -1).length;

  const correctCount = submitted
    ? placements.filter((p, i) => p === question.items[i].correctBucket).length
    : 0;
  const allCorrect = correctCount === question.items.length;

  const placeItem = useCallback(
    (bucketIdx: number) => {
      if (submitted || currentItem === null) return;
      setPlacements((prev) => {
        const next = [...prev];
        next[currentItem] = bucketIdx;
        return next;
      });
      setShowBurst(bucketIdx);
      setLastDropped({ bucket: bucketIdx, key: Date.now() });
      setTimeout(() => setShowBurst(null), 700);
      dragX.set(0);
    },
    [submitted, currentItem, dragX]
  );

  function handleDragEnd() {
    const x = dragX.get();
    if (x < -70) placeItem(0);
    else if (x > 70) placeItem(1);
    dragX.set(0);
  }

  const bucketItems = (bucketIdx: number) =>
    question.items
      .map((item, idx) => ({ ...item, idx }))
      .filter((_, i) => placements[i] === bucketIdx);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.instruction}
      </h2>

      {/* Progress dots */}
      <div className="flex justify-center gap-2">
        {question.items.map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: i === currentItem ? 1.5 : 1 }}
            className={`w-2 h-2 rounded-full transition-colors ${
              placements[i] !== -1
                ? submitted
                  ? placements[i] === question.items[i].correctBucket
                    ? "bg-emerald-400"
                    : "bg-rose-400"
                  : placements[i] === 0
                  ? BIN_THEMES[0].dot
                  : BIN_THEMES[1].dot
                : i === currentItem
                ? "bg-navy/40"
                : "bg-navy/10"
            }`}
          />
        ))}
      </div>

      {/* Scene */}
      <div
        className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-white via-stone-50 to-stone-100"
        style={{ height: 420 }}
      >
        {/* Subtle background pattern — radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,1)_0%,transparent_70%)]" />

        {/* ─── Top: Card + Tap Buttons ─── */}
        {currentItem !== null && !submitted && (
          <div className="absolute top-5 left-0 right-0 z-20 flex items-center justify-center gap-3 px-4">
            {/* Left tap button */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => placeItem(0)}
              className={`focus:outline-none shrink-0 w-12 h-12 rounded-full border-2 flex flex-col items-center justify-center shadow-md backdrop-blur-sm ${BIN_THEMES[0].arrow}`}
            >
              <span className="text-lg font-bold leading-none">←</span>
              <span className="text-[7px] font-bold leading-none mt-0.5 opacity-70 max-w-[40px] truncate">
                {question.buckets[0].split(" ")[0]}
              </span>
            </motion.button>

            {/* Draggable card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                style={{ x: dragX }}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, scale: 0.5, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.3, y: 60, rotate: Math.random() > 0.5 ? 6 : -6 }}
                transition={SPRING.snappy}
                whileDrag={{
                  scale: 1.06,
                  boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
                }}
                className="cursor-grab active:cursor-grabbing select-none flex-1 max-w-[220px]"
              >
                <div className="bg-white rounded-2xl border-2 border-border shadow-xl px-5 py-4 text-center">
                  <div className="text-[9px] font-bold text-text-secondary/40 uppercase tracking-wider mb-1.5">
                    {placedCount + 1} / {question.items.length}
                  </div>
                  <p className="text-sm font-bold text-navy leading-snug">
                    {question.items[currentItem].label}
                  </p>
                  <div className="mt-2 text-[9px] text-text-secondary/30 font-bold">
                    drag or tap arrows
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right tap button */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => placeItem(1)}
              className={`focus:outline-none shrink-0 w-12 h-12 rounded-full border-2 flex flex-col items-center justify-center shadow-md backdrop-blur-sm ${BIN_THEMES[1].arrow}`}
            >
              <span className="text-lg font-bold leading-none">→</span>
              <span className="text-[7px] font-bold leading-none mt-0.5 opacity-70 max-w-[40px] truncate">
                {question.buckets[1].split(" ")[0]}
              </span>
            </motion.button>
          </div>
        )}

        {/* "All sorted" state when no current item and not submitted */}
        {currentItem === null && !submitted && (
          <div className="absolute top-8 left-0 right-0 z-20 text-center">
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-bold text-navy/60"
            >
              All items sorted — check your answer below
            </motion.p>
          </div>
        )}

        {/* ─── Divider line ─── */}
        <div className="absolute top-[38%] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-border to-transparent z-10" />

        {/* ─── Bottom: Two Bins ─── */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex gap-3" style={{ top: "40%" }}>
          {[0, 1].map((bucketIdx) => {
            const theme = BIN_THEMES[bucketIdx];
            const items = bucketItems(bucketIdx);
            const isReceiving = showBurst === bucketIdx;

            return (
              <div key={bucketIdx} className="flex-1 flex flex-col min-w-0">
                {/* Bin label */}
                <div className="text-center mb-1.5 px-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border ${theme.labelBg} ${theme.labelBorder} ${theme.label}`}
                  >
                    {question.buckets[bucketIdx]}
                  </span>
                </div>

                {/* Bin container */}
                <motion.div
                  animate={{
                    boxShadow: isReceiving
                      ? `0 0 24px 4px ${bucketIdx === 0 ? "rgba(13,148,136,0.25)" : "rgba(124,58,237,0.25)"}`
                      : "0 1px 3px rgba(0,0,0,0.06)",
                  }}
                  transition={{ duration: 0.4 }}
                  className={`flex-1 rounded-2xl border-2 border-dashed p-2 space-y-1.5 overflow-y-auto relative ${theme.bin}`}
                >
                  {/* Empty state hint */}
                  {items.length === 0 && !submitted && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-[10px] text-text-secondary/30 font-semibold">
                        Drop items here
                      </p>
                    </div>
                  )}

                  {/* Particle burst on drop */}
                  {lastDropped && lastDropped.bucket === bucketIdx && (
                    <ParticleBurst
                      key={lastDropped.key}
                      count={8}
                      colors={theme.particle}
                      originX="50%"
                      originY="20%"
                      spread={50}
                    />
                  )}

                  {/* Placed items */}
                  <AnimatePresence>
                    {items.map((item) => {
                      const ok =
                        submitted &&
                        placements[item.idx] === question.items[item.idx].correctBucket;
                      const bad = submitted && !ok;
                      return (
                        <motion.div
                          key={item.idx}
                          initial={{ opacity: 0, scale: 0.3, y: -40 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={SPRING.bouncy}
                          className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold shadow-sm ${
                            ok
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : bad
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : theme.item
                          }`}
                        >
                          {submitted && (
                            <span className="mr-1 text-[10px]">
                              {ok ? "✓" : "✗"}
                            </span>
                          )}
                          {item.label}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-5 rounded-2xl text-sm ${
            allCorrect
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          <p className="font-bold text-base mb-1">
            {allCorrect
              ? "🎯 Perfect sort!"
              : `${correctCount}/${question.items.length} correct`}
          </p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      {allPlaced && (
        <Button
          onClick={
            submitted ? () => onAnswer(allCorrect) : () => setSubmitted(true)
          }
          className="w-full"
        >
          {submitted ? "Continue" : "Check Answer"}
        </Button>
      )}
    </div>
  );
}
