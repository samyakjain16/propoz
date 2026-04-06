"use client";

import { useState, useRef, useEffect } from "react";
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

function NodeIcon({ node }: { node: StoryMapQuestion["nodes"][0] }) {
  if (node.image) {
    return (
      <img
        src={node.image}
        alt={node.label}
        className="w-10 h-10 object-contain"
      />
    );
  }
  const Icon: PhosphorIcon = node.icon ? (ICON_MAP[node.icon] ?? House) : House;
  const colorClass =
    node.variant === "warning"
      ? "text-rose-500"
      : node.variant === "hidden"
      ? "text-amber-500"
      : "text-primary";
  return <Icon size={28} weight="duotone" className={colorClass} />;
}

export default function StoryMap({
  question,
  onAnswer,
}: {
  question: StoryMapQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [revealedCount, setRevealedCount] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const allRevealed = revealedCount >= question.nodes.length;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [revealedCount]);

  function handleTap() {
    if (allRevealed) return;
    setRevealedCount((c) => c + 1);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.title}
      </h2>
      <p className="text-xs text-text-secondary font-semibold text-center">
        Tap each node to reveal the next step
      </p>

      {/* Scrollable map */}
      <div
        ref={scrollRef}
        className="rounded-3xl bg-gradient-to-b from-white via-stone-50 to-stone-100 overflow-y-auto px-6 py-5"
        style={{ maxHeight: 420 }}
      >
        {question.nodes.map((node, i) => {
          if (i >= revealedCount) return null;
          const isLast = i === revealedCount - 1 && !allRevealed;
          const isHiddenConnector = i === question.hiddenConnectorAfter;
          const showConnector =
            i < question.nodes.length - 1 && i < revealedCount - 1;

          return (
            <div key={node.id}>
              {/* Node */}
              <motion.div
                initial={
                  node.variant === "hidden"
                    ? { opacity: 0, x: 40, rotate: 3 }
                    : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                transition={
                  node.variant === "hidden" ? SPRING.gentle : SPRING.bouncy
                }
                onClick={isLast ? handleTap : undefined}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 shadow-sm ${
                  node.variant === "warning"
                    ? "bg-rose-50 border-rose-200"
                    : node.variant === "hidden"
                    ? "bg-amber-50 border-amber-200"
                    : "bg-white border-border"
                } ${isLast ? "cursor-pointer active:scale-[0.98]" : ""}`}
              >
                {/* Icon bubble */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    node.variant === "warning"
                      ? "bg-rose-100"
                      : node.variant === "hidden"
                      ? "bg-amber-100"
                      : "bg-primary/10"
                  }`}
                >
                  {node.variant === "warning" ? (
                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.4,
                        ease: "easeInOut",
                      }}
                    >
                      <NodeIcon node={node} />
                    </motion.div>
                  ) : (
                    <NodeIcon node={node} />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-bold text-sm leading-snug ${
                      node.variant === "warning"
                        ? "text-rose-800"
                        : node.variant === "hidden"
                        ? "text-amber-800"
                        : "text-navy"
                    }`}
                  >
                    {node.label}
                  </p>
                  {node.sublabel && (
                    <p
                      className={`text-xs mt-0.5 leading-snug ${
                        node.variant === "warning"
                          ? "text-rose-600"
                          : node.variant === "hidden"
                          ? "text-amber-600"
                          : "text-text-secondary"
                      }`}
                    >
                      {node.sublabel}
                    </p>
                  )}
                </div>

                {/* Tap hint */}
                {isLast && (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="text-xs text-text-secondary font-bold flex-shrink-0"
                  >
                    tap →
                  </motion.span>
                )}
              </motion.div>

              {/* Connector */}
              {showConnector && (
                <div className="flex justify-center my-1">
                  <svg width="2" height="28" className="overflow-visible">
                    <motion.path
                      d="M1,0 L1,28"
                      stroke={isHiddenConnector ? "#F43F5E" : "#CBD5E1"}
                      strokeWidth="2"
                      strokeDasharray={isHiddenConnector ? "4 3" : "none"}
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: isHiddenConnector ? 1.2 : 0.5,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
        <div className="h-2" />
      </div>

      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING.bouncy}
          >
            <Button onClick={() => onAnswer(true)} className="w-full">
              Understood ✓
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {!allRevealed && (
        <p className="text-center text-xs text-text-secondary/40 font-semibold">
          {revealedCount} / {question.nodes.length} steps
        </p>
      )}
    </div>
  );
}
