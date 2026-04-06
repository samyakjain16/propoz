"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { EquitySqueezeQuestion } from "@/lib/types";
import { SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

function fmtDollar(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(3)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}k`;
  return `$${Math.round(n).toLocaleString()}`;
}

export default function EquitySqueeze({
  question,
  onAnswer,
}: {
  question: EquitySqueezeQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const depositAmount = question.propertyValue * (question.depositPercent / 100);
  const loanAmount = question.propertyValue - depositAmount;

  const [dropPercent, setDropPercent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const isCorrect = selected === question.correctOption;

  // Derived values
  const valueLost = question.propertyValue * (dropPercent / 100);
  const currentValue = question.propertyValue - valueLost;
  const equityRemaining = Math.max(currentValue - loanAmount, 0);
  const equityLostPct = depositAmount > 0 ? Math.min((valueLost / depositAmount) * 100, 100) : 0;
  const isUnderwater = currentValue < loanAmount;

  // Tank geometry: tank height = 240px
  // loan section occupies a fixed proportion, equity shrinks from top
  const TANK_H = 240;
  const loanProportion = loanAmount / question.propertyValue; // e.g. 0.8
  const loanHeightPx = TANK_H * loanProportion;
  // equity section height = proportional to remaining equity vs original deposit
  const equityFraction = Math.max(equityRemaining / depositAmount, 0);
  const equityHeightPx = (TANK_H * (question.depositPercent / 100)) * equityFraction;

  // Key event marker position on slider (as % of range)
  const sliderRange = question.crashRange.max - question.crashRange.min;
  const keyEventPct = question.keyEvent
    ? ((question.keyEvent.dropPercent - question.crashRange.min) / sliderRange) * 100
    : null;

  // Color transition: teal → amber → rose based on equityLostPct
  const equityColor =
    equityLostPct < 30
      ? "#0D9488"
      : equityLostPct < 60
      ? "#F59E0B"
      : "#F43F5E";

  return (
    <div className="space-y-5">
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>

      {/* Tank visualizer */}
      <div className="flex gap-4 items-start justify-center">
        {/* Tank */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">
            Property Value
          </div>
          <div
            className="relative rounded-2xl overflow-hidden border-2 border-navy/20 bg-slate-100"
            style={{ width: 120, height: TANK_H }}
          >
            {/* Loan section (bottom, fixed) */}
            <div
              className="absolute bottom-0 left-0 right-0 bg-slate-400 flex items-center justify-center"
              style={{ height: loanHeightPx }}
            >
              <div className="text-center px-1">
                <div className="text-[9px] font-bold text-white/60 uppercase">Bank Loan</div>
                <div className="text-xs font-black text-white tabular-nums">
                  {fmtDollar(loanAmount)}
                </div>
                <div className="text-[8px] text-white/40">Fixed</div>
              </div>
            </div>

            {/* Dashed loan boundary line */}
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-white/40 z-10"
              style={{ bottom: loanHeightPx }}
            />

            {/* Equity section (above loan, shrinks as prices fall) */}
            <motion.div
              className="absolute left-0 right-0 flex items-center justify-center"
              style={{
                bottom: loanHeightPx,
                height: equityHeightPx,
                backgroundColor: equityColor,
                transition: "background-color 0.4s ease",
              }}
              animate={{ height: equityHeightPx }}
              transition={SPRING.gentle}
            >
              {equityHeightPx > 20 && (
                <div className="text-center px-1">
                  <div className="text-[9px] font-bold text-white/70 uppercase">Your Equity</div>
                  <div className="text-xs font-black text-white tabular-nums">
                    {fmtDollar(equityRemaining)}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Underwater indicator */}
            {isUnderwater && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center z-20 bg-rose-900/60"
              >
                <div className="text-center">
                  <div className="text-2xl">💸</div>
                  <div className="text-[10px] font-black text-rose-200 uppercase">Underwater</div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Current value label */}
          <motion.div
            key={Math.round(currentValue / 1000)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <div className="text-[10px] text-text-secondary font-semibold">Current value</div>
            <div className="text-sm font-black tabular-nums text-navy">
              {fmtDollar(Math.round(currentValue))}
            </div>
          </motion.div>
        </div>

        {/* Stats panel */}
        <div className="flex-1 space-y-3 pt-6">
          {/* Property drop */}
          <div className="bg-slate-800 rounded-xl p-3 text-center">
            <div className="text-[10px] text-white/40 font-semibold uppercase">Price drop</div>
            <motion.div
              key={Math.round(dropPercent * 10)}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              className="text-2xl font-black tabular-nums text-rose-400"
            >
              -{dropPercent.toFixed(1)}%
            </motion.div>
            <div className="text-[10px] text-white/30">= {fmtDollar(Math.round(valueLost))} lost</div>
          </div>

          {/* Equity remaining */}
          <div className="bg-slate-800 rounded-xl p-3 text-center">
            <div className="text-[10px] text-white/40 font-semibold uppercase">Equity left</div>
            <motion.div
              key={Math.round(equityRemaining)}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-xl font-black tabular-nums"
              style={{ color: equityColor, transition: "color 0.4s ease" }}
            >
              {fmtDollar(Math.round(equityRemaining))}
            </motion.div>
          </div>

          {/* Equity wiped */}
          <div className="bg-slate-800 rounded-xl p-3 text-center">
            <div className="text-[10px] text-white/40 font-semibold uppercase">Deposit wiped</div>
            <motion.div
              key={Math.round(equityLostPct)}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-xl font-black tabular-nums"
              style={{ color: equityLostPct > 50 ? "#F43F5E" : "#F59E0B" }}
            >
              {equityLostPct.toFixed(0)}%
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slider with key event marker */}
      <div className="bg-slate-900 rounded-2xl p-4 space-y-3">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-white/60">Drag to simulate price drop</span>
          <span className="font-bold text-white tabular-nums">{dropPercent.toFixed(1)}%</span>
        </div>

        {/* Slider track with key event marker */}
        <div className="relative" ref={trackRef}>
          {keyEventPct !== null && (
            <div
              className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
              style={{ left: `${keyEventPct}%`, transform: "translate(-50%, -50%)" }}
            >
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
            </div>
          )}
          <input
            type="range"
            min={question.crashRange.min}
            max={question.crashRange.max}
            step={0.1}
            value={dropPercent}
            onChange={(e) => setDropPercent(parseFloat(e.target.value))}
            className="w-full h-2 rounded-full appearance-none bg-white/10 accent-rose-500 cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,255,255,0.4)]
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
        </div>

        {/* Key event hint */}
        {question.keyEvent && (
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            <span className="text-[10px] text-white/40 font-semibold">
              {question.keyEvent.label} = -{question.keyEvent.dropPercent}%
            </span>
            <button
              onClick={() => setDropPercent(question.keyEvent!.dropPercent)}
              className="ml-auto text-[10px] text-amber-400 font-bold hover:text-amber-300 focus:outline-none"
            >
              Jump to it →
            </button>
          </div>
        )}

        <div className="flex justify-between text-[10px] text-white/30">
          <span>{question.crashRange.min}% drop</span>
          <span>{question.crashRange.max}% drop</span>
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
