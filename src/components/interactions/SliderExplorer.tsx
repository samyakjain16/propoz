"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SliderExplorerQuestion } from "@/lib/types";
import { evalFormula } from "@/lib/evalFormula";
import Button from "@/components/ui/Button";

function fmt(val: number, unit: string, prefix?: string) {
  const abs = Math.abs(val);
  const num = abs >= 1000000 ? `${(abs / 1000000).toFixed(2)}M` : abs >= 1000 ? `${(abs / 1000).toFixed(abs % 1000 === 0 ? 0 : 1)}k` : abs % 1 === 0 ? abs.toString() : abs.toFixed(1);
  return `${val < 0 ? "-" : ""}${prefix || ""}${num}${unit === "%" ? "%" : unit === "years" ? " yrs" : ""}`;
}

export default function SliderExplorer({
  question, onAnswer, onProfile,
}: { question: SliderExplorerQuestion; onAnswer: (correct: boolean) => void; onProfile?: (values: number[]) => void }) {
  const [values, setValues] = useState(question.sliders.map((s) => s.defaultValue));
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const output = useMemo(() => evalFormula(question.formula, values), [values, question.formula]);

  const isPositive = output >= 0;
  const isCorrect = selected === question.correctOption;

  // Gauge needle angle: -90 (far left/loss) to +90 (far right/profit)
  const needleAngle = Math.max(-90, Math.min(90, output / 15));

  return (
    <div className="space-y-5">
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>

      {/* Dashboard */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-3xl p-6 shadow-2xl">
        {/* Gauge */}
        <div className="relative mx-auto" style={{ width: 220, height: 130 }}>
          {/* Gauge arc background */}
          <svg viewBox="0 0 220 130" className="w-full h-full">
            <defs>
              <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            {/* Arc track */}
            <path d="M 20 120 A 90 90 0 0 1 200 120" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="14" strokeLinecap="round" />
            {/* Colored arc */}
            <path d="M 20 120 A 90 90 0 0 1 200 120" fill="none" stroke="url(#gaugeGrad)" strokeWidth="10" strokeLinecap="round" />
            {/* Tick marks */}
            {[-90, -45, 0, 45, 90].map((angle, i) => {
              const r = 90;
              const rad = ((angle - 90) * Math.PI) / 180;
              const x1 = 110 + (r - 12) * Math.cos(rad);
              const y1 = 120 + (r - 12) * Math.sin(rad);
              const x2 = 110 + (r - 20) * Math.cos(rad);
              const y2 = 120 + (r - 20) * Math.sin(rad);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />;
            })}
          </svg>

          {/* Needle */}
          <motion.div
            animate={{ rotate: needleAngle }}
            transition={{ type: "spring", stiffness: 40, damping: 8 }}
            className="absolute bottom-2.5 left-1/2 origin-bottom"
            style={{ width: 3, height: 70, marginLeft: -1.5 }}
          >
            <div className="w-full h-full bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
          </motion.div>

          {/* Center dot */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white shadow-lg" />

          {/* Labels */}
          <div className="absolute bottom-0 left-2 text-[9px] font-bold text-rose-400">LOSS</div>
          <div className="absolute bottom-0 right-2 text-[9px] font-bold text-emerald-400">PROFIT</div>
        </div>

        {/* Output value */}
        <div className="text-center mt-3">
          <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{question.outputLabel}</div>
          <motion.div
            key={Math.round(output)}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            className={`text-4xl font-black tabular-nums ${isPositive ? "text-emerald-400" : "text-rose-400"}`}
          >
            {output < 0 ? "-" : ""}{question.outputUnit === "$" ? "$" : ""}{Math.abs(Math.round(output)).toLocaleString()}{question.outputUnit === "%" ? "%" : ""}
            <span className="text-lg text-white/30">{question.outputUnit === "$" ? "/mo" : ""}</span>
          </motion.div>
        </div>

        {/* Sliders */}
        <div className="mt-6 space-y-5">
          {question.sliders.map((slider, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs mb-2">
                <span className="font-semibold text-white/60">{slider.label}</span>
                <span className="font-bold text-white tabular-nums">{fmt(values[i], slider.unit, slider.prefix)}</span>
              </div>
              <div className="relative">
                <input type="range" min={slider.min} max={slider.max} step={slider.step} value={values[i]}
                  onChange={(e) => { const v = parseFloat(e.target.value); setValues((p) => { const n = [...p]; n[i] = v; return n; }); }}
                  className="w-full h-2 rounded-full appearance-none bg-white/10 accent-primary cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,255,255,0.4)]
                    [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>
              <div className="flex justify-between text-[10px] text-white/30 mt-1">
                <span>{fmt(slider.min, slider.unit, slider.prefix)}</span>
                <span>{fmt(slider.max, slider.unit, slider.prefix)}</span>
              </div>
            </div>
          ))}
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
              <motion.button key={i} whileTap={!submitted ? { scale: 0.98 } : undefined} onClick={() => !submitted && setSelected(i)} disabled={submitted}
                className={`focus:outline-none w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all shadow-sm ${cls}`}
              >{opt}</motion.button>
            );
          })}
        </div>
      </div>

      {submitted && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className={`p-5 rounded-2xl text-sm ${isCorrect ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800" : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"}`}
        ><p className="leading-relaxed">{question.explanation}</p></motion.div>
      )}

      <Button onClick={submitted ? () => onAnswer(isCorrect) : () => { if (selected === null) return; setSubmitted(true); onProfile?.(values); }} disabled={selected === null} className="w-full">
        {submitted ? "Continue" : "Check Answer"}
      </Button>
    </div>
  );
}
