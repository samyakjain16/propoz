"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DecisionTreeQuestion, TreeNode, TreeBranch } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

function isBranch(node: TreeNode): node is TreeBranch {
  return "question" in node;
}

export default function DecisionTree({
  question,
  onAnswer,
}: {
  question: DecisionTreeQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [path, setPath] = useState<("yes" | "no")[]>([]);
  const [followUpSelected, setFollowUpSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Walk the tree following the path to get all visible nodes
  const visibleNodes = useMemo(() => {
    const nodes: { node: TreeNode; depth: number; choice?: "yes" | "no" }[] = [
      { node: question.tree, depth: 0 },
    ];
    let current: TreeNode = question.tree;
    for (const choice of path) {
      if (!isBranch(current)) break;
      const next: TreeNode = choice === "yes" ? current.yes : current.no;
      nodes.push({ node: next, depth: nodes.length, choice });
      current = next;
    }
    return nodes;
  }, [path, question.tree]);

  const currentNode = visibleNodes[visibleNodes.length - 1].node;
  const reachedLeaf = !isBranch(currentNode);
  const isCorrect = followUpSelected === question.correctFollowUp;

  function makeChoice(choice: "yes" | "no") {
    if (reachedLeaf) return;
    setPath((prev) => [...prev, choice]);
  }

  function resetTree() {
    setPath([]);
    setFollowUpSelected(null);
    setSubmitted(false);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">{question.instruction}</h2>

      {/* Journey trail breadcrumbs */}
      {path.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Path:</span>
          {path.map((choice, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                choice === "yes"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {choice.toUpperCase()}
            </motion.span>
          ))}
          {!submitted && (
            <button onClick={resetTree} className="focus:outline-none text-[10px] text-text-secondary hover:text-navy underline ml-1">
              Reset
            </button>
          )}
        </div>
      )}

      {/* Tree nodes */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {visibleNodes.map(({ node, depth }, idx) => (
            <motion.div
              key={depth}
              initial={idx > 0 ? { opacity: 0, y: 24, scale: 0.95 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={SPRING.bouncy}
            >
              {/* Connector line from previous node */}
              {idx > 0 && (
                <div className="flex justify-center -mt-1 mb-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 24 }}
                    transition={{ duration: 0.3 }}
                    className={`w-0.5 rounded-full ${
                      visibleNodes[idx].choice === "yes" ? "bg-teal-400" : "bg-rose-400"
                    }`}
                  />
                </div>
              )}

              {isBranch(node) ? (
                /* Decision node */
                <div
                  className={`bg-white border-2 rounded-2xl p-4 shadow-md transition-all ${
                    depth < path.length ? "border-navy/10 opacity-60" : "border-primary/30 shadow-lg"
                  }`}
                >
                  <p className="text-sm font-bold text-navy mb-3 text-center">{node.question}</p>
                  {depth === path.length && (
                    <div className="flex gap-3">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => makeChoice("yes")}
                        className="focus:outline-none flex-1 py-2.5 rounded-xl bg-gradient-to-b from-teal-50 to-teal-100 border-2 border-teal-300 text-teal-700 font-bold text-sm hover:shadow-md hover:border-teal-400 transition-all"
                      >
                        Yes
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => makeChoice("no")}
                        className="focus:outline-none flex-1 py-2.5 rounded-xl bg-gradient-to-b from-rose-50 to-rose-100 border-2 border-rose-300 text-rose-700 font-bold text-sm hover:shadow-md hover:border-rose-400 transition-all"
                      >
                        No
                      </motion.button>
                    </div>
                  )}
                </div>
              ) : (
                /* Result leaf */
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={SPRING.bouncy}
                  className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-300 rounded-2xl p-5 shadow-lg text-center overflow-hidden"
                >
                  <ParticleBurst count={12} colors={["#F59E0B", "#10B981", "#14b8a6", "#FBBF24"]} />
                  <div className="text-4xl mb-2">{node.resultIcon}</div>
                  <p className="text-lg font-extrabold text-navy">{node.result}</p>
                  <p className="text-xs text-text-secondary mt-1 font-medium">Recommended structure</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Follow-up question */}
      {reachedLeaf && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-3 mt-2">
          <h3 className="text-lg font-bold text-navy">{question.followUpQuestion}</h3>
          <div className="space-y-2">
            {question.followUpOptions.map((opt, i) => {
              let cls = "border-border bg-white";
              if (submitted && i === question.correctFollowUp) cls = "border-emerald-400 bg-emerald-50";
              else if (submitted && i === followUpSelected) cls = "border-rose-400 bg-rose-50";
              else if (i === followUpSelected) cls = "border-primary bg-primary-light";
              return (
                <motion.button
                  key={i}
                  whileTap={!submitted ? { scale: 0.98 } : undefined}
                  onClick={() => !submitted && setFollowUpSelected(i)}
                  disabled={submitted}
                  className={`focus:outline-none w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm font-semibold text-navy transition-all shadow-sm ${cls}`}
                >
                  {opt}
                </motion.button>
              );
            })}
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
                : () => { if (followUpSelected === null) return; setSubmitted(true); }
            }
            disabled={followUpSelected === null}
            className="w-full"
          >
            {submitted ? "Continue" : "Check Answer"}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
