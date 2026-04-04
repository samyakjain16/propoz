"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, House, Buildings, ChartLineUp, Sparkle } from "@phosphor-icons/react";
import Button from "@/components/ui/Button";
import { completeOnboarding } from "@/lib/progress";
import { AustralianState } from "@/lib/types";

const states: { id: AustralianState; name: string; short: string }[] = [
  { id: "NSW", name: "New South Wales", short: "NSW" },
  { id: "VIC", name: "Victoria", short: "VIC" },
  { id: "QLD", name: "Queensland", short: "QLD" },
  { id: "WA", name: "Western Australia", short: "WA" },
  { id: "SA", name: "South Australia", short: "SA" },
  { id: "TAS", name: "Tasmania", short: "TAS" },
  { id: "ACT", name: "Australian Capital Territory", short: "ACT" },
  { id: "NT", name: "Northern Territory", short: "NT" },
];

const features = [
  { icon: ChartLineUp, text: "Interactive challenges, not boring lectures" },
  { icon: Buildings, text: "Real Australian property scenarios" },
  { icon: Sparkle, text: "Personalised to your state's rules" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<AustralianState | null>(null);

  function handleContinue() {
    if (!selected) return;
    completeOnboarding(selected);
    router.push("/learn");
  }

  return (
    <main className="min-h-screen flex">
      {/* Left panel — branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] bg-navy text-white flex-col justify-center px-16 py-12 relative overflow-hidden">
        {/* Background photo */}
        <img
          src="/images/properties/modern-house.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="max-w-md relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-8">
            <House weight="fill" className="w-7 h-7 text-white" />
          </div>

          <h1 className="text-4xl font-extrabold leading-tight mb-4">
            Learn property investing the smart way.
          </h1>
          <p className="text-lg text-white/60 mb-10">
            Master Australian property investment through bite-sized interactive
            challenges. No jargon, no fluff — just practical knowledge.
          </p>

          <div className="space-y-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <f.icon weight="fill" className="w-5 h-5 text-primary-light" />
                </div>
                <span className="text-sm font-medium text-white/80">
                  {f.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — state selection */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-8"
        >
          {/* Mobile-only header */}
          <div className="lg:hidden text-center space-y-3">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center">
              <House weight="fill" className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-navy">
              Welcome to Property Learner
            </h1>
          </div>

          {/* Desktop header */}
          <div className="hidden lg:block space-y-1">
            <h2 className="text-2xl font-bold text-navy">
              Select your state
            </h2>
            <p className="text-text-secondary">
              Property rules differ by state. We'll personalise your experience.
            </p>
          </div>

          {/* Mobile subtitle */}
          <p className="lg:hidden text-text-secondary text-center">
            Property rules differ by state. Select yours to get started.
          </p>

          {/* State Grid */}
          <div className="grid grid-cols-2 gap-3">
            {states.map((s) => (
              <motion.button
                key={s.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(s.id)}
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all
                  ${
                    selected === s.id
                      ? "border-primary bg-primary-light text-primary-dark"
                      : "border-border bg-surface text-navy hover:border-primary/40"
                  }
                `}
              >
                <MapPin
                  weight={selected === s.id ? "fill" : "regular"}
                  className="w-5 h-5 shrink-0"
                />
                <div>
                  <div className="font-semibold text-sm">{s.short}</div>
                  <div className="text-xs text-text-secondary">{s.name}</div>
                </div>
              </motion.button>
            ))}
          </div>

          <Button
            onClick={handleContinue}
            disabled={!selected}
            className="w-full py-4 text-lg"
          >
            Start Learning
          </Button>

          <p className="text-xs text-text-secondary text-center">
            You can change your state anytime in settings
          </p>
        </motion.div>
      </div>
    </main>
  );
}
