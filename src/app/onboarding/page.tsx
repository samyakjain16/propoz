"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, House, Buildings, ChartLineUp, Sparkle, Clock, Target, ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import Button from "@/components/ui/Button";
import { completeOnboarding } from "@/lib/progress";
import { AustralianState, BuyingTimeline, InvestmentGoal } from "@/lib/types";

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

const timelines: { id: BuyingTimeline; label: string; sub: string; icon: string }[] = [
  { id: "researching", label: "Just researching", sub: "No rush — building knowledge", icon: "📚" },
  { id: "6-12 months", label: "6–12 months", sub: "Getting serious soon", icon: "📅" },
  { id: "ready-now", label: "Ready to buy now", sub: "Actively looking", icon: "🔑" },
];

const goals: { id: InvestmentGoal; label: string; sub: string; icon: string }[] = [
  { id: "first-home", label: "First Home Buyer", sub: "Getting on the ladder", icon: "🏡" },
  { id: "investor", label: "Property Investor", sub: "Building a portfolio", icon: "📈" },
  { id: "both", label: "Both", sub: "Owner-occupier + investor", icon: "🎯" },
];

const features = [
  { icon: ChartLineUp, text: "Interactive challenges, not boring lectures" },
  { icon: Buildings, text: "Real Australian property scenarios" },
  { icon: Sparkle, text: "Personalised to your state's rules" },
];

const slideVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<AustralianState | null>(null);
  const [timeline, setTimeline] = useState<BuyingTimeline | null>(null);
  const [goal, setGoal] = useState<InvestmentGoal | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  function handleStep1() {
    if (!selected) return;
    setStep(2);
  }

  function handleStep2() {
    if (!timeline) return;
    setStep(3);
  }

  function handleStep3() {
    if (!goal) return;
    setStep(4);
  }

  function handleFinish() {
    if (!selected || !timeline || !goal || !termsAccepted) return;
    completeOnboarding(selected, timeline, goal, termsAccepted);
    router.push("/learn");
  }

  return (
    <main className="min-h-screen flex">
      {/* Left panel — branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] bg-navy text-white flex-col justify-center px-16 py-12 relative overflow-hidden">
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
                <span className="text-sm font-medium text-white/80">{f.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-hidden">
        <div className="max-w-md w-full">
          {/* Step indicator */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  s <= step ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="space-y-6"
              >
                {/* Mobile header */}
                <div className="lg:hidden text-center space-y-3 mb-2">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center">
                    <House weight="fill" className="w-8 h-8 text-primary" />
                  </div>
                  <h1 className="text-2xl font-bold text-navy">Welcome to Property Learner</h1>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <MapPin weight="fill" className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-navy">Where are you based?</h2>
                  </div>
                  <p className="text-text-secondary text-sm">Property rules differ by state — we'll personalise your experience.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {states.map((s) => (
                    <motion.button
                      key={s.id}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelected(s.id)}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all focus:outline-none ${
                        selected === s.id
                          ? "border-primary bg-primary-light text-primary-dark"
                          : "border-border bg-surface text-navy hover:border-primary/40"
                      }`}
                    >
                      <MapPin weight={selected === s.id ? "fill" : "regular"} className="w-5 h-5 shrink-0" />
                      <div>
                        <div className="font-semibold text-sm">{s.short}</div>
                        <div className="text-xs text-text-secondary">{s.name}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <Button onClick={handleStep1} disabled={!selected} className="w-full py-4 text-base">
                  Continue <ArrowRight className="w-4 h-4 inline ml-1" weight="bold" />
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Clock weight="fill" className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-navy">When are you thinking of buying?</h2>
                  </div>
                  <p className="text-text-secondary text-sm">This helps us show you the most relevant content.</p>
                </div>

                <div className="space-y-3">
                  {timelines.map((t) => (
                    <motion.button
                      key={t.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setTimeline(t.id)}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all focus:outline-none ${
                        timeline === t.id
                          ? "border-primary bg-primary-light"
                          : "border-border bg-surface hover:border-primary/40"
                      }`}
                    >
                      <span className="text-2xl">{t.icon}</span>
                      <div>
                        <div className="font-semibold text-navy text-sm">{t.label}</div>
                        <div className="text-xs text-text-secondary">{t.sub}</div>
                      </div>
                      {timeline === t.id && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <Button onClick={handleStep2} disabled={!timeline} className="w-full py-4 text-base">
                  Continue <ArrowRight className="w-4 h-4 inline ml-1" weight="bold" />
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Target weight="fill" className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-navy">What's your main focus?</h2>
                  </div>
                  <p className="text-text-secondary text-sm">We'll tailor which scenarios feel most relevant to you.</p>
                </div>

                <div className="space-y-3">
                  {goals.map((g) => (
                    <motion.button
                      key={g.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setGoal(g.id)}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all focus:outline-none ${
                        goal === g.id
                          ? "border-primary bg-primary-light"
                          : "border-border bg-surface hover:border-primary/40"
                      }`}
                    >
                      <span className="text-2xl">{g.icon}</span>
                      <div>
                        <div className="font-semibold text-navy text-sm">{g.label}</div>
                        <div className="text-xs text-text-secondary">{g.sub}</div>
                      </div>
                      {goal === g.id && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <Button onClick={handleStep3} disabled={!goal} className="w-full py-4 text-base">
                  Continue <ArrowRight className="w-4 h-4 inline ml-1" weight="bold" />
                </Button>
              </motion.div>
            )}
            {step === 4 && (
              <motion.div
                key="step4"
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck weight="fill" className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-navy">One last thing</h2>
                  </div>
                  <p className="text-text-secondary text-sm">
                    We take your privacy seriously. Please review and accept before starting.
                  </p>
                </div>

                <div className="bg-surface border border-border rounded-2xl p-5 space-y-3 text-sm text-navy/80 leading-relaxed">
                  <p>
                    By continuing, you agree that your learning progress and profile data
                    (including any contact details you add) may be used to personalise your
                    experience and, if you choose, to connect you with Australian mortgage
                    brokers or buyer's agents.
                  </p>
                  <p className="text-text-secondary text-xs">
                    We never sell your data. You can delete your profile at any time from
                    your profile settings.
                  </p>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setTermsAccepted((v) => !v)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all focus:outline-none ${
                    termsAccepted
                      ? "border-primary bg-primary-light"
                      : "border-border bg-surface hover:border-primary/40"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                      termsAccepted ? "border-primary bg-primary" : "border-border"
                    }`}
                  >
                    {termsAccepted && (
                      <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-navy">
                    I agree to the Privacy Policy and Terms of Use
                  </span>
                </motion.button>

                <Button onClick={handleFinish} disabled={!termsAccepted} className="w-full py-4 text-base">
                  Start Learning 🚀
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
