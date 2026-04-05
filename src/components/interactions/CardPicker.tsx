"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { CardPickerQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

export default function CardPicker({
  question, onAnswer,
}: { question: CardPickerQuestion; onAnswer: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selected === question.correctIndex;

  return (
    <div className="space-y-5">
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>

      <div className="space-y-4">
        {question.cards.map((card, i) => {
          const isThis = selected === i;
          const isCorrectCard = i === question.correctIndex;

          return (
            <motion.button
              key={i}
              whileHover={!submitted ? { y: -6, scale: 1.02 } : undefined}
              whileTap={!submitted ? { scale: 0.98 } : undefined}
              onClick={() => !submitted && setSelected(i)}
              disabled={submitted}
              transition={SPRING.snappy}
              className={`focus:outline-none relative w-full text-left rounded-3xl border-2 overflow-hidden transition-shadow ${
                submitted && isCorrectCard
                  ? "border-emerald-400 ring-4 ring-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.2)]"
                  : submitted && isThis && !isCorrect
                  ? "border-rose-400 ring-4 ring-rose-100 shadow-[0_0_24px_rgba(244,63,94,0.2)]"
                  : isThis
                  ? "border-primary ring-4 ring-primary/15 shadow-xl"
                  : "border-border shadow-md hover:shadow-xl"
              }`}
            >
              {/* Spinning gradient border for selected */}
              {isThis && !submitted && (
                <div className="absolute inset-0 z-0">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-1 bg-[conic-gradient(from_0deg,#0d9488,#2dd4bf,#0d9488,#5eead4,#0d9488)] rounded-3xl opacity-20"
                  />
                </div>
              )}

              {/* Card image */}
              {card.image && (
                <div className="relative h-40 overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Result badge */}
                  {submitted && isCorrectCard && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={SPRING.bouncy}
                      className="absolute top-3 right-3 w-11 h-11 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                      <CheckCircle weight="fill" className="w-7 h-7 text-white" />
                    </motion.div>
                  )}
                  {submitted && isThis && !isCorrect && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={SPRING.bouncy}
                      className="absolute top-3 right-3 w-11 h-11 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
                      <XCircle weight="fill" className="w-7 h-7 text-white" />
                    </motion.div>
                  )}

                  <div className="absolute bottom-3 left-4">
                    <h3 className="text-lg font-extrabold text-white drop-shadow-lg">{card.title}</h3>
                  </div>
                </div>
              )}

              {/* Stats with comparison bars */}
              <div className={`relative p-4 ${!card.image ? "pt-5" : ""} ${
                submitted && isCorrectCard ? "bg-emerald-50/30" : submitted && isThis ? "bg-rose-50/30" : isThis ? "bg-primary-light/20" : "bg-white"
              }`}>
                {!card.image && (
                  <h3 className="text-lg font-extrabold text-navy mb-3">{card.title}</h3>
                )}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {card.stats.map((stat, si) => (
                    <motion.div key={stat.label}
                      initial={submitted ? { opacity: 0, x: -10 } : false}
                      animate={submitted ? { opacity: 1, x: 0 } : undefined}
                      transition={submitted ? { delay: si * 0.08 } : undefined}
                    >
                      <div className="text-[10px] uppercase font-extrabold text-text-secondary/50 tracking-widest">{stat.label}</div>
                      <div className="text-base font-bold text-navy tabular-nums">{stat.value}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Particles on correct */}
                {submitted && isCorrectCard && (
                  <ParticleBurst count={10} colors={["#10b981", "#34d399", "#6ee7b7", "#a7f3d0"]} spread={40} />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {submitted && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className={`p-5 rounded-2xl text-sm ${isCorrect ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800" : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"}`}
        >
          <p className="font-bold text-base mb-1">{isCorrect ? "🎯 Great choice!" : "Not the best pick"}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button onClick={submitted ? () => onAnswer(isCorrect) : () => { if (selected === null) return; setSubmitted(true); }}
        disabled={selected === null} className="w-full"
      >{submitted ? "Continue" : "Check Answer"}</Button>
    </div>
  );
}
