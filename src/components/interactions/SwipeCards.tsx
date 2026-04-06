"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { SwipeCardsQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

const CARD_ICONS: Record<string, string> = {
  leverage: "🏗️", property: "🏠", rental: "💰", tenant: "👤",
  growth: "📈", income: "💵", risk: "⚠️", interest: "📊",
  tax: "📋", sell: "🏷️", save: "💰", pay: "💸",
  credit: "💳", close: "✂️", hecs: "🎓", partner: "👥",
  car: "🚗", buy: "🛒", deposit: "🏦", family: "👨‍👩‍👦",
  cheap: "💡", transport: "🚉", mining: "⛏️", pet: "🐕",
  university: "🎓", condition: "🔧", price: "💲", near: "📍",
  value: "📈", suburb: "🗺️", population: "👥", vacancy: "📭",
  development: "🏗️", median: "📊", first: "🏡", negative: "📉",
  depreciation: "📋", management: "👔", council: "🏛️", landlord: "🛡️",
  mortgage: "🏦", principal: "💳", conveyancer: "📝", stamp: "📜",
  strata: "🏢", loan: "🏦", building: "🔨", carpet: "🪡",
  hot: "🔥", air: "❄️", blinds: "🪟", dishwasher: "🍽️",
  individual: "👤", company: "🏢", trust: "👨‍👩‍👦", smsf: "🏦",
  main: "🏠", special: "💸", dispute: "⚖️", minutes: "📋",
};

function getIcon(label: string): string {
  const lower = label.toLowerCase();
  for (const [key, icon] of Object.entries(CARD_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "📌";
}

export default function SwipeCards({
  question, onAnswer,
}: { question: SwipeCardsQuestion; onAnswer: (correct: boolean) => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState<("left" | "right")[]>([]);
  const [finished, setFinished] = useState(false);
  const [showStamp, setShowStamp] = useState<"left" | "right" | null>(null);
  const [exitDir, setExitDir] = useState<"left" | "right">("right");
  const dragX = useMotionValue(0);

  // Derived transforms for tilt and background color
  const cardRotate = useTransform(dragX, [-200, 0, 200], [-12, 0, 12]);
  const bgLeft = useTransform(dragX, [-150, 0], [0.15, 0]);
  const bgRight = useTransform(dragX, [0, 150], [0, 0.15]);

  const done = currentIdx >= question.cards.length;
  const card = !done ? question.cards[currentIdx] : null;
  const remaining = question.cards.length - currentIdx;

  const correctCount = results.filter((r, i) => r === question.cards[i].correct).length;
  const allCorrect = correctCount === question.cards.length;

  function handleSwipe(direction: "left" | "right") {
    setExitDir(direction);
    setShowStamp(direction);
    setTimeout(() => {
      setResults((prev) => [...prev, direction]);
      setCurrentIdx((i) => i + 1);
      setShowStamp(null);
      dragX.set(0);
    }, 350);
  }

  function handleDragEnd(_: unknown, info: { offset: { x: number }; velocity: { x: number } }) {
    if (Math.abs(info.velocity.x) > 400 || Math.abs(info.offset.x) > 80) {
      handleSwipe(info.offset.x > 0 ? "right" : "left");
    }
    dragX.set(0);
  }

  if (done && !finished) setFinished(true);

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {/* Direction labels */}
      <div className="flex justify-between items-center px-2">
        <motion.div style={{ opacity: useTransform(dragX, [-100, 0], [1, 0.4]) }}
          className="flex items-center gap-2 text-sm font-extrabold text-rose-500">
          <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" weight="bold" />
          </div>
          <span>{question.leftLabel}</span>
        </motion.div>
        <motion.div style={{ opacity: useTransform(dragX, [0, 100], [0.4, 1]) }}
          className="flex items-center gap-2 text-sm font-extrabold text-emerald-500">
          <span>{question.rightLabel}</span>
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
            <ArrowRight className="w-5 h-5" weight="bold" />
          </div>
        </motion.div>
      </div>

      {/* Card stack */}
      <div className="relative rounded-3xl" style={{ minHeight: "11rem" }}>
        {/* Background color shift - own overflow-hidden so rounded corners clip but card can drag freely */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <motion.div className="absolute inset-0 bg-rose-500" style={{ opacity: bgLeft }} />
          <motion.div className="absolute inset-0 bg-emerald-500" style={{ opacity: bgRight }} />
        </div>

        {/* Ghost cards for stack depth */}
        {remaining > 2 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[82%] max-w-sm h-32 bg-white/60 border border-border/30 rounded-3xl rotate-2 translate-y-3 blur-[0.5px]" />
          </div>
        )}
        {remaining > 1 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[88%] max-w-sm h-32 bg-white/80 border border-border/50 rounded-3xl -rotate-1 translate-y-1.5" />
          </div>
        )}

        <div className="relative flex items-center justify-center py-5 px-4">
          <AnimatePresence mode="wait">
            {card && (
              <motion.div
                key={currentIdx}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                style={{ x: dragX, rotate: cardRotate }}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, scale: 0.88, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, x: exitDir === "right" ? 320 : -320, rotate: exitDir === "right" ? 18 : -18, transition: { duration: 0.25, ease: "easeIn" } }}
                transition={SPRING.snappy}
                whileDrag={{ scale: 1.04 }}
                className="w-full max-w-sm cursor-grab active:cursor-grabbing"
              >
                <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-border relative overflow-hidden">
                  {/* Stamp overlay */}
                  <AnimatePresence>
                    {showStamp && (
                      <motion.div
                        initial={{ scale: 2.5, opacity: 0, rotate: -15 }}
                        animate={{ scale: 1, opacity: 0.85 }}
                        transition={SPRING.bouncy}
                        className={`absolute top-4 ${showStamp === "right" ? "right-4" : "left-4"} px-4 py-2 rounded-xl font-black text-sm uppercase tracking-wider z-20 ${
                          showStamp === "right"
                            ? "border-2 border-emerald-500 text-emerald-600 bg-emerald-50"
                            : "border-2 border-rose-500 text-rose-600 bg-rose-50"
                        }`}
                      >
                        {showStamp === "right" ? question.rightLabel : question.leftLabel}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{getIcon(card.label)}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-navy leading-snug">{card.label}</h3>
                      {card.description && (
                        <p className="text-sm text-text-secondary mt-1 leading-relaxed">{card.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tap buttons - outside the card stack so they don't get clipped */}
      {card && !showStamp && (
        <div className="flex justify-center gap-6">
          <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.85 }}
            onClick={() => handleSwipe("left")}
            className="focus:outline-none w-14 h-14 rounded-full bg-white border-2 border-rose-300 flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(244,63,94,0.2)]">
            <ArrowLeft className="w-6 h-6 text-rose-500" weight="bold" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.85 }}
            onClick={() => handleSwipe("right")}
            className="focus:outline-none w-14 h-14 rounded-full bg-white border-2 border-emerald-300 flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <ArrowRight className="w-6 h-6 text-emerald-500" weight="bold" />
          </motion.button>
        </div>
      )}

      {/* Progress dots */}
      <div className="flex justify-center gap-2 pt-4">
        {question.cards.map((c, i) => (
          <motion.div key={i} animate={{ scale: i === currentIdx ? 1.4 : 1 }}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i >= results.length ? (i === currentIdx ? "bg-navy/30" : "bg-navy/10")
              : results[i] === c.correct ? "bg-emerald-400" : "bg-rose-400"
            }`} />
        ))}
      </div>

      {/* Results */}
      {finished && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className={`relative p-5 rounded-2xl text-sm overflow-hidden ${
            allCorrect
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}>
            {allCorrect && <ParticleBurst count={12} colors={["#10b981", "#14b8a6", "#34d399", "#6ee7b7"]} />}
            <p className="font-bold text-base mb-1">{allCorrect ? "🎯 Perfect swipes!" : `${correctCount}/${question.cards.length} correct`}</p>
            <p className="leading-relaxed">{question.explanation}</p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {question.cards.map((c, i) => {
              const wasCorrect = results[i] === c.correct;
              return (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${
                  wasCorrect ? "bg-emerald-50/50 border-emerald-200/60" : "bg-rose-50/50 border-rose-200/60"
                }`}>
                  <span className="text-xl">{getIcon(c.label)}</span>
                  <span className="flex-1 font-medium text-navy">{c.label}</span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    c.correct === "right" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                  }`}>
                    {c.correct === "right" ? question.rightLabel : question.leftLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <Button onClick={() => onAnswer(allCorrect)} className="w-full">Continue</Button>
        </motion.div>
      )}
    </div>
  );
}
