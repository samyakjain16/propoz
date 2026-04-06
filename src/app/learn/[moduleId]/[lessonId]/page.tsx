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
import CostXray from "@/components/interactions/CostXray";
import LeverageCompare from "@/components/interactions/LeverageCompare";
import EquitySqueeze from "@/components/interactions/EquitySqueeze";
import StoryMap from "@/components/interactions/StoryMap";
import RedlineReveal from "@/components/interactions/RedlineReveal";
import DealScanner from "@/components/interactions/DealScanner";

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
    case "cost-xray":
      return <CostXray question={question} onAnswer={onAnswer} />;
    case "leverage-compare":
      return <LeverageCompare question={question} onAnswer={onAnswer} />;
    case "equity-squeeze":
      return <EquitySqueeze question={question} onAnswer={onAnswer} />;
    case "story-map":
      return <StoryMap question={question} onAnswer={onAnswer} />;
    case "redline-reveal":
      return <RedlineReveal question={question} onAnswer={onAnswer} />;
    case "deal-scanner":
      return <DealScanner question={question} onAnswer={onAnswer} />;
    default:
      return <div>Unknown question type</div>;
  }
}

// ── SVG Illustrations ────────────────────────────────────

function starPath(cx: number, cy: number, r: number): string {
  const pts = [0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
    const rad = (deg * Math.PI) / 180;
    const radius = i % 2 === 0 ? r : r * 0.4;
    return `${cx + Math.cos(rad) * radius},${cy + Math.sin(rad) * radius}`;
  });
  return `M ${pts.join(" L ")} Z`;
}

function PassIllustration() {
  return (
    <div className="relative mx-auto" style={{ width: 240, height: 180 }}>
      <svg viewBox="0 0 240 180" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="sunGlowPass" cx="50%" cy="53%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background glow */}
        <circle cx="120" cy="95" r="84" fill="url(#sunGlowPass)" />

        {/* Rotating sun rays */}
        <g transform="translate(120, 95)">
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
              const rad = (deg * Math.PI) / 180;
              const inner = i % 2 === 0 ? 44 : 50;
              const outer = i % 2 === 0 ? 76 : 68;
              return (
                <line
                  key={deg}
                  x1={Math.cos(rad) * inner} y1={Math.sin(rad) * inner}
                  x2={Math.cos(rad) * outer} y2={Math.sin(rad) * outer}
                  stroke="#F59E0B"
                  strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
                  strokeLinecap="round"
                  opacity={i % 2 === 0 ? 0.65 : 0.35}
                />
              );
            })}
          </motion.g>
        </g>

        {/* House — slides up on mount */}
        <motion.g
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 140, damping: 14 }}
        >
          {/* Roof */}
          <polygon points="55,110 120,63 185,110" fill="#0F766E" />
          {/* Chimney */}
          <rect x="148" y="72" width="10" height="20" rx="2" fill="#0D9488" />
          {/* House body */}
          <rect x="68" y="110" width="104" height="55" rx="5" fill="#0D9488" />
          {/* Door */}
          <rect x="100" y="130" width="30" height="35" rx="3" fill="#CCFBF1" />
          <circle cx="127" cy="148" r="2" fill="#0F766E" />
          {/* Windows */}
          <rect x="74" y="118" width="23" height="17" rx="3" fill="#CCFBF1" />
          <line x1="85.5" y1="118" x2="85.5" y2="135" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <line x1="74" y1="126.5" x2="97" y2="126.5" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <rect x="143" y="118" width="23" height="17" rx="3" fill="#CCFBF1" />
          <line x1="154.5" y1="118" x2="154.5" y2="135" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          <line x1="143" y1="126.5" x2="166" y2="126.5" stroke="#0D9488" strokeWidth="1.5" opacity="0.5" />
          {/* Ground */}
          <line x1="28" y1="165" x2="212" y2="165" stroke="#E7E5E4" strokeWidth="2.5" strokeLinecap="round" />
          {/* Ground dots */}
          <circle cx="55" cy="168" r="2.5" fill="#E7E5E4" />
          <circle cx="185" cy="168" r="2.5" fill="#E7E5E4" />
        </motion.g>

        {/* Sparkle stars */}
        {[
          { x: 30, y: 52, r: 7, delay: 0.3 },
          { x: 198, y: 44, r: 5.5, delay: 0.5 },
          { x: 40, y: 140, r: 5, delay: 0.65 },
          { x: 204, y: 132, r: 6.5, delay: 0.42 },
          { x: 130, y: 33, r: 4.5, delay: 0.58 },
        ].map((s, i) => (
          <motion.path
            key={i}
            d={starPath(s.x, s.y, s.r)}
            fill="#F59E0B"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: s.delay, type: "spring", stiffness: 220, damping: 12 }}
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          />
        ))}
      </svg>
    </div>
  );
}

function FailIllustration() {
  return (
    <div className="relative mx-auto" style={{ width: 240, height: 180 }}>
      <svg viewBox="0 0 240 180" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="roseGlowFail" cx="50%" cy="53%" r="50%">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background glow */}
        <circle cx="120" cy="95" r="80" fill="url(#roseGlowFail)" />
        {/* Dashed motivational ring */}
        <circle cx="120" cy="95" r="70" fill="none" stroke="#F43F5E" strokeWidth="1.5"
          strokeDasharray="7 5" opacity="0.3" />

        {/* House (muted colors) */}
        <motion.g
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 140, damping: 14 }}
        >
          <polygon points="55,110 120,63 185,110" fill="#94A3B8" />
          <rect x="68" y="110" width="104" height="55" rx="5" fill="#CBD5E1" />
          <rect x="100" y="130" width="30" height="35" rx="3" fill="#E2E8F0" />
          <rect x="74" y="118" width="23" height="17" rx="3" fill="#E2E8F0" />
          <rect x="143" y="118" width="23" height="17" rx="3" fill="#E2E8F0" />
          <line x1="28" y1="165" x2="212" y2="165" stroke="#E7E5E4" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>
      </svg>

      {/* Floating question mark (HTML overlay) */}
      <motion.div
        className="absolute"
        style={{ top: 14, left: "50%", x: "-50%" }}
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-11 h-11 rounded-full bg-rose-50 border-2 border-rose-200 shadow-md flex items-center justify-center">
          <span className="text-2xl font-black text-rose-400 leading-none">?</span>
        </div>
      </motion.div>

      {/* Pulsing dots — try again indicator */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-rose-300"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.38 }}
          />
        ))}
      </div>
    </div>
  );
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
              badgeId: badge.id,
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
        <main
          className="min-h-screen flex items-center justify-center px-4"
          style={{
            background: passed
              ? "linear-gradient(160deg, #ECFDF5 0%, #F0FDF9 40%, #FAFAF9 100%)"
              : "linear-gradient(160deg, #FFF1F2 0%, #FFF5F5 40%, #FAFAF9 100%)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="max-w-sm w-full text-center space-y-6"
          >
            {/* SVG Illustration */}
            {passed ? <PassIllustration /> : <FailIllustration />}

            <div>
              <h1 className="text-3xl font-black text-navy tracking-tight">
                {passed ? "Challenge Complete!" : "Keep Practicing!"}
              </h1>
              <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                {passed
                  ? "Great work — you've mastered this challenge."
                  : "You need 70% to pass. Give it another go!"}
              </p>
            </div>

            {/* Stats — glassmorphism cards */}
            <div className="flex justify-center gap-3">
              {[
                { value: `${score}%`, label: "Score", color: passed ? "text-success" : "text-error" },
                { value: `+${xpGained}`, label: "XP Earned", color: "text-gold" },
                { value: `${correctCount}/${totalQuestions}`, label: "Correct", color: "text-navy" },
              ].map(({ value, label, color }) => (
                <div
                  key={label}
                  className="flex-1 rounded-2xl px-3 py-4 border border-white/70 shadow-sm"
                  style={{ background: "rgba(255,255,255,0.65)", backdropFilter: "blur(12px)" }}
                >
                  <div className={`text-2xl font-black tabular-nums ${color}`}>{value}</div>
                  <div className="text-[11px] text-text-secondary font-semibold mt-0.5">{label}</div>
                </div>
              ))}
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
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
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
