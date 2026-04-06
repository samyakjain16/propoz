"use client";

import { useState, useRef, useLayoutEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Buildings,
  FileText,
  Bank,
  CheckCircle,
  Lock,
  Warning,
  House,
} from "@phosphor-icons/react";
import { StoryMapQuestion } from "@/lib/types";
import { SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

// ─── How connections stay accurate regardless of icon type ────────────────────
//
// Each node's bubble div has a ref registered in `bubbleRefs`. After every step
// change, `useLayoutEffect` reads `getBoundingClientRect()` on each bubble div
// and records its center relative to the canvas container. SVG lines use those
// measured pixel centers — not computed-from-data estimates.
//
// This means: Phosphor icon, PNG image, SVG sprite, or any future element will
// always connect accurately, because we measure what actually rendered.
// ─────────────────────────────────────────────────────────────────────────────

type PhosphorIcon = React.ComponentType<{
  size?: number;
  weight?: "regular" | "bold" | "fill" | "duotone" | "light" | "thin";
  className?: string;
}>;

const ICON_MAP: Record<string, PhosphorIcon> = {
  Buildings,
  FileText,
  Bank,
  CheckCircle,
  Lock,
  Warning,
  House,
};

// y% in position data is the bubble CENTER (not the wrapper top).
// The component subtracts BUBBLE_R so the top of the wrapper is at (y% - BUBBLE_R),
// keeping the visible bubble center exactly at y% of the canvas.
// Safe authoring range: x 15–82, y 8–87 (leaves room for badge above and label below).
const CONTAINER_H = 520;
const BUBBLE_R = 32; // half of w-16 (64px)
const STAGGER_S = 0.65; // seconds between connections in the same wave

// ─── Wave computation ─────────────────────────────────────────────────────────
// Returns an array of node-id arrays. waves[0] = first node shown, waves[N] = nodes
// revealed when the user taps for the Nth time.
function computeWaves(
  nodes: StoryMapQuestion["nodes"],
  connections: StoryMapQuestion["connections"]
): string[][] {
  const waves: string[][] = [];
  const revealed = new Set<string>();
  if (!nodes.length) return waves;
  waves.push([nodes[0].id]);
  revealed.add(nodes[0].id);
  for (;;) {
    const lastWave = waves[waves.length - 1];
    const next: string[] = [];
    for (const fromId of lastWave) {
      for (const c of connections) {
        if (c.from === fromId && !revealed.has(c.to)) {
          next.push(c.to);
          revealed.add(c.to);
        }
      }
    }
    if (!next.length) break;
    waves.push(next);
  }
  return waves;
}

// ─── Animation delay computation ──────────────────────────────────────────────
// Connections within the same wave animate sequentially (staggered). The first
// connection and its destination node appear at delay=0; subsequent ones at
// multiples of STAGGER_S.
function computeDelays(
  connections: StoryMapQuestion["connections"],
  waves: string[][]
) {
  const waveForNode = new Map<string, number>();
  waves.forEach((wave, idx) => wave.forEach((id) => waveForNode.set(id, idx)));

  const connsByWave = new Map<number, StoryMapQuestion["connections"]>();
  connections.forEach((conn) => {
    const w = waveForNode.get(conn.to) ?? 0;
    if (!connsByWave.has(w)) connsByWave.set(w, []);
    connsByWave.get(w)!.push(conn);
  });

  const connDelay = new Map<string, number>();
  const nodeDelay = new Map<string, number>();
  waves[0]?.forEach((id) => nodeDelay.set(id, 0));

  connsByWave.forEach((waveConns) => {
    waveConns.forEach((conn, orderInWave) => {
      const key = `${conn.from}-${conn.to}`;
      const delay = orderInWave * STAGGER_S;
      connDelay.set(key, delay);
      const cur = nodeDelay.get(conn.to);
      if (cur === undefined || delay < cur) nodeDelay.set(conn.to, delay);
    });
  });

  return { connDelay, nodeDelay };
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function StoryMap({
  question,
  onAnswer,
}: {
  question: StoryMapQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  // ref map: nodeId → the bubble's DOM div
  const bubbleRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  // measured centers in container-pixel space
  const [centers, setCenters] = useState<Map<string, { x: number; y: number }>>(
    new Map()
  );
  const [step, setStep] = useState(0);

  const waves = useMemo(
    () => computeWaves(question.nodes, question.connections),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const { connDelay, nodeDelay } = useMemo(
    () => computeDelays(question.connections, waves),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const maxStep = waves.length - 1;
  const allRevealed = step >= maxStep;

  const revealedIds = useMemo(() => {
    const s = new Set<string>();
    for (let i = 0; i <= step; i++) waves[i]?.forEach((id) => s.add(id));
    return s;
  }, [step, waves]);

  const visibleConns = useMemo(
    () => question.connections.filter((c) => revealedIds.has(c.to)),
    [question.connections, revealedIds]
  );

  const nodeById = useMemo(() => {
    const m: Record<string, StoryMapQuestion["nodes"][0]> = {};
    question.nodes.forEach((n) => (m[n.id] = n));
    return m;
  }, [question.nodes]);

  // After each step change, measure the actual rendered center of every visible
  // bubble. useLayoutEffect runs synchronously after DOM updates, before paint.
  // Scale-only entry animations don't shift the center, so this is always accurate.
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const cr = container.getBoundingClientRect();
    const next = new Map<string, { x: number; y: number }>();
    bubbleRefs.current.forEach((el, id) => {
      const r = el.getBoundingClientRect();
      next.set(id, {
        x: r.left + r.width / 2 - cr.left,
        y: r.top + r.height / 2 - cr.top,
      });
    });
    setCenters(next);
  }, [step]);

  // Build a trimmed SVG path string between two node centers.
  // Starts/ends at the bubble circumference (not the center) so lines
  // don't overlap the circles.
  function pathBetween(fromId: string, toId: string): string | null {
    const from = centers.get(fromId);
    const to = centers.get(toId);
    if (!from || !to) return null;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 1) return null;
    const nx = dx / dist;
    const ny = dy / dist;
    const gap = BUBBLE_R + 4; // 4px clearance from edge
    const sx = from.x + nx * gap;
    const sy = from.y + ny * gap;
    const ex = to.x - nx * gap;
    const ey = to.y - ny * gap;
    return `M ${sx} ${sy} L ${ex} ${ey}`;
  }

  const narrative = question.stepNarratives?.[step];

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.title}
      </h2>

      {/* Narrative strip — updates with each tap */}
      <div className="min-h-[44px] flex items-center justify-center px-2">
        <AnimatePresence mode="wait">
          {narrative && (
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="text-sm text-text-secondary text-center leading-snug"
            >
              {narrative}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Spatial canvas */}
      <div
        ref={containerRef}
        onClick={() => !allRevealed && setStep((s) => s + 1)}
        className="relative rounded-3xl bg-gradient-to-br from-slate-50 to-stone-100 border border-slate-200 select-none"
        style={{ height: CONTAINER_H, cursor: allRevealed ? "default" : "pointer" }}
      >
        {/* SVG connection layer — behind nodes */}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            overflow: "visible",
            pointerEvents: "none",
          }}
        >
          <defs>
            <marker
              id="sm-arrow-normal"
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,1 L0,6 L6,3.5 z" fill="#94A3B8" />
            </marker>
            <marker
              id="sm-arrow-hidden"
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,1 L0,6 L6,3.5 z" fill="#F43F5E" />
            </marker>
          </defs>

          {visibleConns.map((conn) => {
            const fn = nodeById[conn.from];
            const tn = nodeById[conn.to];
            if (!fn || !tn) return null;
            const d = pathBetween(conn.from, conn.to);
            if (!d) return null;
            const hidden = conn.style === "hidden";
            const key = `${conn.from}-${conn.to}`;
            const delay = connDelay.get(key) ?? 0;

            return (
              <motion.path
                key={key}
                d={d}
                stroke={hidden ? "#F43F5E" : "#94A3B8"}
                strokeWidth={hidden ? 2 : 1.5}
                strokeDasharray={hidden ? "6 4" : undefined}
                strokeLinecap="round"
                fill="none"
                markerEnd={
                  hidden ? "url(#sm-arrow-hidden)" : "url(#sm-arrow-normal)"
                }
                initial={hidden ? { opacity: 0 } : { pathLength: 0, opacity: 1 }}
                animate={hidden ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut", delay }}
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {question.nodes.map((node) => {
          if (!revealedIds.has(node.id)) return null;
          const Icon = node.icon ? (ICON_MAP[node.icon] ?? House) : House;
          const isWarn = node.variant === "warning";
          const isHid = node.variant === "hidden";
          const delay = nodeDelay.get(node.id) ?? 0;

          return (
            <motion.div
              key={node.id}
              // Scale-only entry: does NOT shift the center, so ref measurement
              // in useLayoutEffect is always accurate regardless of animation state.
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...SPRING.bouncy, delay }}
              style={{
                position: "absolute",
                left: `${node.position.x}%`,
                // y% = bubble center. Subtract BUBBLE_R so the bubble center lands
                // exactly at y%, while the label flows naturally below.
                top: `calc(${node.position.y}% - ${BUBBLE_R}px)`,
                transform: "translateX(-50%)",
                width: 80,
              }}
              className="flex flex-col items-center pointer-events-none"
            >
              {/* Bubble — relative so the number badge can overlay the top-left corner.
                  The inner ref div is still the measurement anchor for arrows. */}
              <div className="relative w-16 h-16 flex-shrink-0">
                <div
                  ref={(el) => {
                    if (el) bubbleRefs.current.set(node.id, el);
                    else bubbleRefs.current.delete(node.id);
                  }}
                  className="w-full h-full"
                >
                  <motion.div
                    animate={isWarn ? { scale: [1, 1.09, 1] } : {}}
                    transition={
                      isWarn
                        ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                        : {}
                    }
                    className={`w-full h-full rounded-full flex items-center justify-center shadow-md ${
                      isWarn
                        ? "bg-rose-100 border-2 border-rose-300"
                        : isHid
                        ? "bg-amber-50 border-2 border-amber-300"
                        : "bg-white border-2 border-slate-200"
                    }`}
                  >
                    {node.image ? (
                      <img
                        src={node.image}
                        alt={node.label}
                        className="w-9 h-9 object-contain"
                      />
                    ) : (
                      <Icon
                        size={28}
                        weight="duotone"
                        className={
                          isWarn
                            ? "text-rose-500"
                            : isHid
                            ? "text-amber-500"
                            : "text-primary"
                        }
                      />
                    )}
                  </motion.div>
                </div>

                {/* Number badge — overlaid on bubble, top-left corner */}
                {node.number != null && (
                  <span
                    className={`absolute -top-1 -left-1 w-5 h-5 rounded-full text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-white shadow-sm ${
                      isWarn
                        ? "bg-rose-400"
                        : isHid
                        ? "bg-amber-400"
                        : "bg-primary"
                    }`}
                  >
                    {node.number}
                  </span>
                )}
              </div>

              {/* Label — white background pill so it visually occludes any arrow
                  that passes through the label area between nodes. */}
              <div
                className="mt-1.5 text-center bg-white/90 rounded-lg px-1 py-0.5"
                style={{ width: 88 }}
              >
                <p
                  className={`text-[10px] font-bold leading-tight ${
                    isWarn
                      ? "text-rose-700"
                      : isHid
                      ? "text-amber-700"
                      : "text-navy"
                  }`}
                >
                  {node.label}
                </p>
                {node.sublabel && (
                  <p className="text-[9px] text-text-secondary/70 leading-tight mt-0.5">
                    {node.sublabel}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Tap hint */}
        {!allRevealed && (
          <motion.div
            className="absolute bottom-3 left-0 right-0 flex justify-center pointer-events-none"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <span className="text-[10px] font-bold text-slate-400 bg-white/80 px-3 py-1 rounded-full">
              tap to reveal · {step + 1} / {waves.length}
            </span>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING.bouncy}
            className="space-y-3"
          >
            {/* Concept summary — educational takeaway shown after full reveal */}
            {question.conceptSummary && (
              <div className="bg-primary/5 border border-primary/20 rounded-2xl px-4 py-3">
                <p className="text-[11px] font-semibold text-primary/70 uppercase tracking-wide mb-1">
                  Key concept
                </p>
                <p className="text-sm text-navy/80 leading-relaxed">
                  {question.conceptSummary}
                </p>
              </div>
            )}
            <Button onClick={() => onAnswer(true)} className="w-full">
              Got it ✓
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
