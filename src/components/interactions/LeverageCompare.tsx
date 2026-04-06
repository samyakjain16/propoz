"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LeverageCompareQuestion } from "@/lib/types";
import { SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`;
  return `$${n.toLocaleString()}`;
}

export default function LeverageCompare({
  question,
  onAnswer,
}: {
  question: LeverageCompareQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [growthRate, setGrowthRate] = useState(question.slider.defaultValue);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = selected === question.correctOption;

  // Calculations
  const unlevGain = question.unleveraged.propertyValue * (growthRate / 100);
  const unlevReturn = (unlevGain / question.unleveraged.cashInvested) * 100;

  const levGain = question.leveraged.propertyValue * (growthRate / 100);
  const levReturn = (levGain / question.leveraged.cashInvested) * 100;

  // Bar heights — scale relative to leveraged return (max bar)
  const maxReturn = Math.max(levReturn, 1);
  const unlevBarPct = Math.min((unlevReturn / maxReturn) * 100, 100);
  const levBarPct = 100;

  return (
    <div className="space-y-5">
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>

      {/* Split-screen panels */}
      <div className="grid grid-cols-2 gap-3">
        {/* Unleveraged panel */}
        <div className="rounded-2xl bg-slate-800 p-4 flex flex-col items-center gap-3">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
            {question.unleveraged.label}
          </span>
          <div className="text-center">
            <div className="text-[10px] text-white/30 font-semibold">Property</div>
            <div className="text-sm font-bold text-white tabular-nums">
              {fmt(question.unleveraged.propertyValue)}
            </div>
            <div className="text-[10px] text-white/30 font-semibold mt-1">Your cash</div>
            <div className="text-xs font-bold text-white/70 tabular-nums">
              {fmt(question.unleveraged.cashInvested)}
            </div>
          </div>

          {/* Bar */}
          <div className="w-full flex flex-col items-center gap-1">
            <div className="w-10 bg-white/10 rounded-full overflow-hidden" style={{ height: 80 }}>
              <motion.div
                className="w-full rounded-full bg-slate-400"
                style={{ originY: 1 }}
                animate={{ height: `${unlevBarPct}%` }}
                transition={SPRING.gentle}
              />
            </div>
          </div>

          <div className="text-center">
            <div className="text-[10px] text-white/30 font-semibold">Your return</div>
            <motion.div
              key={Math.round(unlevReturn * 10)}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-2xl font-black tabular-nums text-slate-300"
            >
              {unlevReturn.toFixed(1)}%
            </motion.div>
            <div className="text-[10px] text-white/30">
              gain: {fmt(Math.round(unlevGain))}
            </div>
          </div>
        </div>

        {/* Leveraged panel */}
        <div className="rounded-2xl bg-gradient-to-b from-teal-900 to-slate-900 p-4 flex flex-col items-center gap-3 ring-1 ring-primary/30">
          <span className="text-[10px] font-bold text-primary/70 uppercase tracking-widest">
            {question.leveraged.label}
          </span>
          <div className="text-center">
            <div className="text-[10px] text-white/30 font-semibold">Property</div>
            <div className="text-sm font-bold text-white tabular-nums">
              {fmt(question.leveraged.propertyValue)}
            </div>
            <div className="text-[10px] text-white/30 font-semibold mt-1">Your cash</div>
            <div className="text-xs font-bold text-primary/80 tabular-nums">
              {fmt(question.leveraged.cashInvested)}
            </div>
          </div>

          {/* Bar */}
          <div className="w-full flex flex-col items-center gap-1">
            <div className="w-10 bg-white/10 rounded-full overflow-hidden" style={{ height: 80 }}>
              <motion.div
                className="w-full rounded-full bg-primary"
                style={{ originY: 1 }}
                animate={{ height: `${levBarPct}%` }}
                transition={SPRING.gentle}
              />
            </div>
          </div>

          <div className="text-center">
            <div className="text-[10px] text-white/30 font-semibold">Your return</div>
            <motion.div
              key={Math.round(levReturn * 10)}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-2xl font-black tabular-nums text-primary"
            >
              {levReturn.toFixed(1)}%
            </motion.div>
            <div className="text-[10px] text-white/30">
              gain: {fmt(Math.round(levGain))}
            </div>
          </div>
        </div>
      </div>

      {/* Multiplier callout */}
      <motion.div
        key={question.leveraged.leverageRatio}
        className="text-center py-2 rounded-xl bg-primary/10 border border-primary/20"
      >
        <span className="text-xs font-bold text-primary">
          {question.leveraged.leverageRatio}× leverage — same cash, {question.leveraged.leverageRatio}× the asset
        </span>
      </motion.div>

      {/* Slider */}
      <div className="bg-slate-900 rounded-2xl p-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="font-semibold text-white/60">{question.slider.label}</span>
          <span className="font-bold text-white tabular-nums">{growthRate}%</span>
        </div>
        <input
          type="range"
          min={question.slider.min}
          max={question.slider.max}
          step={question.slider.step}
          value={growthRate}
          onChange={(e) => setGrowthRate(parseFloat(e.target.value))}
          className="w-full h-2 rounded-full appearance-none bg-white/10 accent-primary cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,255,255,0.4)]
            [&::-webkit-slider-thumb]:cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-white/30 mt-1">
          <span>{question.slider.min}%</span>
          <span>{question.slider.max}%</span>
        </div>
      </div>

      {/* Question */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-navy">{question.question}</h3>
        <div className="space-y-2">
          {question.options.map((opt, i) => {
            let cls = "border-border bg-white";
            if (submitted && i === question.correctOption) cls = "border-emerald-400 bg-emerald-50";
            else if (submitted && i === selected) cls = "border-rose-400 bg-rose-50";
            else if (i === selected) cls = "border-primary bg-primary-light";
            return (
              <motion.button
                key={i}
                whileTap={!submitted ? { scale: 0.98 } : undefined}
                onClick={() => !submitted && setSelected(i)}
                disabled={submitted}
                className={`focus:outline-none w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all shadow-sm ${cls}`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>
      </div>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-5 rounded-2xl text-sm ${
            isCorrect
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button
        onClick={
          submitted
            ? () => onAnswer(isCorrect)
            : () => {
                if (selected === null) return;
                setSubmitted(true);
              }
        }
        disabled={selected === null}
        className="w-full"
      >
        {submitted ? "Continue" : "Check Answer"}
      </Button>
    </div>
  );
}
