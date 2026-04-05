"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MatchPairsQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";

const PAIR_COLORS = [
  { stroke: "#14b8a6", bg: "bg-teal-50", border: "border-teal-400", dot: "bg-teal-500", glow: "shadow-[0_0_12px_rgba(20,184,166,0.3)]" },
  { stroke: "#8b5cf6", bg: "bg-violet-50", border: "border-violet-400", dot: "bg-violet-500", glow: "shadow-[0_0_12px_rgba(139,92,246,0.3)]" },
  { stroke: "#f59e0b", bg: "bg-amber-50", border: "border-amber-400", dot: "bg-amber-500", glow: "shadow-[0_0_12px_rgba(245,158,11,0.3)]" },
  { stroke: "#ec4899", bg: "bg-pink-50", border: "border-pink-400", dot: "bg-pink-500", glow: "shadow-[0_0_12px_rgba(236,72,153,0.3)]" },
  { stroke: "#06b6d4", bg: "bg-cyan-50", border: "border-cyan-400", dot: "bg-cyan-500", glow: "shadow-[0_0_12px_rgba(6,182,212,0.3)]" },
];

const EMOJIS: Record<string, string> = {
  broker: "🏦", mortgage: "🏦", convey: "📜", inspector: "🔍",
  valuer: "📊", offset: "💰", redraw: "🔄", io: "📉",
  pi: "📈", d5: "5️⃣", d10: "🔟", d15: "1️⃣", d20: "2️⃣",
};

function getEmoji(id: string): string {
  for (const [key, emoji] of Object.entries(EMOJIS)) {
    if (id.toLowerCase().includes(key)) return emoji;
  }
  return "📌";
}

/** Generate a wobbly hand-drawn path between two points */
function scribblePath(x1: number, y1: number, x2: number, y2: number, seed: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // Number of control point segments
  const segments = 4;
  const points: [number, number][] = [[x1, y1]];

  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const baseX = x1 + dx * t;
    const baseY = y1 + dy * t;
    // Wobble perpendicular to the line
    const perpX = -dy / dist;
    const perpY = dx / dist;
    const wobble = Math.sin(seed * 7 + i * 2.5) * (8 + dist * 0.03);
    points.push([baseX + perpX * wobble, baseY + perpY * wobble]);
  }
  points.push([x2, y2]);

  // Build smooth curve
  if (points.length < 3) return `M ${x1} ${y1} L ${x2} ${y2}`;

  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const cp1x = points[i][0];
    const cp1y = points[i][1];
    const cp2x = (points[i][0] + points[i + 1][0]) / 2;
    const cp2y = (points[i][1] + points[i + 1][1]) / 2;
    d += ` Q ${cp1x} ${cp1y} ${cp2x} ${cp2y}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

export default function MatchPairs({
  question, onAnswer,
}: { question: MatchPairsQuestion; onAnswer: (correct: boolean) => void }) {
  const [pairs, setPairs] = useState<[string, string][]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [lineCoords, setLineCoords] = useState<{ x1: number; y1: number; x2: number; y2: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rightRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const pairedLeftIds = pairs.map((p) => p[0]);
  const pairedRightIds = pairs.map((p) => p[1]);
  const allPaired = pairs.length === question.leftItems.length;

  // Recalculate line positions
  useEffect(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const coords = pairs.map((pair) => {
      const leftEl = leftRefs.current[pair[0]];
      const rightEl = rightRefs.current[pair[1]];
      if (!leftEl || !rightEl) return { x1: 0, y1: 0, x2: 0, y2: 0 };
      const lr = leftEl.getBoundingClientRect();
      const rr = rightEl.getBoundingClientRect();
      return {
        x1: lr.right - containerRect.left,
        y1: lr.top + lr.height / 2 - containerRect.top,
        x2: rr.left - containerRect.left,
        y2: rr.top + rr.height / 2 - containerRect.top,
      };
    });
    setLineCoords(coords);
  }, [pairs, submitted]);

  function handleLeftClick(id: string) {
    if (submitted || pairedLeftIds.includes(id)) return;
    setSelectedLeft(selectedLeft === id ? null : id);
  }

  function handleRightClick(id: string) {
    if (submitted || pairedRightIds.includes(id) || !selectedLeft) return;
    setPairs((prev) => [...prev, [selectedLeft, id]]);
    setSelectedLeft(null);
  }

  function removePair(leftId: string) {
    if (submitted) return;
    setPairs((prev) => prev.filter((p) => p[0] !== leftId));
  }

  function isCorrectPair(leftId: string, rightId: string) {
    return question.correctPairs.some((p) => p[0] === leftId && p[1] === rightId);
  }

  function getPairIdx(id: string, side: "left" | "right") {
    return pairs.findIndex((p) => p[side === "left" ? 0 : 1] === id);
  }

  const correctCount = submitted ? pairs.filter((p) => isCorrectPair(p[0], p[1])).length : 0;
  const allCorrect = correctCount === question.correctPairs.length;

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {!submitted && !allPaired && (
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-xs text-text-secondary text-center font-medium"
        >
          {selectedLeft ? "Now tap the matching item on the right →" : "← Tap an item on the left to start"}
        </motion.p>
      )}

      {/* Main match area */}
      <div ref={containerRef} className="relative">
        {/* SVG scribble lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ overflow: "visible" }}>
          <defs>
            {PAIR_COLORS.map((c, i) => (
              <filter key={i} id={`glow-${i}`}>
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>
          {lineCoords.map((coord, pairIdx) => {
            if (coord.x1 === 0 && coord.y1 === 0) return null;
            const color = PAIR_COLORS[pairIdx % PAIR_COLORS.length];
            const correct = submitted && isCorrectPair(pairs[pairIdx][0], pairs[pairIdx][1]);
            const wrong = submitted && !isCorrectPair(pairs[pairIdx][0], pairs[pairIdx][1]);
            const strokeColor = wrong ? "#f43f5e" : correct ? "#10b981" : color.stroke;
            const path = scribblePath(coord.x1, coord.y1, coord.x2, coord.y2, pairIdx * 3.7);

            return (
              <g key={pairIdx}>
                {/* Glow layer */}
                <motion.path
                  d={path}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.15"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                {/* Main line */}
                <motion.path
                  d={path}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="none"
                  filter={`url(#glow-${pairIdx % PAIR_COLORS.length})`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                {/* Endpoint dots */}
                <motion.circle
                  cx={coord.x1} cy={coord.y1} r="5"
                  fill={strokeColor}
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                />
                <motion.circle
                  cx={coord.x2} cy={coord.y2} r="5"
                  fill={strokeColor}
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                />
              </g>
            );
          })}

          {/* Active selection pulse */}
          {selectedLeft && leftRefs.current[selectedLeft] && containerRef.current && (() => {
            const el = leftRefs.current[selectedLeft]!;
            const cr = containerRef.current!.getBoundingClientRect();
            const er = el.getBoundingClientRect();
            const cx = er.right - cr.left;
            const cy = er.top + er.height / 2 - cr.top;
            return (
              <motion.circle
                cx={cx} cy={cy} r="8"
                fill="none" stroke="#0D9488" strokeWidth="2"
                initial={{ r: 4, opacity: 1 }}
                animate={{ r: 16, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            );
          })()}
        </svg>

        <div className="grid grid-cols-[1fr_48px_1fr] gap-0 items-start">
          {/* Left column */}
          <div className="space-y-3">
            {question.leftItems.map((item) => {
              const pairIdx = getPairIdx(item.id, "left");
              const isPaired = pairIdx !== -1;
              const isSelected = selectedLeft === item.id;
              const color = isPaired ? PAIR_COLORS[pairIdx % PAIR_COLORS.length] : null;

              let cls = "border-border bg-white shadow-sm";
              if (submitted && isPaired) {
                cls = isCorrectPair(pairs[pairIdx][0], pairs[pairIdx][1])
                  ? "border-emerald-400 bg-emerald-50 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                  : "border-rose-400 bg-rose-50 shadow-[0_0_12px_rgba(244,63,94,0.2)]";
              } else if (isPaired && color) {
                cls = `${color.border} ${color.bg} ${color.glow}`;
              } else if (isSelected) {
                cls = "border-primary bg-primary-light ring-2 ring-primary/20 shadow-[0_0_16px_rgba(13,148,136,0.2)]";
              }

              return (
                <motion.button
                  key={item.id}
                  ref={(el) => { leftRefs.current[item.id] = el; }}
                  whileHover={!submitted && !isPaired ? { scale: 1.03, x: 4 } : undefined}
                  whileTap={!submitted ? { scale: 0.97 } : undefined}
                  onClick={() => isPaired ? removePair(item.id) : handleLeftClick(item.id)}
                  disabled={submitted}
                  className={`focus:outline-none relative w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all ${cls}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getEmoji(item.id)}</span>
                    <span className="leading-snug">{item.label}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Center spacer for lines */}
          <div className="min-h-[200px]" />

          {/* Right column */}
          <div className="space-y-3">
            {question.rightItems.map((item) => {
              const pairIdx = getPairIdx(item.id, "right");
              const isPaired = pairIdx !== -1;
              const color = isPaired ? PAIR_COLORS[pairIdx % PAIR_COLORS.length] : null;

              let cls = "border-border bg-white shadow-sm";
              if (submitted && isPaired) {
                cls = isCorrectPair(pairs[pairIdx][0], pairs[pairIdx][1])
                  ? "border-emerald-400 bg-emerald-50 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                  : "border-rose-400 bg-rose-50 shadow-[0_0_12px_rgba(244,63,94,0.2)]";
              } else if (isPaired && color) {
                cls = `${color.border} ${color.bg} ${color.glow}`;
              } else if (selectedLeft && !isPaired) {
                cls = "border-border bg-white hover:border-primary/50 hover:bg-primary-light/20 hover:shadow-md";
              }

              return (
                <motion.button
                  key={item.id}
                  ref={(el) => { rightRefs.current[item.id] = el; }}
                  whileHover={!submitted && !isPaired && selectedLeft ? { scale: 1.03, x: -4 } : undefined}
                  whileTap={!submitted && !isPaired ? { scale: 0.97 } : undefined}
                  onClick={() => handleRightClick(item.id)}
                  disabled={submitted || isPaired}
                  className={`focus:outline-none w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all ${cls}`}
                >
                  <span className="leading-snug">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {submitted && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className={`p-5 rounded-2xl text-sm ${allCorrect ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800" : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"}`}
        >
          <p className="font-bold text-base mb-1">{allCorrect ? "🎯 All matched!" : `${correctCount}/${question.correctPairs.length} correct`}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button onClick={submitted ? () => onAnswer(allCorrect) : () => setSubmitted(true)} disabled={!allPaired && !submitted} className="w-full">
        {submitted ? "Continue" : "Check Matches"}
      </Button>
    </div>
  );
}
