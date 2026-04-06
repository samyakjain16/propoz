"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Lightning, Trophy, CheckCircle } from "@phosphor-icons/react";
import { getDailyChallenge } from "@/data/dailyChallenges";
import { hasDoneDailyChallenge, completeDailyChallenge, getProgress } from "@/lib/progress";
import { Question } from "@/lib/types";
import Button from "@/components/ui/Button";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import BucketSort from "@/components/interactions/BucketSort";
import DragArrange from "@/components/interactions/DragArrange";
import CardPicker from "@/components/interactions/CardPicker";
import MatchPairs from "@/components/interactions/MatchPairs";
import SwipeCards from "@/components/interactions/SwipeCards";
import BalanceScale from "@/components/interactions/BalanceScale";
import SliderExplorer from "@/components/interactions/SliderExplorer";
import BuildStack from "@/components/interactions/BuildStack";
import DecisionTree from "@/components/interactions/DecisionTree";
import TapMap from "@/components/interactions/TapMap";
import MoneyFlow from "@/components/interactions/MoneyFlow";

function ChallengeRenderer({ question, onAnswer }: { question: Question; onAnswer: (correct: boolean) => void }) {
  switch (question.type) {
    case "bucket-sort": return <BucketSort question={question} onAnswer={onAnswer} />;
    case "drag-arrange": return <DragArrange question={question} onAnswer={onAnswer} />;
    case "card-picker": return <CardPicker question={question} onAnswer={onAnswer} />;
    case "match-pairs": return <MatchPairs question={question} onAnswer={onAnswer} />;
    case "swipe-cards": return <SwipeCards question={question} onAnswer={onAnswer} />;
    case "balance-scale": return <BalanceScale question={question} onAnswer={onAnswer} />;
    case "slider-explorer": return <SliderExplorer question={question} onAnswer={onAnswer} />;
    case "build-stack": return <BuildStack question={question} onAnswer={onAnswer} />;
    case "decision-tree": return <DecisionTree question={question} onAnswer={onAnswer} />;
    case "tap-map": return <TapMap question={question} onAnswer={onAnswer} />;
    case "money-flow": return <MoneyFlow question={question} onAnswer={onAnswer} />;
    default: return <div>Challenge type not supported</div>;
  }
}

export default function DailyChallengePage() {
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const [correct, setCorrect] = useState(false);
  const challenge = getDailyChallenge();

  useEffect(() => {
    setAlreadyDone(hasDoneDailyChallenge());
  }, []);

  function handleAnswer(wasCorrect: boolean) {
    setCorrect(wasCorrect);
    setDone(true);
    completeDailyChallenge(wasCorrect ? challenge.xp : Math.round(challenge.xp * 0.3));
  }

  if (alreadyDone) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm w-full text-center space-y-6">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-emerald-100 flex items-center justify-center">
            <CheckCircle weight="fill" className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-2xl font-bold text-navy">Daily Challenge Done!</h1>
          <p className="text-text-secondary">You've already completed today's challenge. Come back tomorrow for a new one!</p>
          <Button onClick={() => router.push("/learn")} className="w-full">Back to Learning</Button>
        </motion.div>
      </main>
    );
  }

  if (done) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-sm w-full text-center space-y-6">
          <div className={`mx-auto w-20 h-20 rounded-3xl flex items-center justify-center ${correct ? "bg-emerald-100" : "bg-amber-100"}`}>
            <Trophy weight="fill" className={`w-10 h-10 ${correct ? "text-emerald-500" : "text-amber-500"}`} />
          </div>
          <h1 className="text-2xl font-bold text-navy">{correct ? "Nailed It!" : "Nice Try!"}</h1>
          <p className="text-text-secondary">
            +{correct ? challenge.xp : Math.round(challenge.xp * 0.3)} XP earned
          </p>
          <Button onClick={() => router.push("/learn")} className="w-full">Back to Learning</Button>
        </motion.div>
      </main>
    );
  }

  const dateLabel = new Date().toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  return (
    <main className="min-h-screen bg-background">
      {/* ── Aurora Header ─────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#0C0F1A] px-4 pt-5 pb-10">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-12 -left-12 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)", filter: "blur(36px)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.22, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="absolute -top-6 right-0 w-56 h-56 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.25) 0%, transparent 70%)", filter: "blur(36px)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(234,179,8,0.2) 0%, transparent 70%)", filter: "blur(32px)" }}
        />

        {/* SVG lightning decorations */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ opacity: 0.08 }}
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Lightning bolt paths — scattered */}
          <path d="M 60 10 L 46 38 L 56 38 L 40 70 L 54 70 L 36 105" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="rotate(-8, 50, 55)" />
          <path d="M 0 5 L -9 21 L -3 21 L -13 42" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" transform="translate(310,15) rotate(12)" />
          <path d="M 0 0 L -6 16 L -1 16 L -9 34" stroke="#F97316" strokeWidth="2" strokeLinecap="round" fill="none" transform="translate(180,8) scale(0.8)" />
          <path d="M 0 0 L -7 19 L -2 19 L -10 40" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" fill="none" transform="translate(95,55) rotate(-15) scale(0.7)" opacity="0.6" />
        </svg>

        {/* Nav row */}
        <div className="relative z-10 max-w-2xl mx-auto flex items-center justify-between mb-6">
          <button
            onClick={() => router.push("/learn")}
            className="text-white/50 hover:text-white/90 transition-colors focus:outline-none"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-white/40 text-xs font-bold tracking-widest uppercase">
            {dateLabel}
          </div>
          <div className="text-amber-400 text-sm font-black">+{challenge.xp} XP</div>
        </div>

        {/* Title */}
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
            className="text-5xl mb-3"
          >
            ⚡
          </motion.div>
          <h1 className="text-2xl font-black text-white tracking-tight">Daily Challenge</h1>
          <p className="text-white/40 text-sm mt-1.5">
            Keep your streak alive — one challenge per day
          </p>
        </div>

        {/* Shimmer line at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-px">
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <ErrorBoundary>
          <ChallengeRenderer question={challenge} onAnswer={handleAnswer} />
        </ErrorBoundary>
      </div>
    </main>
  );
}
