"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { BucketSortQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";

const ISLAND_STYLES = [
  {
    text: "text-teal-800",
    pillBg: "bg-teal-100/90",
    pillBorder: "border-teal-300",
    itemBg: "bg-white/90 border-teal-200/60",
    glow: "bg-teal-300",
    particle: "bg-teal-400",
    ground: "fill-emerald-400",
    groundDark: "fill-emerald-500",
    sand: "fill-amber-200",
    tree: "bg-emerald-600",
    treeTrunk: "bg-amber-700",
  },
  {
    text: "text-violet-800",
    pillBg: "bg-violet-100/90",
    pillBorder: "border-violet-300",
    itemBg: "bg-white/90 border-violet-200/60",
    glow: "bg-violet-300",
    particle: "bg-violet-400",
    ground: "fill-purple-300",
    groundDark: "fill-violet-400",
    sand: "fill-amber-200",
    tree: "bg-violet-500",
    treeTrunk: "bg-amber-700",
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
                  ? "bg-teal-400"
                  : "bg-violet-400"
                : i === currentItem
                ? "bg-navy/40"
                : "bg-navy/10"
            }`}
          />
        ))}
      </div>

      {/* Scene */}
      <div className="relative rounded-3xl overflow-hidden" style={{ height: 400 }}>
        {/* Sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-blue-200" />

        {/* Clouds */}
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute top-6 left-[10%] w-20 h-6 bg-white/60 rounded-full blur-sm"
        />
        <motion.div
          animate={{ x: [0, -15, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-14 right-[15%] w-14 h-4 bg-white/40 rounded-full blur-sm"
        />

        {/* Water */}
        <div className="absolute bottom-0 left-0 right-0 h-[42%]">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-300/80 to-blue-500/90" />
          <svg className="absolute top-0 left-0 w-full h-6" viewBox="0 0 400 12" preserveAspectRatio="none">
            <path
              d="M0,6 C50,3 100,9 150,6 C200,3 250,9 300,6 C350,3 400,9 400,6 L400,12 L0,12 Z"
              fill="rgba(147,197,253,0.5)"
            />
          </svg>
        </div>

        {/* Left Island */}
        <div className="absolute bottom-[28%] left-0 w-[44%]">
          <svg viewBox="0 0 200 50" className="w-full" preserveAspectRatio="none">
            <ellipse cx="100" cy="35" rx="90" ry="15" className={ISLAND_STYLES[0].sand} />
            <ellipse cx="100" cy="33" rx="85" ry="12" className={ISLAND_STYLES[0].groundDark} />
            <ellipse cx="100" cy="31" rx="80" ry="9" className={ISLAND_STYLES[0].ground} />
          </svg>
          <div className="absolute bottom-[55%] left-[28%]">
            <div className={`w-1.5 h-5 ${ISLAND_STYLES[0].treeTrunk} rounded-sm mx-auto`} />
            <div className={`w-7 h-7 ${ISLAND_STYLES[0].tree} rounded-full -mt-2 mx-auto`} />
          </div>
          <div className="absolute bottom-[60%] left-[58%]">
            <div className={`w-1 h-4 ${ISLAND_STYLES[0].treeTrunk} rounded-sm mx-auto`} />
            <div className={`w-5 h-5 ${ISLAND_STYLES[0].tree} rounded-full -mt-1.5 mx-auto opacity-80`} />
          </div>

          {/* Island glow */}
          <motion.div
            animate={{ opacity: showBurst === 0 ? 0.5 : 0 }}
            transition={{ duration: 0.4 }}
            className={`absolute inset-0 ${ISLAND_STYLES[0].glow} blur-2xl rounded-full pointer-events-none`}
          />
        </div>

        {/* Right Island */}
        <div className="absolute bottom-[28%] right-0 w-[44%]">
          <svg viewBox="0 0 200 50" className="w-full" preserveAspectRatio="none">
            <ellipse cx="100" cy="35" rx="90" ry="15" className={ISLAND_STYLES[1].sand} />
            <ellipse cx="100" cy="33" rx="85" ry="12" className={ISLAND_STYLES[1].groundDark} />
            <ellipse cx="100" cy="31" rx="80" ry="9" className={ISLAND_STYLES[1].ground} />
          </svg>
          <div className="absolute bottom-[55%] right-[28%]">
            <div className={`w-1.5 h-5 ${ISLAND_STYLES[1].treeTrunk} rounded-sm mx-auto`} />
            <div className={`w-7 h-7 ${ISLAND_STYLES[1].tree} rounded-full -mt-2 mx-auto`} />
          </div>
          <div className="absolute bottom-[60%] right-[55%]">
            <div className={`w-1 h-4 ${ISLAND_STYLES[1].treeTrunk} rounded-sm mx-auto`} />
            <div className={`w-5 h-5 ${ISLAND_STYLES[1].tree} rounded-full -mt-1.5 mx-auto opacity-80`} />
          </div>

          <motion.div
            animate={{ opacity: showBurst === 1 ? 0.5 : 0 }}
            transition={{ duration: 0.4 }}
            className={`absolute inset-0 ${ISLAND_STYLES[1].glow} blur-2xl rounded-full pointer-events-none`}
          />
        </div>

        {/* Bucket labels above islands */}
        <div className="absolute bottom-[52%] left-[3%] w-[38%] text-center z-10">
          <div className={`inline-block px-3 py-1 rounded-full ${ISLAND_STYLES[0].pillBg} border ${ISLAND_STYLES[0].pillBorder} shadow-lg`}>
            <span className={`text-[10px] font-extrabold uppercase tracking-widest ${ISLAND_STYLES[0].text}`}>
              {question.buckets[0]}
            </span>
          </div>
        </div>
        <div className="absolute bottom-[52%] right-[3%] w-[38%] text-center z-10">
          <div className={`inline-block px-3 py-1 rounded-full ${ISLAND_STYLES[1].pillBg} border ${ISLAND_STYLES[1].pillBorder} shadow-lg`}>
            <span className={`text-[10px] font-extrabold uppercase tracking-widest ${ISLAND_STYLES[1].text}`}>
              {question.buckets[1]}
            </span>
          </div>
        </div>

        {/* Placed items on islands */}
        <div className="absolute bottom-[30%] left-[2%] w-[40%] z-10 space-y-1 px-1">
          <AnimatePresence>
            {bucketItems(0).map((item) => {
              const ok = submitted && placements[item.idx] === question.items[item.idx].correctBucket;
              const bad = submitted && !ok;
              return (
                <motion.div
                  key={item.idx}
                  initial={{ opacity: 0, scale: 0.3, y: -30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold shadow-sm ${
                    ok ? "bg-emerald-100 border-emerald-300 text-emerald-800"
                    : bad ? "bg-rose-100 border-rose-300 text-rose-800"
                    : ISLAND_STYLES[0].itemBg + " text-navy"
                  }`}
                >
                  {submitted && <span className="mr-0.5">{ok ? "✓" : "✗"}</span>}
                  {item.label}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <div className="absolute bottom-[30%] right-[2%] w-[40%] z-10 space-y-1 px-1">
          <AnimatePresence>
            {bucketItems(1).map((item) => {
              const ok = submitted && placements[item.idx] === question.items[item.idx].correctBucket;
              const bad = submitted && !ok;
              return (
                <motion.div
                  key={item.idx}
                  initial={{ opacity: 0, scale: 0.3, y: -30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold shadow-sm ${
                    ok ? "bg-emerald-100 border-emerald-300 text-emerald-800"
                    : bad ? "bg-rose-100 border-rose-300 text-rose-800"
                    : ISLAND_STYLES[1].itemBg + " text-navy"
                  }`}
                >
                  {submitted && <span className="mr-0.5">{ok ? "✓" : "✗"}</span>}
                  {item.label}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Center card */}
        <div className="absolute top-[6%] left-1/2 -translate-x-1/2 z-20">
          <AnimatePresence mode="wait">
            {currentItem !== null && !submitted && (
              <motion.div
                key={currentItem}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                style={{ x: dragX }}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, scale: 0.5, y: -30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                whileDrag={{ scale: 1.08 }}
                className="cursor-grab active:cursor-grabbing select-none"
              >
                <div className="bg-white rounded-2xl border-2 border-border shadow-2xl px-5 py-4 min-w-[150px] max-w-[190px] text-center">
                  <div className="text-[9px] font-bold text-text-secondary/40 uppercase tracking-wider mb-1">
                    {placedCount + 1} / {question.items.length}
                  </div>
                  <p className="text-sm font-bold text-navy leading-snug">
                    {question.items[currentItem].label}
                  </p>
                  <div className="flex justify-between mt-2 text-[9px] text-text-secondary/30 font-bold">
                    <motion.span animate={{ x: [-1, -4, -1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                      ← {question.buckets[0]}
                    </motion.span>
                    <motion.span animate={{ x: [1, 4, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                      {question.buckets[1]} →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tap buttons */}
          {currentItem !== null && !submitted && (
            <div className="flex justify-center gap-4 mt-3">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => placeItem(0)}
                className="focus:outline-none w-10 h-10 rounded-full bg-teal-100 border-2 border-teal-300 flex items-center justify-center shadow-md text-teal-700 font-bold text-sm hover:bg-teal-200"
              >
                ←
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => placeItem(1)}
                className="focus:outline-none w-10 h-10 rounded-full bg-violet-100 border-2 border-violet-300 flex items-center justify-center shadow-md text-violet-700 font-bold text-sm hover:bg-violet-200"
              >
                →
              </motion.button>
            </div>
          )}
        </div>

        {/* Burst particles */}
        <AnimatePresence>
          {showBurst !== null && (
            <div
              className={`absolute z-20 pointer-events-none ${
                showBurst === 0 ? "left-[20%]" : "right-[20%]"
              }`}
              style={{ top: "38%" }}
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    scale: 0,
                    x: (Math.random() - 0.5) * 80,
                    y: -15 - Math.random() * 60,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`absolute w-2 h-2 rounded-full ${
                    showBurst === 0 ? ISLAND_STYLES[0].particle : ISLAND_STYLES[1].particle
                  }`}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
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
            {allCorrect ? "🎯 Perfect sort!" : `${correctCount}/${question.items.length} correct`}
          </p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      {allPlaced && (
        <Button
          onClick={submitted ? () => onAnswer(allCorrect) : () => setSubmitted(true)}
          className="w-full"
        >
          {submitted ? "Continue" : "Check Answer"}
        </Button>
      )}
    </div>
  );
}
