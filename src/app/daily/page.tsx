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

  return (
    <main className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={() => router.push("/learn")} className="text-white/80 hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-white font-bold">
            <Lightning weight="fill" className="w-5 h-5" />
            Daily Challenge
          </div>
          <div className="text-white/80 text-sm font-bold">+{challenge.xp} XP</div>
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
