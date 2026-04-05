"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Trophy } from "@phosphor-icons/react";
import { getLesson } from "@/data/modules";
import { recordLessonResult, getProgress, updateBuyerProfile, checkGraduationEligibility } from "@/lib/progress";
import { BADGE_DEFINITIONS } from "@/lib/badges";
import { Question, LEVELS, SliderExplorerQuestion } from "@/lib/types";
import { triggerCelebration } from "@/components/ui/Celebration";
import ProgressBar from "@/components/ui/ProgressBar";
import XpBadge from "@/components/ui/XpBadge";
import Button from "@/components/ui/Button";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import GraduationModal from "@/components/ui/GraduationModal";
import BucketSort from "@/components/interactions/BucketSort";
import DragArrange from "@/components/interactions/DragArrange";
import CardPicker from "@/components/interactions/CardPicker";
import BalanceScale from "@/components/interactions/BalanceScale";
import SliderExplorer from "@/components/interactions/SliderExplorer";
import MatchPairs from "@/components/interactions/MatchPairs";
import SwipeCards from "@/components/interactions/SwipeCards";
import BuildStack from "@/components/interactions/BuildStack";
import DecisionTree from "@/components/interactions/DecisionTree";
import TapMap from "@/components/interactions/TapMap";
import MoneyFlow from "@/components/interactions/MoneyFlow";

function QuestionRenderer({
  question,
  onAnswer,
  onProfile,
}: {
  question: Question;
  onAnswer: (correct: boolean) => void;
  onProfile?: (values: number[]) => void;
}) {
  switch (question.type) {
    case "bucket-sort":
      return <BucketSort question={question} onAnswer={onAnswer} />;
    case "drag-arrange":
      return <DragArrange question={question} onAnswer={onAnswer} />;
    case "card-picker":
      return <CardPicker question={question} onAnswer={onAnswer} />;
    case "balance-scale":
      return <BalanceScale question={question} onAnswer={onAnswer} />;
    case "slider-explorer":
      return <SliderExplorer question={question} onAnswer={onAnswer} onProfile={onProfile} />;
    case "match-pairs":
      return <MatchPairs question={question} onAnswer={onAnswer} />;
    case "swipe-cards":
      return <SwipeCards question={question} onAnswer={onAnswer} />;
    case "build-stack":
      return <BuildStack question={question} onAnswer={onAnswer} />;
    case "decision-tree":
      return <DecisionTree question={question} onAnswer={onAnswer} />;
    case "tap-map":
      return <TapMap question={question} onAnswer={onAnswer} />;
    case "money-flow":
      return <MoneyFlow question={question} onAnswer={onAnswer} />;
    default:
      return <div>Unknown question type</div>;
  }
}

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  const data = getLesson(moduleId, lessonId);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpGained, setXpGained] = useState(0);
  const [lastGain, setLastGain] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showGraduation, setShowGraduation] = useState(false);
  const answeringRef = useRef(false);
  const [baseXp, setBaseXp] = useState(0);

  useEffect(() => {
    setBaseXp(getProgress().xp);
  }, []);

  const totalQuestions = data?.lesson.questions.length ?? 0;

  // Called by SliderExplorer when user submits — captures profile data if question is tagged
  const handleProfile = useCallback((values: number[]) => {
    if (!data) return;
    const q = data.lesson.questions[currentIdx] as SliderExplorerQuestion;
    if (q.profileCapture) {
      const { field, sliderIndex } = q.profileCapture;
      updateBuyerProfile({ [field]: values[sliderIndex] });
    }
  }, [data, currentIdx]);

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (!data || answeringRef.current || finished) return;
      answeringRef.current = true;

      const q = data.lesson.questions[currentIdx];
      if (!q) { answeringRef.current = false; return; }
      const earned = correct ? q.xp : 0;

      const newCorrectCount = correctCount + (correct ? 1 : 0);
      const newXp = xpGained + earned;

      setCorrectCount(newCorrectCount);
      setXpGained(newXp);
      setLastGain(correct ? earned : 0);

      if (currentIdx + 1 >= totalQuestions) {
        const score = Math.round((newCorrectCount / totalQuestions) * 100);
        const prevProgress = getProgress();
        const prevLevel = prevProgress.level;
        const prevBadges = [...prevProgress.badges];
        const prevStreak = prevProgress.streak;

        const updated = recordLessonResult(moduleId, lessonId, score, newXp);

        // Celebration triggers
        if (updated.level > prevLevel) {
          setTimeout(() => triggerCelebration({
            type: "level-up",
            newLevel: updated.level,
            levelName: LEVELS[updated.level].name,
          }), 500);
        }

        const newBadges = updated.badges.filter((b) => !prevBadges.includes(b));
        newBadges.forEach((badgeId, i) => {
          const badge = BADGE_DEFINITIONS.find((b) => b.id === badgeId);
          if (badge) {
            setTimeout(() => triggerCelebration({
              type: "badge-unlock",
              badgeName: badge.name,
              badgeIcon: badge.icon,
              badgeTier: badge.tier,
            }), 800 + i * 600);
          }
        });

        if (updated.streak > prevStreak && [3, 7, 14, 30].includes(updated.streak)) {
          setTimeout(() => triggerCelebration({
            type: "streak-milestone",
            days: updated.streak,
          }), 1200);
        }

        // Graduation trigger — check after other celebrations
        if (checkGraduationEligibility(updated)) {
          setTimeout(() => setShowGraduation(true), 1800);
        }

        setFinished(true);
      } else {
        setCurrentIdx(currentIdx + 1);
      }

      setTimeout(() => { answeringRef.current = false; }, 200);
    },
    [currentIdx, correctCount, xpGained, totalQuestions, data, moduleId, lessonId, finished]
  );

  if (!data) {
    return <div className="p-8 text-center">Lesson not found</div>;
  }

  const { module: mod, lesson } = data;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const passed = score >= 70;

  if (finished) {
    return (
      <>
        <main className="min-h-screen bg-background flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-sm w-full text-center space-y-6"
          >
            <div
              className={`mx-auto w-20 h-20 rounded-3xl flex items-center justify-center ${
                passed ? "bg-success-light" : "bg-error-light"
              }`}
            >
              {passed ? (
                <Trophy weight="fill" className="w-10 h-10 text-success" />
              ) : (
                <Star weight="fill" className="w-10 h-10 text-error" />
              )}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-navy">
                {passed ? "Challenge Complete!" : "Keep Practicing!"}
              </h1>
              <p className="text-text-secondary mt-2">
                {passed
                  ? "Great work — you've mastered this challenge."
                  : "You need 70% to pass. Give it another go!"}
              </p>
            </div>

            <div className="flex justify-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-navy tabular-nums">{score}%</div>
                <div className="text-xs text-text-secondary font-medium">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold tabular-nums">+{xpGained}</div>
                <div className="text-xs text-text-secondary font-medium">XP Earned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-navy tabular-nums">{correctCount}/{totalQuestions}</div>
                <div className="text-xs text-text-secondary font-medium">Correct</div>
              </div>
            </div>

            <div className="space-y-3">
              {!passed && (
                <Button
                  onClick={() => {
                    setCurrentIdx(0);
                    setCorrectCount(0);
                    setXpGained(0);
                    setFinished(false);
                  }}
                  className="w-full"
                >
                  Try Again
                </Button>
              )}
              <Button
                onClick={() => router.push(`/learn/${moduleId}`)}
                variant={passed ? "primary" : "secondary"}
                className="w-full"
              >
                {passed ? "Continue" : "Back to Module"}
              </Button>
            </div>
          </motion.div>
        </main>

        <GraduationModal open={showGraduation} onClose={() => setShowGraduation(false)} />
      </>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="bg-surface border-b border-border px-4 py-3 sticky top-0 z-20">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => router.push(`/learn/${moduleId}`)}
              className="p-1 -ml-1 text-text-secondary hover:text-navy focus:outline-none"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              {lesson.title}
            </span>
            <XpBadge xp={baseXp + xpGained} gained={lastGain} />
          </div>
          <ProgressBar current={Math.min(currentIdx + 1, totalQuestions)} total={totalQuestions} />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
          >
            <ErrorBoundary key={`eb-${currentIdx}`}>
              {currentIdx < lesson.questions.length ? (
                <QuestionRenderer
                  question={lesson.questions[currentIdx]}
                  onAnswer={handleAnswer}
                  onProfile={handleProfile}
                />
              ) : null}
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
