"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagnifyingGlass, ShieldCheck, CheckCircle, XCircle } from "@phosphor-icons/react";
import { CostXrayQuestion } from "@/lib/types";
import Button from "@/components/ui/Button";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";

const COLOR_MAP: Record<string, { bg: string; border: string; text: string }> = {
  rose: { bg: "bg-rose-100", border: "border-rose-300", text: "text-rose-700" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-300", text: "text-emerald-700" },
  slate: { bg: "bg-slate-100", border: "border-slate-300", text: "text-slate-600" },
  amber: { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700" },
  sky: { bg: "bg-sky-50", border: "border-sky-300", text: "text-sky-700" },
};

function AnimatedCounter({ from, to, duration = 600 }: { from: number; to: number; duration?: number }) {
  const [value, setValue] = useState(from);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) ref.current = requestAnimationFrame(tick);
    }
    ref.current = requestAnimationFrame(tick);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [from, to, duration]);

  return <span className="tabular-nums">${value.toLocaleString()}</span>;
}

export default function CostXray({
  question,
  onAnswer,
}: {
  question: CostXrayQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [scanned, setScanned] = useState<Set<number>>(new Set());
  const [scanning, setScanning] = useState<number | null>(null);
  const [followUpSelected, setFollowUpSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const allScanned = scanned.size === question.properties.length;
  const isCorrect = followUpSelected === question.correctFollowUp;

  function handleScan(index: number) {
    if (submitted || scanned.has(index) || scanning !== null) return;
    setScanning(index);
    // After scan animation completes, mark as scanned
    setTimeout(() => {
      setScanned((prev) => new Set(prev).add(index));
      setScanning(null);
    }, 500);
  }

  function handleSubmit() {
    if (followUpSelected === null) return;
    setSubmitted(true);
  }

  return (
    <div className="space-y-5">
      {/* Scenario */}
      <div className="bg-navy/5 border border-navy/10 rounded-2xl p-4">
        <p className="text-sm font-medium text-navy leading-relaxed">{question.scenario}</p>
      </div>

      {/* Instruction */}
      <p className="text-xs font-bold uppercase tracking-widest text-text-secondary/60 text-center">
        {question.instruction}
      </p>

      {/* Progress dots */}
      <div className="flex justify-center gap-2">
        {question.properties.map((_, i) => (
          <motion.div
            key={i}
            animate={scanned.has(i) ? { scale: 1, backgroundColor: "#0d9488" } : { scale: 1, backgroundColor: "#e7e5e4" }}
            className="w-2.5 h-2.5 rounded-full"
            transition={SPRING.snappy}
          />
        ))}
      </div>

      {/* Property cards */}
      <div className="space-y-4">
        {question.properties.map((property, i) => {
          const isScanned = scanned.has(i);
          const isScanning = scanning === i;
          const isCorrectCard = i === question.correctIndex;

          return (
            <motion.div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              whileTap={!isScanned && !submitted ? { scale: 0.98 } : undefined}
              onClick={() => handleScan(i)}
              className={`relative rounded-2xl border-2 overflow-hidden cursor-pointer transition-all ${
                submitted && isCorrectCard
                  ? "border-emerald-400 ring-4 ring-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.2)]"
                  : submitted && !isCorrectCard
                  ? "border-stone-200 opacity-60"
                  : isScanned
                  ? "border-teal-300 bg-slate-50"
                  : "border-stone-200 bg-white shadow-sm"
              }`}
            >
              {/* Pulsing border for unscanned cards */}
              {!isScanned && !isScanning && !submitted && (
                <motion.div
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-2xl border-2 border-teal-400 pointer-events-none"
                />
              )}

              {/* Card header */}
              <div className="relative p-4 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{property.icon || "🏠"}</span>
                  <div>
                    <h3 className="font-bold text-navy text-sm">{property.title}</h3>
                    <p className="text-lg font-extrabold text-navy tabular-nums">
                      ${property.listingPrice.toLocaleString()}
                    </p>
                  </div>
                </div>
                {!isScanned && !isScanning && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center"
                  >
                    <MagnifyingGlass weight="bold" className="w-5 h-5 text-teal-600" />
                  </motion.div>
                )}
                {isScanned && !submitted && (
                  <div className="text-xs font-bold text-teal-600 bg-teal-100 px-2.5 py-1 rounded-full">
                    Scanned
                  </div>
                )}
              </div>

              {/* Scan line animation */}
              <AnimatePresence>
                {isScanning && (
                  <motion.div
                    initial={{ top: 0, opacity: 1 }}
                    animate={{ top: "100%" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute left-0 right-0 h-0.5 bg-teal-400 z-10 pointer-events-none"
                    style={{ boxShadow: "0 0 12px rgba(13, 148, 136, 0.6), 0 0 24px rgba(13, 148, 136, 0.3)" }}
                  />
                )}
              </AnimatePresence>

              {/* Cost layers (revealed after scan) */}
              <AnimatePresence>
                {isScanned && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-3 space-y-2">
                      <div className="h-px bg-stone-200 mb-2" />

                      {property.costLayers.map((layer, li) => {
                        const colors = COLOR_MAP[layer.color] || COLOR_MAP.slate;
                        const isExempt = layer.highlight && layer.amount === 0;
                        const isHighCost = layer.highlight && layer.amount > 0;

                        return (
                          <motion.div
                            key={li}
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ ...SPRING.snappy, delay: li * 0.12 + 0.15 }}
                            style={{ originX: 0 }}
                          >
                            {isExempt ? (
                              /* FHB Exempt — dashed emerald with badge */
                              <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                transition={SPRING.bouncy}
                                className="relative flex items-center gap-2 px-3 py-2 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50"
                              >
                                <ShieldCheck weight="fill" className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <span className="text-xs font-bold text-emerald-700">{layer.label}: $0</span>
                                  {layer.note && (
                                    <span className="block text-[10px] font-semibold text-emerald-600">{layer.note}</span>
                                  )}
                                </div>
                                <ParticleBurst count={6} colors={["#10b981", "#34d399", "#6ee7b7"]} spread={30} />
                              </motion.div>
                            ) : isHighCost ? (
                              /* High stamp duty — rose bar with shake */
                              <motion.div
                                animate={{ x: [0, -3, 3, -2, 0] }}
                                transition={{ duration: 0.3, delay: li * 0.12 + 0.3 }}
                                className={`flex items-center justify-between px-3 py-2 rounded-xl border ${colors.border} ${colors.bg}`}
                              >
                                <div>
                                  <span className={`text-xs font-bold ${colors.text}`}>{layer.label}</span>
                                  {layer.note && (
                                    <span className={`block text-[10px] font-semibold ${colors.text} opacity-75`}>{layer.note}</span>
                                  )}
                                </div>
                                <span className={`text-sm font-extrabold tabular-nums ${colors.text}`}>
                                  ${layer.amount.toLocaleString()}
                                </span>
                              </motion.div>
                            ) : (
                              /* Regular cost layer */
                              <div className={`flex items-center justify-between px-3 py-1.5 rounded-lg border ${colors.border} ${colors.bg}`}>
                                <span className={`text-xs font-medium ${colors.text}`}>{layer.label}</span>
                                <span className={`text-xs font-bold tabular-nums ${colors.text}`}>
                                  ${layer.amount.toLocaleString()}
                                </span>
                              </div>
                            )}
                          </motion.div>
                        );
                      })}

                      {/* True cost total */}
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: property.costLayers.length * 0.12 + 0.3 }}
                        className="flex items-center justify-between pt-2 border-t-2 border-dashed border-navy/20"
                      >
                        <span className="text-xs font-bold uppercase tracking-wider text-navy/60">True Cost</span>
                        <span className="text-lg font-extrabold text-navy">
                          <AnimatedCounter from={property.listingPrice} to={property.trueCost} />
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Result badges */}
              {submitted && isCorrectCard && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={SPRING.bouncy}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30"
                >
                  <CheckCircle weight="fill" className="w-6 h-6 text-white" />
                </motion.div>
              )}
              {submitted && isCorrectCard && (
                <ParticleBurst count={10} colors={["#10b981", "#f59e0b", "#34d399"]} spread={50} />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Follow-up question (after all scanned) */}
      <AnimatePresence>
        {allScanned && !submitted && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING.gentle}
            className="space-y-3"
          >
            <p className="text-sm font-bold text-navy">{question.followUpQuestion}</p>
            <div className="space-y-2">
              {question.followUpOptions.map((option, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setFollowUpSelected(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    followUpSelected === i
                      ? "border-primary bg-primary-light/30 text-navy"
                      : "border-border bg-white text-navy/70 hover:border-primary/30"
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submitted explanation */}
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
          <p className="font-bold text-base mb-1">{isCorrect ? "🎯 Spot on!" : "Not quite right"}</p>
          <p className="leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      {/* Action button */}
      <Button
        onClick={submitted ? () => onAnswer(isCorrect) : handleSubmit}
        disabled={!allScanned || followUpSelected === null}
        className="w-full"
      >
        {submitted ? "Continue" : allScanned ? "Check Answer" : `Scan all properties (${scanned.size}/${question.properties.length})`}
      </Button>
    </div>
  );
}
