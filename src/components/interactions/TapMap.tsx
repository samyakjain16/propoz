"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TapMapQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

// Simplified SVG paths for Australian states (viewBox 0 0 600 550)
const STATE_PATHS: Record<string, { d: string; labelX: number; labelY: number }> = {
  WA: {
    d: "M40,85 L200,85 L200,180 L215,180 L215,420 L200,480 L120,500 L40,460 L30,350 L25,250 L30,150 Z",
    labelX: 115, labelY: 300,
  },
  NT: {
    d: "M200,85 L340,85 L340,230 L280,230 L280,265 L215,265 L215,180 L200,180 Z",
    labelX: 270, labelY: 170,
  },
  SA: {
    d: "M215,265 L280,265 L280,230 L340,230 L340,285 L380,285 L380,430 L340,465 L280,470 L215,420 Z",
    labelX: 295, labelY: 370,
  },
  QLD: {
    d: "M340,85 L520,85 L545,140 L535,200 L510,260 L480,310 L440,340 L400,340 L380,285 L340,285 L340,230 Z",
    labelX: 430, labelY: 200,
  },
  NSW: {
    d: "M380,285 L400,340 L440,340 L480,340 L520,375 L510,420 L470,440 L430,435 L380,430 Z",
    labelX: 445, labelY: 390,
  },
  VIC: {
    d: "M340,465 L380,430 L430,435 L470,440 L480,460 L470,485 L420,495 L370,490 Z",
    labelX: 410, labelY: 468,
  },
  TAS: {
    d: "M420,515 L460,510 L475,530 L460,550 L425,548 L415,535 Z",
    labelX: 445, labelY: 532,
  },
  ACT: {
    d: "M455,415 L470,410 L475,425 L460,430 Z",
    labelX: 465, labelY: 420,
  },
};

const STATE_NAMES: Record<string, string> = {
  WA: "Western Australia", NT: "Northern Territory", SA: "South Australia",
  QLD: "Queensland", NSW: "New South Wales", VIC: "Victoria",
  TAS: "Tasmania", ACT: "ACT",
};

export default function TapMap({
  question,
  onAnswer,
}: {
  question: TapMapQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);

  const multiSelect = question.multiSelect ?? false;
  const correctSet = new Set(question.correctStates);

  function toggleState(stateCode: string) {
    if (submitted) return;
    setTooltip(stateCode);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(stateCode)) {
        next.delete(stateCode);
        setTooltip(null);
      } else {
        if (!multiSelect) next.clear();
        next.add(stateCode);
      }
      return next;
    });
  }

  const allCorrect = submitted &&
    selected.size === correctSet.size &&
    [...selected].every((s) => correctSet.has(s));

  function getStateFill(code: string) {
    if (!submitted) {
      if (selected.has(code)) return "fill-primary/70";
      return "fill-navy/8 hover:fill-navy/15";
    }
    if (selected.has(code) && correctSet.has(code)) return "fill-emerald-400";
    if (selected.has(code) && !correctSet.has(code)) return "fill-rose-400";
    if (!selected.has(code) && correctSet.has(code)) return "fill-amber-300";
    return "fill-navy/8";
  }

  function getStateStroke(code: string) {
    if (!submitted) {
      if (selected.has(code)) return "stroke-primary";
      return "stroke-navy/20";
    }
    if (selected.has(code) && correctSet.has(code)) return "stroke-emerald-500";
    if (selected.has(code) && !correctSet.has(code)) return "stroke-rose-500";
    if (!selected.has(code) && correctSet.has(code)) return "stroke-amber-500 stroke-dasharray-4";
    return "stroke-navy/15";
  }

  // Compute heat-map opacity if values present
  const values = Object.values(question.stateData).map((d) => d.value).filter((v): v is number => v != null);
  const maxVal = values.length > 0 ? Math.max(...values) : 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {multiSelect && !submitted && (
        <p className="text-xs text-text-secondary text-center font-medium">
          Tap multiple states. Selected: {selected.size}
        </p>
      )}

      {/* Map container */}
      <div className="relative bg-gradient-to-b from-sky-50/50 to-teal-50/30 rounded-3xl p-3 shadow-inner border border-border">
        <svg viewBox="10 60 560 510" className="w-full h-auto">
          {/* Water background */}
          <rect x="10" y="60" width="560" height="510" rx="16" fill="none" />

          {Object.entries(STATE_PATHS).map(([code, { d, labelX, labelY }]) => {
            const data = question.stateData[code];
            const isSelected = selected.has(code);
            const heatOpacity = data?.value != null && maxVal > 0 ? 0.15 + (data.value / maxVal) * 0.55 : undefined;

            return (
              <g key={code} onClick={() => toggleState(code)} className="cursor-pointer">
                {/* 3D shadow for selected */}
                {isSelected && !submitted && (
                  <path d={d} fill="rgba(13,148,136,0.15)" transform="translate(2,3)" />
                )}

                <motion.path
                  d={d}
                  className={`${getStateFill(code)} ${getStateStroke(code)} transition-colors duration-200`}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  strokeLinejoin="round"
                  style={heatOpacity != null && !isSelected && !submitted ? { fill: `rgba(13,148,136,${heatOpacity})` } : undefined}
                  whileHover={!submitted ? { scale: 1.02 } : undefined}
                  whileTap={!submitted ? { scale: 0.98 } : undefined}
                />

                {/* Pulse ring when selected */}
                {isSelected && !submitted && (
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="rgba(13,148,136,0.4)"
                    strokeWidth={3}
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: [0.6, 0], strokeWidth: [3, 8] }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                )}

                {/* Result overlays */}
                {submitted && selected.has(code) && correctSet.has(code) && (
                  <text x={labelX} y={labelY + 2} textAnchor="middle" className="fill-white text-[18px] font-bold pointer-events-none">✓</text>
                )}
                {submitted && selected.has(code) && !correctSet.has(code) && (
                  <text x={labelX} y={labelY + 2} textAnchor="middle" className="fill-white text-[18px] font-bold pointer-events-none">✗</text>
                )}

                {/* State label */}
                <text
                  x={labelX}
                  y={submitted && (selected.has(code) || correctSet.has(code)) ? labelY - 12 : labelY}
                  textAnchor="middle"
                  className={`text-[11px] font-extrabold pointer-events-none ${
                    isSelected && !submitted ? "fill-primary" : submitted && correctSet.has(code) ? "fill-emerald-700" : "fill-navy/50"
                  }`}
                >
                  {code}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating tooltip */}
        <AnimatePresence>
          {tooltip && question.stateData[tooltip] && (
            <motion.div
              key={tooltip}
              initial={{ opacity: 0, scale: 0.85, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={SPRING.snappy}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white shadow-xl rounded-xl px-4 py-2.5 border border-border z-10 min-w-[200px] text-center"
            >
              <p className="text-xs font-extrabold text-navy">{STATE_NAMES[tooltip] || tooltip}</p>
              <p className="text-xs text-text-secondary mt-0.5">{question.stateData[tooltip].label}</p>
              {question.stateData[tooltip].value != null && (
                <p className="text-sm font-bold text-primary mt-0.5">${question.stateData[tooltip].value!.toLocaleString()}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative p-5 rounded-2xl text-sm overflow-hidden ${
            allCorrect
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          {allCorrect && <ParticleBurst count={12} colors={["#10B981", "#14b8a6", "#F59E0B"]} />}
          <p className="font-bold mb-1">{allCorrect ? "Correct!" : `The correct answer: ${question.correctStates.join(", ")}`}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button
        onClick={
          submitted
            ? () => onAnswer(allCorrect)
            : () => { if (selected.size === 0) return; setSubmitted(true); }
        }
        disabled={selected.size === 0 && !submitted}
        className="w-full"
      >
        {submitted ? "Continue" : "Check Answer"}
      </Button>
    </div>
  );
}
