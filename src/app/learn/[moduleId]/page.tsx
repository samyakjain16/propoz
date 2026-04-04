"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Lock,
  Crown,
  Star,
  Play,
} from "@phosphor-icons/react";
import { getModule } from "@/data/modules";
import { getProgress, isModuleUnlocked } from "@/lib/progress";
import { UserProgress } from "@/lib/types";
import ProgressBar from "@/components/ui/ProgressBar";

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const mod = getModule(moduleId);
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (!mod) return <div className="p-8 text-center">Module not found</div>;
  if (!progress) return null;

  if (!isModuleUnlocked(mod.number, progress)) {
    router.replace("/learn");
    return null;
  }

  // Premium gate — DEV: disabled for testing
  // eslint-disable-next-line no-constant-condition
  if (false as boolean && !mod.free) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-6"
        >
          {/* Module image */}
          {mod.image && (
            <div className="relative h-48 rounded-3xl overflow-hidden mx-auto">
              <img src={mod.image} alt={mod.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-xs font-bold text-white/60 uppercase tracking-wider">Module {mod.number}</span>
                <h2 className="text-xl font-bold text-white">{mod.title}</h2>
              </div>
            </div>
          )}

          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
            <Crown weight="fill" className="w-8 h-8 text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-navy">Premium Module</h1>
            <p className="text-text-secondary mt-2 leading-relaxed">
              {mod.description}. Unlock all premium modules, unlimited hearts, and certificates.
            </p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <div className="text-lg font-bold text-navy">Upgrade to Premium</div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-3xl font-black text-navy">$9.99</span>
              <span className="text-text-secondary">/month</span>
            </div>
            <div className="text-sm text-text-secondary">or $89/year (save 26%)</div>
            <ul className="text-sm text-left space-y-2 text-navy">
              {["All 12+ modules unlocked", "Unlimited hearts", "Interactive scenario simulators", "Certificate of completion", "Weak-area analytics"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Star weight="fill" className="w-4 h-4 text-amber-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-shadow">
            Start Free Trial
          </button>

          <button
            onClick={() => router.push("/learn")}
            className="text-sm text-text-secondary hover:text-navy"
          >
            ← Back to free modules
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-surface border-b border-border px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => router.push("/learn")}
            className="flex items-center gap-2 text-text-secondary hover:text-navy mb-3 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to modules
          </button>
          <div>
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Module {mod.number}
            </span>
            <h1 className="text-2xl font-bold text-navy">{mod.title}</h1>
            <p className="text-sm text-text-secondary mt-1">
              {mod.description}
            </p>
          </div>
        </div>
      </div>

      {/* Lessons */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        {mod.lessons.map((lesson, index) => {
          const key = `${mod.id}/${lesson.id}`;
          const lp = progress.lessons[key];
          const completed = lp?.completed;

          // Lesson is accessible if: first lesson, or previous lesson completed
          const prevKey =
            index > 0 ? `${mod.id}/${mod.lessons[index - 1].id}` : null;
          const prevCompleted = !prevKey || progress.lessons[prevKey]?.completed;
          const accessible = true; // DEV: all lessons unlocked for testing

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <button
                onClick={() =>
                  accessible &&
                  router.push(`/learn/${mod.id}/${lesson.id}`)
                }
                disabled={!accessible}
                className={`
                  w-full text-left rounded-xl border-2 p-4 transition-all flex items-center gap-4
                  ${
                    !accessible
                      ? "border-border bg-muted opacity-50 cursor-not-allowed"
                      : completed
                      ? "border-success/40 bg-success-light/20 hover:border-success"
                      : "border-border bg-surface hover:border-primary"
                  }
                `}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    !accessible
                      ? "bg-muted"
                      : completed
                      ? "bg-success-light"
                      : "bg-primary-light"
                  }`}
                >
                  {!accessible ? (
                    <Lock className="w-5 h-5 text-text-secondary" />
                  ) : completed ? (
                    <CheckCircle
                      weight="fill"
                      className="w-5 h-5 text-success"
                    />
                  ) : (
                    <Play weight="fill" className="w-5 h-5 text-primary" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                    Lesson {index + 1}
                  </div>
                  <h3 className="font-semibold text-navy">{lesson.title}</h3>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {lesson.description}
                  </p>
                  {lp && (
                    <div className="text-xs mt-1 font-semibold text-text-secondary tabular-nums">
                      Best: {lp.bestScore}% · {lp.xpEarned} XP
                    </div>
                  )}
                </div>

                <div className="text-xs text-text-secondary font-medium">
                  {lesson.questions.length} Qs
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
