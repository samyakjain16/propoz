# Lead-Gen Core Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire the lead-gen pipeline: capture user contact details, add consent at onboarding, redesign the GraduationModal with a smart collect→CTA→confirm flow, and add an exclusive broker module that unlocks on opt-in.

**Architecture:** User identity fields (name, email, phone, termsAccepted) go directly on `UserProgress`. The GraduationModal reads progress from localStorage on open and decides whether to show a contact-collect form first or skip straight to the Yes/No CTA. Module 13 is always visible in the module map but gated behind `buyerProfile.graduationOptedIn` via `isModuleUnlocked`. No backend — everything persists in localStorage.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Framer Motion 11, Phosphor Icons, Tailwind CSS 4, localStorage (via existing `src/lib/progress.ts` helpers).

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `src/lib/types.ts` | Modify | Add `name?`, `email?`, `phone?`, `termsAccepted?` to `UserProgress`; add `exclusive?: boolean` to `Module` |
| `src/lib/progress.ts` | Modify | Update `DEFAULT_PROGRESS`, migration, `completeOnboarding` signature, `isModuleUnlocked` signature, add `updateUserInfo` helper |
| `src/app/onboarding/page.tsx` | Modify | Add step 4 (T&C consent checkbox), update step indicator, update finish call |
| `src/app/profile/page.tsx` | Modify | Add "Contact Details" editable section for name, email, phone |
| `src/components/ui/GraduationModal.tsx` | Rewrite | Smart 3-view flow: collect → cta → confirmed |
| `src/data/modules/module-13-broker-exclusive.ts` | Create | Exclusive module content |
| `src/data/modules/index.ts` | Modify | Import and include module 13 |
| `src/app/learn/page.tsx` | Modify | Update `isModuleUnlocked(mod.number, …)` call to `isModuleUnlocked(mod, …)` |

---

## Task 1: Update Types

**Files:**
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Add user identity fields to `UserProgress` (line 322)**

Replace the existing `UserProgress` interface:

```ts
export interface UserProgress {
  state: AustralianState;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string;
  hearts: number;
  heartsLastRefill: string;
  dailyChallengeDate: string;
  lessons: Record<string, LessonProgress>;
  badges: string[];
  buyerProfile: BuyerProfile;
  // User identity — collected in profile / graduation modal
  name?: string;
  email?: string;
  phone?: string;
  termsAccepted?: boolean;
}
```

- [ ] **Step 2: Add `exclusive` flag to `Module` (line 283)**

Replace the existing `Module` interface:

```ts
export interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  image: string;
  free: boolean;
  exclusive?: boolean; // only accessible after broker opt-in
  lessons: Lesson[];
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: no new errors (zero output or same errors as before).

- [ ] **Step 4: Commit**

```bash
git add src/lib/types.ts
git commit -m "feat: add user identity fields and exclusive module flag to types"
```

---

## Task 2: Update progress.ts Helpers

**Files:**
- Modify: `src/lib/progress.ts`

- [ ] **Step 1: Update `DEFAULT_PROGRESS` to include new fields (line 7)**

Replace:
```ts
const DEFAULT_PROGRESS: UserProgress = {
  state: "NSW",
  xp: 0,
  level: 0,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: "",
  hearts: MAX_HEARTS,
  heartsLastRefill: "",
  dailyChallengeDate: "",
  lessons: {},
  badges: [],
  buyerProfile: {},
};
```

With:
```ts
const DEFAULT_PROGRESS: UserProgress = {
  state: "NSW",
  xp: 0,
  level: 0,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: "",
  hearts: MAX_HEARTS,
  heartsLastRefill: "",
  dailyChallengeDate: "",
  lessons: {},
  badges: [],
  buyerProfile: {},
  name: undefined,
  email: undefined,
  phone: undefined,
  termsAccepted: false,
};
```

- [ ] **Step 2: Update `getProgress()` migration block (lines 29–40)**

Replace:
```ts
    return {
      ...DEFAULT_PROGRESS,
      ...p,
      hearts: p.hearts ?? MAX_HEARTS,
      heartsLastRefill: p.heartsLastRefill ?? "",
      dailyChallengeDate: p.dailyChallengeDate ?? "",
      longestStreak: p.longestStreak ?? p.streak ?? 0,
      buyerProfile: p.buyerProfile ?? {},
    };
```

With:
```ts
    return {
      ...DEFAULT_PROGRESS,
      ...p,
      hearts: p.hearts ?? MAX_HEARTS,
      heartsLastRefill: p.heartsLastRefill ?? "",
      dailyChallengeDate: p.dailyChallengeDate ?? "",
      longestStreak: p.longestStreak ?? p.streak ?? 0,
      buyerProfile: p.buyerProfile ?? {},
      termsAccepted: p.termsAccepted ?? false,
    };
```

- [ ] **Step 3: Update `completeOnboarding` to accept `termsAccepted` (line 52)**

Replace:
```ts
export function completeOnboarding(
  state: AustralianState,
  timeline: BuyingTimeline,
  goal: InvestmentGoal
): UserProgress {
  const today = new Date().toISOString().split("T")[0];
  const progress: UserProgress = {
    ...DEFAULT_PROGRESS,
    state,
    lastActiveDate: today,
    heartsLastRefill: today,
    buyerProfile: { timeline, goal },
  };
  saveProgress(progress);
  return progress;
}
```

With:
```ts
export function completeOnboarding(
  state: AustralianState,
  timeline: BuyingTimeline,
  goal: InvestmentGoal,
  termsAccepted: boolean
): UserProgress {
  const today = new Date().toISOString().split("T")[0];
  const progress: UserProgress = {
    ...DEFAULT_PROGRESS,
    state,
    lastActiveDate: today,
    heartsLastRefill: today,
    termsAccepted,
    buyerProfile: { timeline, goal },
  };
  saveProgress(progress);
  return progress;
}
```

- [ ] **Step 4: Change `isModuleUnlocked` signature to accept a `Module` object (line 219)**

First add the `Module` import at the top of the file alongside existing imports:
```ts
import { UserProgress, AustralianState, LessonProgress, LEVELS, MAX_HEARTS, BuyerProfile, BuyingTimeline, InvestmentGoal, Module } from "./types";
```

Then replace the function:
```ts
export function isModuleUnlocked(mod: Module, progress: UserProgress): boolean {
  if (mod.exclusive) {
    return !!progress.buyerProfile.graduationOptedIn;
  }
  return true;
}
```

- [ ] **Step 5: Add `updateUserInfo` helper at the end of the Buyer Profile section (after line 191)**

```ts
export function updateUserInfo(update: { name?: string; email?: string; phone?: string }): UserProgress {
  const progress = getProgress();
  const updated: UserProgress = { ...progress, ...update };
  saveProgress(updated);
  return updated;
}
```

- [ ] **Step 6: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: errors only about callers of `isModuleUnlocked` and `completeOnboarding` (fixed in next tasks).

- [ ] **Step 7: Commit**

```bash
git add src/lib/progress.ts
git commit -m "feat: update progress helpers for user identity, terms, and exclusive module gating"
```

---

## Task 3: Add T&C Consent Step to Onboarding

**Files:**
- Modify: `src/app/onboarding/page.tsx`

- [ ] **Step 1: Add `termsAccepted` state and `ShieldCheck` icon import**

At the top of the file, add `ShieldCheck` to the phosphor import:
```ts
import { MapPin, House, Buildings, ChartLineUp, Sparkle, Clock, Target, ArrowRight, ShieldCheck } from "@phosphor-icons/react";
```

Inside `OnboardingPage()`, add state after the existing state declarations:
```ts
const [termsAccepted, setTermsAccepted] = useState(false);
```

- [ ] **Step 2: Add `handleStep3` function and update `handleFinish`**

Add `handleStep3` before `handleFinish`:
```ts
function handleStep3() {
  if (!goal) return;
  setStep(4);
}
```

Update `handleFinish`:
```ts
function handleFinish() {
  if (!selected || !timeline || !goal || !termsAccepted) return;
  completeOnboarding(selected, timeline, goal, termsAccepted);
  router.push("/learn");
}
```

- [ ] **Step 3: Update step indicator from 3 to 4 dots (line 112)**

Replace:
```tsx
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((s) => (
```

With:
```tsx
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
```

- [ ] **Step 4: Update step 3 button to "Continue" → step 4 instead of finishing**

Replace the step 3 button (currently the "Start Learning 🚀" button):
```tsx
                <Button onClick={handleStep3} disabled={!goal} className="w-full py-4 text-base">
                  Continue <ArrowRight className="w-4 h-4 inline ml-1" weight="bold" />
                </Button>

                <p className="text-xs text-text-secondary text-center">
                  You can update your preferences anytime in settings
                </p>
```

- [ ] **Step 5: Add step 4 (T&C consent) JSX — add after the closing `}` of step 3 block, before `</AnimatePresence>`**

```tsx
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
```

- [ ] **Step 6: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: no errors for onboarding (completeOnboarding now matches).

- [ ] **Step 7: Commit**

```bash
git add src/app/onboarding/page.tsx
git commit -m "feat: add terms & privacy consent as step 4 of onboarding"
```

---

## Task 4: Add Contact Fields to Profile Page

**Files:**
- Modify: `src/app/profile/page.tsx`

- [ ] **Step 1: Add new imports**

Add to the existing phosphor import at line 7:
```ts
import {
  ArrowLeft,
  ArrowRight,
  Fire,
  BookOpen,
  Medal,
  Lock,
  CheckCircle,
  Target,
  CurrencyDollar,
  Wallet,
  Receipt,
  PencilSimple,
  User,
  EnvelopeSimple,
  Phone,
  FloppyDisk,
} from "@phosphor-icons/react";
```

Add `updateUserInfo` to the progress import:
```ts
import { getProgress, updateBuyerProfile, updateUserInfo } from "@/lib/progress";
```

- [ ] **Step 2: Add contact edit state variables inside `ProfilePage()` after `showTimelineEdit` state**

```ts
const [showContactEdit, setShowContactEdit] = useState(false);
const [contactName, setContactName] = useState("");
const [contactEmail, setContactEmail] = useState("");
const [contactPhone, setContactPhone] = useState("");
```

Initialize contact fields when progress loads — update the `useEffect` (currently at line 88):

```ts
  useEffect(() => {
    const p = getProgress();
    setProgress(p);
    setContactName(p.name ?? "");
    setContactEmail(p.email ?? "");
    setContactPhone(p.phone ?? "");
  }, []);
```

- [ ] **Step 3: Add `saveContact` handler inside `ProfilePage()`**

```ts
function saveContact() {
  const updated = updateUserInfo({
    name: contactName.trim() || undefined,
    email: contactEmail.trim() || undefined,
    phone: contactPhone.trim() || undefined,
  });
  setProgress(updated);
  setShowContactEdit(false);
}
```

- [ ] **Step 4: Add "Contact Details" section to JSX — insert between the "Buyer Readiness" section and the "Module Progress" section**

Find the closing `)}` of the Buyer Readiness `{hasProfile && (...)}` block (around line 343) and add the new section after it:

```tsx
        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.31 }}
          className="bg-surface rounded-2xl border border-border shadow-[0_2px_8px_rgba(0,0,0,0.07)] p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">
              Contact Details
            </div>
            <button
              onClick={() => setShowContactEdit((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-dark transition-colors focus:outline-none"
            >
              <PencilSimple className="w-3 h-3" weight="bold" />
              {showContactEdit ? "Cancel" : "Edit"}
            </button>
          </div>

          {!showContactEdit ? (
            <div className="space-y-2">
              {[
                { icon: User, label: progress.name || "Name not set", muted: !progress.name },
                { icon: EnvelopeSimple, label: progress.email || "Email not set", muted: !progress.email },
                { icon: Phone, label: progress.phone || "Phone not set", muted: !progress.phone },
              ].map(({ icon: Icon, label, muted }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm">
                  <Icon className={`w-4 h-4 shrink-0 ${muted ? "text-text-secondary/40" : "text-primary"}`} />
                  <span className={muted ? "text-text-secondary/50 italic" : "text-navy font-medium"}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-3 overflow-hidden"
            >
              {[
                { icon: User, placeholder: "Full name", value: contactName, onChange: setContactName },
                { icon: EnvelopeSimple, placeholder: "Email address", value: contactEmail, onChange: setContactEmail, type: "email" },
                { icon: Phone, placeholder: "Phone number", value: contactPhone, onChange: setContactPhone, type: "tel" },
              ].map(({ icon: Icon, placeholder, value, onChange, type }) => (
                <div key={placeholder} className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-2.5 focus-within:border-primary transition-colors">
                  <Icon className="w-4 h-4 text-text-secondary shrink-0" />
                  <input
                    type={type ?? "text"}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                  />
                </div>
              ))}
              <button
                onClick={saveContact}
                className="w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-bold py-3 rounded-xl hover:bg-primary-dark transition-colors focus:outline-none"
              >
                <FloppyDisk className="w-4 h-4" weight="bold" />
                Save Details
              </button>
            </motion.div>
          )}
        </motion.div>
```

- [ ] **Step 5: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/profile/page.tsx
git commit -m "feat: add editable contact details section to profile page"
```

---

## Task 5: Redesign GraduationModal — Smart 3-View Flow

**Files:**
- Modify: `src/components/ui/GraduationModal.tsx`

- [ ] **Step 1: Fully replace GraduationModal.tsx**

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, User, ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { getProgress, saveProgress, dismissGraduationOffer } from "@/lib/progress";
import { UserProgress } from "@/lib/types";
import { ParticleBurst } from "./Particles";

type View = "collect" | "cta" | "confirmed";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GraduationModal({ open, onClose }: Props) {
  const [view, setView] = useState<View>("collect");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [progress, setProgress] = useState<UserProgress | null>(null);
  // Initialise on open
  useEffect(() => {
    if (!open) return;
    const p = getProgress();
    setProgress(p);
    setName(p.name ?? "");
    setPhone(p.phone ?? "");
    const hasContact = !!(p.name?.trim()) && !!(p.phone?.trim());
    setView(hasContact ? "cta" : "collect");
    setSubmitting(false);
  }, [open]);

  function handleCollectSubmit() {
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    const p = getProgress();
    const updated = { ...p, name: name.trim(), phone: phone.trim() };
    saveProgress(updated);
    setProgress(updated);
    setView("cta");
  }

  function handleOptIn() {
    const p = getProgress();
    const updated: UserProgress = {
      ...p,
      name: name.trim() || p.name,
      phone: phone.trim() || p.phone,
      buyerProfile: {
        ...p.buyerProfile,
        graduationOptedIn: true,
        graduationOfferShown: true,
        graduationOfferDate: new Date().toISOString().split("T")[0],
      },
    };
    saveProgress(updated);
    setView("confirmed");
    setTimeout(onClose, 3000);
  }

  function handleDismiss() {
    dismissGraduationOffer(false);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/70 backdrop-blur-sm z-50"
            onClick={handleDismiss}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed inset-x-4 bottom-6 sm:inset-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-md sm:w-full z-50"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Gold accent top bar */}
              <div className="h-1.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

              {/* Dismiss button */}
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center text-text-secondary hover:bg-navy/10 transition-colors focus:outline-none z-10"
              >
                <X className="w-4 h-4" weight="bold" />
              </button>

              {/* Icon + Particle burst */}
              <div className="relative pt-8 pb-2 flex justify-center">
                <ParticleBurst count={16} colors={["#f59e0b", "#fbbf24", "#fcd34d", "#10b981"]} originY="50%" />
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200">
                  <span className="text-4xl">{view === "confirmed" ? "🎉" : "🎓"}</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* ── VIEW: COLLECT ─────────────────────────────── */}
                {view === "collect" && (
                  <motion.div
                    key="collect"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-7 pt-3 space-y-4"
                  >
                    <div className="text-center">
                      <h2 className="text-2xl font-extrabold text-navy">You're Ready.</h2>
                      <p className="text-sm text-text-secondary mt-1">
                        Top 10% of learners reach this milestone.
                      </p>
                    </div>

                    <p className="text-sm text-navy/80 leading-relaxed text-center">
                      Before we connect you with a broker, let us know who you are.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-3 focus-within:border-amber-400 transition-colors">
                        <User className="w-4 h-4 text-text-secondary shrink-0" />
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-3 focus-within:border-amber-400 transition-colors">
                        <Phone className="w-4 h-4 text-text-secondary shrink-0" />
                        <input
                          type="tel"
                          placeholder="Mobile number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="flex-1 text-sm text-navy placeholder:text-text-secondary/50 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleCollectSubmit}
                      disabled={!name.trim() || !phone.trim() || submitting}
                      className="focus:outline-none w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" weight="bold" />
                    </motion.button>

                    <button
                      onClick={handleDismiss}
                      className="focus:outline-none w-full text-sm text-text-secondary hover:text-navy transition-colors py-1 text-center"
                    >
                      Maybe later
                    </button>
                  </motion.div>
                )}

                {/* ── VIEW: CTA ─────────────────────────────────── */}
                {view === "cta" && (
                  <motion.div
                    key="cta"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-7 pt-3 space-y-4 text-center"
                  >
                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">You're Ready.</h2>
                      <p className="text-sm text-text-secondary mt-1">
                        Top 10% of learners reach this milestone.
                      </p>
                    </div>

                    <p className="text-sm text-navy/80 leading-relaxed">
                      You've mastered the fundamentals of Australian property investing.
                      Would you like a broker to reach out for a <strong>free 30-minute strategy session</strong>?
                    </p>

                    {/* Trust signals */}
                    <div className="flex justify-center gap-4 text-xs text-text-secondary">
                      <div className="flex items-center gap-1">
                        <span className="text-emerald-500">✓</span> No obligation
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-emerald-500">✓</span> Free 30 min
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-emerald-500">✓</span> AU licensed
                      </div>
                    </div>

                    {/* Name preview chip */}
                    {(name || progress?.name) && (
                      <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 text-xs font-semibold text-amber-900">
                        <User className="w-3.5 h-3.5" />
                        {name || progress?.name}
                      </div>
                    )}

                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleOptIn}
                        className="focus:outline-none w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-shadow"
                      >
                        Yes, connect me with a broker
                        <ArrowRight className="w-4 h-4" weight="bold" />
                      </motion.button>

                      <button
                        onClick={handleDismiss}
                        className="focus:outline-none w-full text-sm text-text-secondary hover:text-navy transition-colors py-1"
                      >
                        No thanks, maybe later
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── VIEW: CONFIRMED ───────────────────────────── */}
                {view === "confirmed" && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="px-6 pb-7 pt-3 space-y-4 text-center"
                  >
                    <div className="flex justify-center">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        <CheckCircle weight="fill" className="w-7 h-7 text-emerald-500" />
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">You're on the list!</h2>
                      <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                        A licensed Australian broker will be in touch soon.
                        In the meantime, you've unlocked exclusive content.
                      </p>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm font-semibold text-amber-900 flex items-center gap-2 justify-center">
                      <span>🔓</span>
                      Module 13: Your Broker Roadmap — now unlocked!
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: no errors for GraduationModal.

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/GraduationModal.tsx
git commit -m "feat: redesign GraduationModal with smart collect→CTA→confirmed flow"
```

---

## Task 6: Add Exclusive Module 13 + Fix `isModuleUnlocked` Callers

**Files:**
- Create: `src/data/modules/module-13-broker-exclusive.ts`
- Modify: `src/data/modules/index.ts`
- Modify: `src/app/learn/page.tsx`

- [ ] **Step 1: Create `module-13-broker-exclusive.ts`**

```ts
import { Module } from "@/lib/types";

export const module13: Module = {
  id: "module-13",
  number: 13,
  title: "Your Broker Roadmap",
  description: "Exclusive content for members ready to take their next step into property ownership.",
  icon: "Handshake",
  color: "#F59E0B",
  gradient: "from-amber-500 to-orange-500",
  image: "/module_background_img/portoflio_strategy.png",
  free: false,
  exclusive: true,
  lessons: [
    {
      id: "lesson-01-meeting-your-broker",
      title: "Meeting Your Broker",
      description: "What to expect in your first broker session and how to get the most out of it.",
      questions: [
        {
          id: "q1-broker-role",
          type: "card-picker",
          xp: 20,
          scenario: "You're about to meet your mortgage broker for the first time. Which approach gets you the best outcome?",
          cards: [
            {
              title: "Come Prepared",
              icon: "📋",
              color: "#10B981",
              stats: [
                { label: "Bring payslips & bank statements", value: "✓" },
                { label: "Know your deposit amount", value: "✓" },
                { label: "Have questions ready", value: "✓" },
              ],
            },
            {
              title: "Wing It",
              icon: "🤷",
              color: "#94A3B8",
              stats: [
                { label: "Rely on broker to ask questions", value: "✓" },
                { label: "Bring documents later", value: "Later" },
                { label: "Session mostly intro only", value: "⚠️" },
              ],
            },
          ],
          correctIndex: 0,
          explanation: "Coming prepared with payslips, bank statements, and your deposit figures means your broker can assess your borrowing power immediately — often giving you a conditional pre-approval in the same session.",
        },
      ],
    },
  ],
};
```

- [ ] **Step 2: Update `src/data/modules/index.ts` to include module 13**

Replace the entire file:
```ts
import { Module } from "@/lib/types";

import { module1 } from "./module-01-property-101";
import { module2 } from "./module-02-mortgages";
import { module3 } from "./module-03-state-rules";
import { module4 } from "./module-04-rental-yield";
import { module5 } from "./module-05-negative-gearing";
import { module6 } from "./module-06-capital-gains-tax";
import { module7 } from "./module-07-depreciation";
import { module8 } from "./module-08-due-diligence";
import { module9 } from "./module-09-ownership-structures";
import { module10 } from "./module-10-land-tax";
import { module11 } from "./module-11-smsf";
import { module12 } from "./module-12-portfolio-strategy";
import { module13 } from "./module-13-broker-exclusive";

export const modules: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
];

export function getModule(moduleId: string): Module | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getLesson(moduleId: string, lessonId: string) {
  const mod = getModule(moduleId);
  if (!mod) return undefined;
  const lesson = mod.lessons.find((l) => l.id === lessonId);
  if (!lesson) return undefined;
  return { module: mod, lesson };
}
```

- [ ] **Step 3: Fix `isModuleUnlocked` call in `src/app/learn/page.tsx` (line 278)**

Replace:
```ts
                const unlocked = isModuleUnlocked(mod.number, progress);
```

With:
```ts
                const unlocked = isModuleUnlocked(mod, progress);
```

- [ ] **Step 4: Add exclusive badge to the module card in learn/page.tsx**

In the module card's "Top badges" section (after the `{mod.free ? ...}` ternary around line 325), add an exclusive badge:

```tsx
                        {/* Top badges */}
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="text-[10px] font-bold bg-black/40 text-white px-2.5 py-1 rounded-full uppercase backdrop-blur-sm">
                            Module {mod.number}
                          </span>
                          {mod.exclusive ? (
                            <span className="text-[10px] font-bold bg-gradient-to-r from-amber-500 to-yellow-400 text-white px-2.5 py-1 rounded-full uppercase">
                              Exclusive
                            </span>
                          ) : mod.free ? (
                            <span className="text-[10px] font-bold bg-primary/90 text-white px-2.5 py-1 rounded-full uppercase">
                              Free
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2.5 py-1 rounded-full uppercase">
                              Premium
                            </span>
                          )}
                        </div>
```

- [ ] **Step 5: Add `Handshake` to the `iconMap` in `learn/page.tsx` (line 48)**

Add to the iconMap:
```ts
import {
  House,
  Bank,
  Lock,
  CheckCircle,
  Star,
  Fire,
  Trophy,
  Target,
  MapPin,
  ChartLineUp,
  Lightning,
  Heart,
  Crown,
  Medal,
  Scales,
  Receipt,
  HouseLine,
  MagnifyingGlass,
  Buildings,
  CurrencyDollar,
  Vault,
  TreeStructure,
  UserCircle,
  Handshake,
} from "@phosphor-icons/react";
```

And add to the iconMap object:
```ts
const iconMap: Record<string, React.ElementType> = {
  House,
  Bank,
  MapPin,
  ChartLineUp,
  Scales,
  Receipt,
  HouseLine,
  MagnifyingGlass,
  Buildings,
  CurrencyDollar,
  Vault,
  TreeStructure,
  Handshake,
};
```

- [ ] **Step 6: Verify TypeScript compiles cleanly**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -40
```

Expected: zero errors.

- [ ] **Step 7: Run the dev server and manually verify**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npm run dev
```

Manual checks:
1. Go to `/onboarding` — confirm 4 steps, T&C checkbox on step 4, "Start Learning" only enabled after checking
2. Go to `/profile` — confirm "Contact Details" section exists, edit/save works
3. Go to `/learn` — confirm Module 13 appears with "Exclusive" badge, shows locked (unless opted in)
4. To test graduation: open browser console and run: `const p = JSON.parse(localStorage.getItem('au-property-learner-progress')); p.xp = 1600; p.buyerProfile.timeline = 'ready-now'; p.buyerProfile.graduationOfferShown = false; p.buyerProfile.graduationOfferDate = null; Object.keys(p.lessons).length || (p.lessons['module-01/lesson-01'] = {completed:true,score:80,bestScore:80,xpEarned:50}); localStorage.setItem('au-property-learner-progress', JSON.stringify(p)); location.reload();` then complete any lesson — graduation modal should appear.
5. In graduation modal: confirm collect view shows if name/phone missing, CTA shows if present, confirmed view unlocks module 13

- [ ] **Step 8: Commit**

```bash
git add src/data/modules/module-13-broker-exclusive.ts src/data/modules/index.ts src/app/learn/page.tsx
git commit -m "feat: add exclusive broker module 13 with graduation opt-in gating"
```

---

## Verification

After all tasks are complete, run the full verification:

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit && echo "TypeScript OK"
```

**End-to-end manual test path:**
1. Clear localStorage: `localStorage.clear()` in browser console
2. Go to `/onboarding` → complete all 4 steps including T&C → lands on `/learn`
3. Go to `/profile` → add name, email, phone via "Contact Details" edit → save
4. Go to `/learn` → Module 13 visible but locked
5. Simulate graduation eligibility via console (see Task 6 Step 7)
6. Complete a lesson → graduation modal appears
7. Since name+phone are in profile → goes straight to CTA view
8. Click "Yes, connect me with a broker" → confirmed view → module 13 unlocks
9. Go to `/learn` → Module 13 now accessible
10. Go to `/profile` → shows "Strategy session booked" chip
