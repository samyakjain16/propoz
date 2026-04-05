"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoneyFlowQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

const COL_COLORS = [
  { bg: "bg-teal-50", border: "border-teal-300", text: "text-teal-700", ring: "ring-teal-300/50" },
  { bg: "bg-violet-50", border: "border-violet-300", text: "text-violet-700", ring: "ring-violet-300/50" },
  { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700", ring: "ring-amber-300/50" },
];

interface NodePos { x: number; y: number }

export default function MoneyFlow({
  question,
  onAnswer,
}: {
  question: MoneyFlowQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [connections, setConnections] = useState<[string, string][]>([]);
  const [selectedFrom, setSelectedFrom] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [nodePositions, setNodePositions] = useState<Record<string, NodePos>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const maxRow = Math.max(...question.nodes.map((n) => n.row));
  const maxCol = Math.max(...question.nodes.map((n) => n.column));

  // Calculate node center positions relative to container
  const updatePositions = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const positions: Record<string, NodePos> = {};
    for (const node of question.nodes) {
      const el = nodeRefs.current[node.id];
      if (el) {
        const rect = el.getBoundingClientRect();
        positions[node.id] = {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        };
      }
    }
    setNodePositions(positions);
  }, [question.nodes]);

  useEffect(() => {
    updatePositions();
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, [updatePositions]);

  // Delayed position update after initial render
  useEffect(() => {
    const timer = setTimeout(updatePositions, 100);
    return () => clearTimeout(timer);
  }, [updatePositions]);

  function handleNodeTap(nodeId: string) {
    if (submitted) return;
    if (selectedFrom === null) {
      setSelectedFrom(nodeId);
    } else if (selectedFrom === nodeId) {
      setSelectedFrom(null);
    } else {
      // Check if this connection already exists
      const exists = connections.some(([a, b]) => a === selectedFrom && b === nodeId);
      if (!exists) {
        setConnections((prev) => [...prev, [selectedFrom, nodeId]]);
      }
      setSelectedFrom(null);
    }
  }

  function resetConnections() {
    setConnections([]);
    setSelectedFrom(null);
  }

  // Check correctness
  const correctSet = new Set(question.correctFlow.map(([a, b]) => `${a}->${b}`));
  const userSet = new Set(connections.map(([a, b]) => `${a}->${b}`));
  const correctCount = submitted ? [...userSet].filter((c) => correctSet.has(c)).length : 0;
  const allCorrect = submitted && correctCount === question.correctFlow.length && userSet.size === correctSet.size;

  function isConnectionCorrect(from: string, to: string) {
    return correctSet.has(`${from}->${to}`);
  }

  // Generate SVG path between two points
  function getPath(from: NodePos, to: NodePos): string {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const cx = from.x + dx * 0.5;
    const cy1 = from.y + dy * 0.2;
    const cy2 = from.y + dy * 0.8;
    return `M ${from.x} ${from.y} C ${cx} ${cy1}, ${cx} ${cy2}, ${to.x} ${to.y}`;
  }

  const connectedNodes = new Set(connections.flatMap(([a, b]) => [a, b]));

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      <div className="flex items-center justify-between">
        <p className="text-xs text-text-secondary font-medium">
          Tap two nodes to connect them ({connections.length}/{question.correctFlow.length})
        </p>
        {connections.length > 0 && !submitted && (
          <button onClick={resetConnections} className="focus:outline-none text-xs text-text-secondary hover:text-navy underline">
            Reset
          </button>
        )}
      </div>

      {/* Node grid + SVG overlay */}
      <div ref={containerRef} className="relative">
        {/* SVG paths overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
          {connections.map(([fromId, toId], idx) => {
            const from = nodePositions[fromId];
            const to = nodePositions[toId];
            if (!from || !to) return null;
            const pathD = getPath(from, to);
            const correct = submitted ? isConnectionCorrect(fromId, toId) : null;
            const strokeColor = correct === null ? "#0D9488" : correct ? "#10B981" : "#F43F5E";

            return (
              <g key={`${fromId}-${toId}`}>
                {/* Glow layer */}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={8}
                  strokeOpacity={0.15}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                {/* Main path */}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={3}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={submitted && correct === false ? {
                    pathLength: 1,
                    x: [0, -3, 3, -3, 0],
                  } : { pathLength: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                {/* Flowing dots */}
                {(!submitted || correct) && [0, 0.33, 0.66].map((delay, di) => (
                  <motion.circle
                    key={di}
                    r={3}
                    fill="#F59E0B"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: delay,
                    }}
                    style={{
                      offsetPath: `path("${pathD}")`,
                      filter: "drop-shadow(0 0 3px rgba(245,158,11,0.5))",
                    }}
                  />
                ))}
              </g>
            );
          })}

          {/* Show missing connections after submit */}
          {submitted && question.correctFlow.map(([fromId, toId]) => {
            if (userSet.has(`${fromId}->${toId}`)) return null;
            const from = nodePositions[fromId];
            const to = nodePositions[toId];
            if (!from || !to) return null;
            return (
              <motion.path
                key={`missing-${fromId}-${toId}`}
                d={getPath(from, to)}
                fill="none"
                stroke="#9CA3AF"
                strokeWidth={2}
                strokeDasharray="6 4"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              />
            );
          })}
        </svg>

        {/* Node grid */}
        <div
          className="grid gap-3 relative z-0"
          style={{
            gridTemplateColumns: `repeat(${maxCol + 1}, 1fr)`,
            gridTemplateRows: `repeat(${maxRow + 1}, auto)`,
          }}
        >
          {/* Fill grid cells */}
          {question.nodes.map((node) => {
            const colors = COL_COLORS[node.column % COL_COLORS.length];
            const isFrom = selectedFrom === node.id;
            const isConnected = connectedNodes.has(node.id);

            return (
              <motion.div
                key={node.id}
                ref={(el) => { nodeRefs.current[node.id] = el; }}
                onClick={() => handleNodeTap(node.id)}
                whileTap={!submitted ? { scale: 0.95 } : undefined}
                style={{
                  gridColumn: node.column + 1,
                  gridRow: node.row + 1,
                }}
                className={`relative rounded-2xl border-2 p-3 text-center cursor-pointer transition-all select-none ${
                  submitted
                    ? "opacity-80 cursor-default"
                    : isFrom
                    ? `${colors.bg} ${colors.border} ring-4 ${colors.ring} shadow-lg scale-105`
                    : isConnected
                    ? `${colors.bg} ${colors.border} shadow-md`
                    : `bg-white ${colors.border} shadow-sm hover:shadow-md`
                }`}
              >
                <div className="text-2xl mb-1">{node.icon}</div>
                <div className={`text-xs font-semibold ${colors.text} leading-tight`}>{node.label}</div>
                {isConnected && !submitted && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">✓</span>
                  </div>
                )}
                {isFrom && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-primary"
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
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
          {allCorrect && <ParticleBurst count={14} colors={["#F59E0B", "#10B981", "#14b8a6", "#8B5CF6"]} />}
          <p className="font-bold mb-1">
            {allCorrect ? "Perfect flow!" : `${correctCount}/${question.correctFlow.length} connections correct`}
          </p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      <Button
        onClick={
          submitted
            ? () => onAnswer(allCorrect)
            : () => { if (connections.length === 0) return; setSubmitted(true); }
        }
        disabled={connections.length === 0 && !submitted}
        className="w-full"
      >
        {submitted ? "Continue" : "Check Flow"}
      </Button>
    </div>
  );
}
