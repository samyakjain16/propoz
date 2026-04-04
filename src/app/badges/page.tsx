"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy } from "@phosphor-icons/react";
import { BADGE_DEFINITIONS } from "@/lib/badges";
import { getProgress } from "@/lib/progress";
import { UserProgress } from "@/lib/types";
import { BadgeCard } from "@/components/ui/Badge";

export default function BadgesPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (!progress) return null;

  const unlocked = BADGE_DEFINITIONS.filter((b) => progress.badges.includes(b.id));
  const locked = BADGE_DEFINITIONS.filter((b) => !progress.badges.includes(b.id));

  return (
    <main className="min-h-screen bg-background pb-24">
      <div className="bg-surface border-b border-border px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => router.push("/learn")}
            className="flex items-center gap-2 text-text-secondary hover:text-navy mb-3 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <Trophy weight="fill" className="w-7 h-7 text-gold" />
            <div>
              <h1 className="text-2xl font-bold text-navy">Achievements</h1>
              <p className="text-sm text-text-secondary">
                {unlocked.length} / {BADGE_DEFINITIONS.length} unlocked
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-8">
        {/* Unlocked */}
        {unlocked.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-navy mb-4">Unlocked</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {unlocked.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <BadgeCard badge={badge} unlocked />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Locked */}
        <div>
          <h2 className="text-lg font-bold text-navy mb-4">
            {unlocked.length > 0 ? "Keep Going" : "Badges to Earn"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {locked.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <BadgeCard badge={badge} unlocked={false} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
