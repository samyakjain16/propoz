# Hidden Deal Lesson — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add "The Hidden Deal" as lesson-02 in Module 13, teaching commercial property incentive deeds through 4 interactive challenges: a story-map explainer, redline document reveal, deal scanner, and document classifier.

**Architecture:** Three new interaction components (StoryMap, RedlineReveal, DealScanner) follow the existing pattern — `"use client"`, accept `{ question, onAnswer }`, use Framer Motion + SPRING presets from Particles.tsx. Q4 reuses BucketSort with new data. Three new types are added to the TypeScript discriminated union in types.ts before any components are written.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript 5, Tailwind CSS 4, Framer Motion 11, Phosphor Icons

---

## File Map

| Action | File | Responsibility |
|--------|------|---------------|
| Modify | `src/lib/types.ts` | Add `story-map`, `redline-reveal`, `deal-scanner` to union + 3 interfaces |
| Create | `src/components/interactions/StoryMap.tsx` | Q1 — sequential node reveal with animated SVG connectors |
| Create | `src/components/interactions/RedlineReveal.tsx` | Q2 — tappable lease clauses + income counter + MCQ |
| Create | `src/components/interactions/DealScanner.tsx` | Q3 — animated scan beam reveals hidden risk per deal |
| Modify | `src/app/learn/[moduleId]/[lessonId]/page.tsx` | Register 3 new components in QuestionRenderer switch |
| Modify | `src/data/modules/module-13-broker-exclusive.ts` | Add lesson-02-hidden-deal with all 4 questions |

---

## Task 1: Add New Types to types.ts

**Files:**
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Add three type strings to the QuestionType union**

Open `src/lib/types.ts`. The `QuestionType` union is at line 3. Add three new strings:

```typescript
export type QuestionType =
  | "bucket-sort"
  | "drag-arrange"
  | "card-picker"
  | "balance-scale"
  | "slider-explorer"
  | "match-pairs"
  | "swipe-cards"
  | "build-stack"
  | "decision-tree"
  | "tap-map"
  | "money-flow"
  | "cost-xray"
  | "leverage-compare"
  | "equity-squeeze"
  | "story-map"
  | "redline-reveal"
  | "deal-scanner";
```

- [ ] **Step 2: Add StoryMapQuestion interface**

Insert after the `EquitySqueezeQuestion` interface (before the `Question` union at line 257):

```typescript
// ── Story Map (sequential node reveal explainer) ──────────
export interface StoryMapQuestion extends BaseQuestion {
  type: "story-map";
  title: string;
  nodes: {
    id: string;
    label: string;
    sublabel?: string;
    icon?: string;       // Phosphor icon name — fallback when image absent
    image?: string;      // public/ path e.g. "/elements/commercial_building.png"
    variant?: "normal" | "hidden" | "warning";
  }[];
  hiddenConnectorAfter: number; // 0-indexed: connector after this node index turns red+dashed
}

// ── Redline Reveal (document clause reveal + MCQ) ─────────
export interface RedlineRevealQuestion extends BaseQuestion {
  type: "redline-reveal";
  title: string;
  clauses: {
    id: string;
    leaseText: string;
    deedText: string;
    deedType: "override" | "unchanged";
  }[];
  incomeLine: {
    label: string;
    leaseValue: number;
    realValue: number;
    unit: string;
  };
  followUpQuestion: string;
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}

// ── Deal Scanner (scan beam reveals hidden risk) ──────────
export interface DealScannerQuestion extends BaseQuestion {
  type: "deal-scanner";
  instruction: string;
  deals: {
    id: string;
    name: string;
    location: string;
    leaseHeadline: string;
    hiddenRisk?: string;   // undefined = clean deal
    isRisk: boolean;
  }[];
  passMark: number;
  explanation: string;
}
```

- [ ] **Step 3: Add the three interfaces to the Question union**

The `Question` union is currently at line 257. Update it:

```typescript
export type Question =
  | BucketSortQuestion
  | DragArrangeQuestion
  | CardPickerQuestion
  | BalanceScaleQuestion
  | SliderExplorerQuestion
  | MatchPairsQuestion
  | SwipeCardsQuestion
  | BuildStackQuestion
  | DecisionTreeQuestion
  | TapMapQuestion
  | MoneyFlowQuestion
  | CostXrayQuestion
  | LeverageCompareQuestion
  | EquitySqueezeQuestion
  | StoryMapQuestion
  | RedlineRevealQuestion
  | DealScannerQuestion;
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -20
```

Expected: no errors (or only pre-existing errors unrelated to these types).

- [ ] **Step 5: Commit**

```bash
git add src/lib/types.ts
git commit -m "feat: add story-map, redline-reveal, deal-scanner question types"
```

---

## Task 2: Create StoryMap Component

**Files:**
- Create: `src/components/interactions/StoryMap.tsx`

**What it does:** Renders 6 nodes vertically. Only 1 node visible on mount. Tap the last-revealed node → animated SVG path draws down → next node springs in. At the node index specified by `hiddenConnectorAfter`, the connector is dashed+red. Node with `variant="hidden"` slides in from x:40. Node with `variant="warning"` pulses. When all revealed, show "Understood ✓" button that calls `onAnswer(true)`.

- [ ] **Step 1: Create the file**

Create `src/components/interactions/StoryMap.tsx` with this complete content:

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Buildings,
  FileText,
  Bank,
  CheckCircle,
  Lock,
  Warning,
  House,
} from "@phosphor-icons/react";
import { StoryMapQuestion } from "@/lib/types";
import { SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

type PhosphorIcon = React.ComponentType<{
  size?: number;
  weight?: "regular" | "bold" | "fill" | "duotone" | "light" | "thin";
  className?: string;
}>;

const ICON_MAP: Record<string, PhosphorIcon> = {
  Buildings,
  FileText,
  Bank,
  CheckCircle,
  Lock,
  Warning,
  House,
};

function NodeIcon({ node }: { node: StoryMapQuestion["nodes"][0] }) {
  if (node.image) {
    return (
      <img
        src={node.image}
        alt={node.label}
        className="w-10 h-10 object-contain"
      />
    );
  }
  const Icon: PhosphorIcon = node.icon ? (ICON_MAP[node.icon] ?? House) : House;
  const colorClass =
    node.variant === "warning"
      ? "text-rose-500"
      : node.variant === "hidden"
      ? "text-amber-500"
      : "text-primary";
  return <Icon size={28} weight="duotone" className={colorClass} />;
}

export default function StoryMap({
  question,
  onAnswer,
}: {
  question: StoryMapQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [revealedCount, setRevealedCount] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const allRevealed = revealedCount >= question.nodes.length;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [revealedCount]);

  function handleTap() {
    if (allRevealed) return;
    setRevealedCount((c) => c + 1);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.title}
      </h2>
      <p className="text-xs text-text-secondary font-semibold text-center">
        Tap each node to reveal the next step
      </p>

      {/* Scrollable map */}
      <div
        ref={scrollRef}
        className="rounded-3xl bg-gradient-to-b from-white via-stone-50 to-stone-100 overflow-y-auto px-6 py-5"
        style={{ maxHeight: 420 }}
      >
        {question.nodes.map((node, i) => {
          if (i >= revealedCount) return null;
          const isLast = i === revealedCount - 1 && !allRevealed;
          const isHiddenConnector = i === question.hiddenConnectorAfter;
          const showConnector =
            i < question.nodes.length - 1 && i < revealedCount - 1;

          return (
            <div key={node.id}>
              {/* Node */}
              <motion.div
                initial={
                  node.variant === "hidden"
                    ? { opacity: 0, x: 40, rotate: 3 }
                    : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                transition={
                  node.variant === "hidden" ? SPRING.gentle : SPRING.bouncy
                }
                onClick={isLast ? handleTap : undefined}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 shadow-sm ${
                  node.variant === "warning"
                    ? "bg-rose-50 border-rose-200"
                    : node.variant === "hidden"
                    ? "bg-amber-50 border-amber-200"
                    : "bg-white border-border"
                } ${isLast ? "cursor-pointer active:scale-[0.98]" : ""}`}
              >
                {/* Icon bubble */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    node.variant === "warning"
                      ? "bg-rose-100"
                      : node.variant === "hidden"
                      ? "bg-amber-100"
                      : "bg-primary/10"
                  }`}
                >
                  {node.variant === "warning" ? (
                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.4,
                        ease: "easeInOut",
                      }}
                    >
                      <NodeIcon node={node} />
                    </motion.div>
                  ) : (
                    <NodeIcon node={node} />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-bold text-sm leading-snug ${
                      node.variant === "warning"
                        ? "text-rose-800"
                        : node.variant === "hidden"
                        ? "text-amber-800"
                        : "text-navy"
                    }`}
                  >
                    {node.label}
                  </p>
                  {node.sublabel && (
                    <p
                      className={`text-xs mt-0.5 leading-snug ${
                        node.variant === "warning"
                          ? "text-rose-600"
                          : node.variant === "hidden"
                          ? "text-amber-600"
                          : "text-text-secondary"
                      }`}
                    >
                      {node.sublabel}
                    </p>
                  )}
                </div>

                {/* Tap hint */}
                {isLast && (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="text-xs text-text-secondary font-bold flex-shrink-0"
                  >
                    tap →
                  </motion.span>
                )}
              </motion.div>

              {/* Connector */}
              {showConnector && (
                <div className="flex justify-center my-1">
                  <svg width="2" height="28" className="overflow-visible">
                    <motion.path
                      d="M1,0 L1,28"
                      stroke={isHiddenConnector ? "#F43F5E" : "#CBD5E1"}
                      strokeWidth="2"
                      strokeDasharray={isHiddenConnector ? "4 3" : "none"}
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: isHiddenConnector ? 1.2 : 0.5,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
        <div className="h-2" />
      </div>

      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING.bouncy}
          >
            <Button onClick={() => onAnswer(true)} className="w-full">
              Understood ✓
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {!allRevealed && (
        <p className="text-center text-xs text-text-secondary/40 font-semibold">
          {revealedCount} / {question.nodes.length} steps
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -20
```

Expected: no new errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/interactions/StoryMap.tsx
git commit -m "feat: add StoryMap interaction component"
```

---

## Task 3: Create RedlineReveal Component

**Files:**
- Create: `src/components/interactions/RedlineReveal.tsx`

**What it does:** Shows a styled document card with 3 tappable highlighted clauses. Tap clause → strikethrough animates left-to-right → deed override slides in below. When all 3 tapped → income counter counts from leaseValue to realValue over 1.2s → MCQ appears after 1.6s delay. Wrong MCQ answer shakes the document. Correct → ParticleBurst → Continue button.

- [ ] **Step 1: Create the file**

Create `src/components/interactions/RedlineReveal.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RedlineRevealQuestion } from "@/lib/types";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

export default function RedlineReveal({
  question,
  onAnswer,
}: {
  question: RedlineRevealQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [tapped, setTapped] = useState<Set<string>>(new Set());
  const [counter, setCounter] = useState(question.incomeLine.leaseValue);
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [showBurst, setShowBurst] = useState(false);

  const allRevealed = tapped.size === question.clauses.length;
  const isCorrect = selected === question.correctFollowUp;

  useEffect(() => {
    if (!allRevealed) return;
    const start = question.incomeLine.leaseValue;
    const end = question.incomeLine.realValue;
    const steps = 60;
    const stepMs = 1200 / steps;
    const stepVal = (end - start) / steps;
    let step = 0;
    let current = start;
    const id = setInterval(() => {
      step++;
      current += stepVal;
      setCounter(Math.round(step < steps ? current : end));
      if (step >= steps) clearInterval(id);
    }, stepMs);
    return () => clearInterval(id);
  }, [allRevealed, question.incomeLine.leaseValue, question.incomeLine.realValue]);

  function tapClause(id: string) {
    if (tapped.has(id) || submitted) return;
    setTapped((prev) => new Set([...prev, id]));
  }

  function handleCheck() {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect) {
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 900);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.title}
      </h2>
      <p className="text-xs text-text-secondary font-semibold">
        Tap each highlighted clause to reveal what the incentive deed says.
      </p>

      {/* Document card */}
      <motion.div
        animate={submitted && !isCorrect ? { x: [-4, 4, -4, 0] } : {}}
        transition={SPRING.snappy}
        className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm"
      >
        {/* Doc header */}
        <div className="bg-slate-800 px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">
            Commercial Lease
          </p>
          <p className="font-extrabold text-white text-sm">{question.title}</p>
        </div>

        {/* Clauses */}
        <div className="divide-y divide-slate-100">
          {question.clauses.map((clause) => {
            const revealed = tapped.has(clause.id);
            return (
              <div key={clause.id} className="px-4 py-3">
                <div className="relative">
                  <motion.button
                    onClick={() => tapClause(clause.id)}
                    disabled={revealed || submitted}
                    whileTap={!revealed ? { scale: 0.98 } : {}}
                    className={`w-full text-left ${
                      !revealed ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold text-navy inline-block px-1.5 py-0.5 rounded transition-colors ${
                        !revealed ? "bg-amber-100" : ""
                      }`}
                    >
                      {clause.leaseText}
                    </p>
                  </motion.button>

                  {/* Strikethrough */}
                  {revealed && clause.deedType === "override" && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={SPRING.snappy}
                      className="absolute top-1/2 left-0 h-0.5 bg-rose-500 w-full pointer-events-none"
                      style={{ transformOrigin: "left" }}
                    />
                  )}
                </div>

                <AnimatePresence>
                  {revealed && clause.deedType === "override" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={SPRING.gentle}
                      className="overflow-hidden"
                    >
                      <p className="text-sm font-bold text-rose-600 mt-1.5 pl-3 border-l-2 border-rose-400">
                        Incentive Deed: {clause.deedText}
                      </p>
                    </motion.div>
                  )}
                  {revealed && clause.deedType === "unchanged" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={SPRING.gentle}
                      className="overflow-hidden"
                    >
                      <p className="text-xs text-emerald-600 font-semibold mt-1 pl-3">
                        ✓ No change in deed
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Income line */}
        <div className="px-4 py-3 bg-slate-50 border-t-2 border-slate-200 flex items-center justify-between">
          <p className="text-sm font-bold text-navy">
            {question.incomeLine.label}
          </p>
          <motion.p
            animate={
              allRevealed && counter === question.incomeLine.realValue
                ? { color: "#F43F5E" }
                : { color: "#1E293B" }
            }
            transition={{ duration: 0.4, delay: 1.3 }}
            className="text-lg font-extrabold tabular-nums"
          >
            ${counter.toLocaleString()}
            {question.incomeLine.unit}
          </motion.p>
        </div>
      </motion.div>

      {!allRevealed && (
        <p className="text-center text-xs text-text-secondary/40 font-semibold">
          {tapped.size} / {question.clauses.length} clauses revealed
        </p>
      )}

      {/* MCQ */}
      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING.gentle, delay: 1.6 }}
            className="space-y-3 relative"
          >
            {showBurst && (
              <ParticleBurst
                count={10}
                colors={["#10B981", "#F59E0B"]}
                originX="50%"
                originY="0%"
                spread={80}
              />
            )}

            <p className="font-bold text-navy text-sm">
              {question.followUpQuestion}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {question.followUpOptions.map((opt, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => !submitted && setSelected(i)}
                  className={`p-3 rounded-xl border-2 text-sm font-bold text-left transition-colors ${
                    selected === i
                      ? submitted
                        ? i === question.correctFollowUp
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                          : "bg-rose-50 border-rose-400 text-rose-800"
                        : "bg-primary/5 border-primary text-primary"
                      : submitted && i === question.correctFollowUp
                      ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                      : "bg-white border-border text-navy"
                  }`}
                >
                  {opt}
                </motion.button>
              ))}
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl text-sm ${
                  isCorrect
                    ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
                    : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
                }`}
              >
                <p className="font-bold mb-1">
                  {isCorrect ? "✓ Exactly right." : "Not quite."}
                </p>
                <p className="leading-relaxed">{question.explanation}</p>
              </motion.div>
            )}

            {selected !== null && (
              <Button
                onClick={submitted ? () => onAnswer(isCorrect) : handleCheck}
                className="w-full"
              >
                {submitted ? "Continue" : "Check Answer"}
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -20
```

Expected: no new errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/interactions/RedlineReveal.tsx
git commit -m "feat: add RedlineReveal interaction component"
```

---

## Task 4: Create DealScanner Component

**Files:**
- Create: `src/components/interactions/DealScanner.tsx`

**What it does:** Deals are shuffled on mount. One deal visible at a time. User taps "Scan" → animated teal beam sweeps top-to-bottom over 1.5s → hidden risk text fades in. User taps "Clean Deal" or "Red Flag". Correct = ParticleBurst. Wrong = no burst. After 1.4s the next deal slides in from right. When all done, show score summary + Continue.

- [ ] **Step 1: Create the file**

Create `src/components/interactions/DealScanner.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Warning, CheckCircle } from "@phosphor-icons/react";
import { DealScannerQuestion } from "@/lib/types";
import { ParticleBurst, SPRING } from "@/components/ui/Particles";
import Button from "@/components/ui/Button";

export default function DealScanner({
  question,
  onAnswer,
}: {
  question: DealScannerQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const shuffled = useMemo(
    () => [...question.deals].sort(() => Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [idx, setIdx] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [choice, setChoice] = useState<"risk" | "clean" | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [allDone, setAllDone] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const deal = shuffled[idx];
  const score = results.filter(Boolean).length;
  const passed = score >= question.passMark;

  function handleChoice(c: "risk" | "clean") {
    if (!scanDone || choice !== null) return;
    const correct = (c === "risk") === deal.isRisk;
    setChoice(c);
    setResults((r) => [...r, correct]);
    if (correct) {
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 800);
    }
    setTimeout(() => {
      if (idx + 1 >= shuffled.length) {
        setAllDone(true);
      } else {
        setIdx((i) => i + 1);
        setScanDone(false);
        setChoice(null);
        setShowBurst(false);
      }
    }, 1400);
  }

  if (allDone) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-navy">{question.instruction}</h2>
        <div
          className={`relative p-5 rounded-2xl overflow-hidden text-sm ${
            passed
              ? "bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 text-emerald-800"
              : "bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-rose-800"
          }`}
        >
          {passed && (
            <ParticleBurst
              count={14}
              colors={["#10B981", "#F59E0B"]}
              originX="50%"
              originY="30%"
              spread={100}
            />
          )}
          <p className="font-bold text-base mb-1">
            {passed
              ? `🎯 ${score}/${shuffled.length} detected!`
              : `${score}/${shuffled.length} — missed some`}
          </p>
          <p className="leading-relaxed">{question.explanation}</p>
        </div>
        <Button onClick={() => onAnswer(passed)} className="w-full">
          Continue
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-navy leading-snug">
        {question.instruction}
      </h2>

      {/* Progress */}
      <div className="flex gap-1.5">
        {shuffled.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < results.length
                ? results[i]
                  ? "bg-emerald-400"
                  : "bg-rose-400"
                : i === idx
                ? "bg-primary"
                : "bg-border"
            }`}
          />
        ))}
      </div>

      {/* Deal card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={deal.id}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={SPRING.bouncy}
          className={`relative rounded-2xl border-2 overflow-hidden shadow-sm transition-colors ${
            choice !== null
              ? (choice === "risk") === deal.isRisk
                ? deal.isRisk
                  ? "border-rose-300 bg-rose-50"
                  : "border-emerald-300 bg-emerald-50"
                : "border-slate-200 bg-slate-50"
              : "border-slate-200 bg-white"
          }`}
        >
          {showBurst && (
            <ParticleBurst
              count={10}
              colors={["#10B981", "#F59E0B"]}
              originX="50%"
              originY="30%"
              spread={80}
            />
          )}

          {/* Header */}
          <div className="px-4 pt-4 pb-3 border-b border-slate-100 flex items-start justify-between">
            <div>
              <p className="font-extrabold text-navy text-base">{deal.name}</p>
              <p className="text-xs text-text-secondary mt-0.5">{deal.location}</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-500 font-bold px-2 py-1 rounded-full">
              {idx + 1}/{shuffled.length}
            </span>
          </div>

          {/* Scan zone */}
          <div className="relative px-4 py-4" style={{ minHeight: 130 }}>
            {/* Beam */}
            {scanning && (
              <motion.div
                className="absolute left-0 right-0 pointer-events-none z-10"
                style={{ height: 3 }}
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 1.5, ease: "linear" }}
                onAnimationComplete={() => {
                  setScanning(false);
                  setScanDone(true);
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #0D9488, #14B8A6, #0D9488, transparent)",
                    boxShadow: "0 0 12px 6px rgba(13,148,136,0.35)",
                  }}
                />
              </motion.div>
            )}

            {/* Lease terms */}
            <div className="mb-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary/50 mb-1">
                Lease Terms
              </p>
              <p className="text-sm font-semibold text-navy">{deal.leaseHeadline}</p>
            </div>

            {/* Scan result */}
            <AnimatePresence>
              {scanDone && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={SPRING.gentle}
                  className="border-t border-dashed border-slate-200 pt-3"
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary/50 mb-1">
                    Scan Result
                  </p>
                  <p
                    className={`text-sm font-bold ${
                      deal.hiddenRisk ? "text-rose-600" : "text-emerald-600"
                    }`}
                  >
                    {deal.hiddenRisk ?? "No incentive deed found. Bond confirmed held."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action buttons */}
      {!scanDone && !scanning && (
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setScanning(true)}
          className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
        >
          <ScanLine size={18} weight="bold" />
          Scan for Hidden Terms
        </motion.button>
      )}

      {scanning && (
        <div className="w-full py-3.5 rounded-2xl bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            Scanning...
          </motion.span>
        </div>
      )}

      {scanDone && choice === null && (
        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => handleChoice("clean")}
            className="flex-1 py-3.5 rounded-2xl bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <CheckCircle size={18} weight="bold" />
            Clean Deal
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => handleChoice("risk")}
            className="flex-1 py-3.5 rounded-2xl bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <Warning size={18} weight="bold" />
            Red Flag
          </motion.button>
        </div>
      )}

      {choice !== null && (
        <p
          className={`text-center text-sm font-bold py-1 ${
            (choice === "risk") === deal.isRisk
              ? "text-emerald-600"
              : "text-rose-600"
          }`}
        >
          {(choice === "risk") === deal.isRisk ? "✓ Correct!" : "✗ Missed that one"}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -20
```

Expected: no new errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/interactions/DealScanner.tsx
git commit -m "feat: add DealScanner interaction component"
```

---

## Task 5: Register Components in QuestionRenderer

**Files:**
- Modify: `src/app/learn/[moduleId]/[lessonId]/page.tsx`

The `QuestionRenderer` function is at line 32. It imports components at lines 17–30 and switches on `question.type` at line 41.

- [ ] **Step 1: Add three imports at line 30 (after EquitySqueeze import)**

Add these three lines directly after the `import EquitySqueeze` line:

```typescript
import StoryMap from "@/components/interactions/StoryMap";
import RedlineReveal from "@/components/interactions/RedlineReveal";
import DealScanner from "@/components/interactions/DealScanner";
```

- [ ] **Step 2: Add three cases to the switch block**

The switch's `default` case is at line 70. Add three new cases directly before it:

```typescript
    case "story-map":
      return <StoryMap question={question} onAnswer={onAnswer} />;
    case "redline-reveal":
      return <RedlineReveal question={question} onAnswer={onAnswer} />;
    case "deal-scanner":
      return <DealScanner question={question} onAnswer={onAnswer} />;
    default:
      return <div>Unknown question type</div>;
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -20
```

Expected: no new errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/learn/[moduleId]/[lessonId]/page.tsx
git commit -m "feat: register StoryMap, RedlineReveal, DealScanner in QuestionRenderer"
```

---

## Task 6: Add Lesson Data to Module 13

**Files:**
- Modify: `src/data/modules/module-13-broker-exclusive.ts`

- [ ] **Step 1: Add lesson-02-hidden-deal to the lessons array**

Open `src/data/modules/module-13-broker-exclusive.ts`. The `lessons` array starts at line 14. Add the new lesson after the closing `}` of the first lesson object (before the closing `]` of the lessons array):

```typescript
    {
      id: "lesson-02-hidden-deal",
      title: "The Hidden Deal",
      description:
        "How incentive deeds hide behind commercial leases — and how to spot them before you go unconditional.",
      questions: [
        // ── Q1: Story Map ──────────────────────────────────
        {
          id: "q1-hidden-deal-map",
          type: "story-map" as const,
          xp: 22,
          title: "How a Deal Gets Hidden",
          nodes: [
            {
              id: "n1",
              label: "Commercial Property Listed",
              sublabel:
                "Brand new childcare centre. National operator. Looks perfect.",
              icon: "Buildings",
              variant: "normal" as const,
            },
            {
              id: "n2",
              label: "Lease: $430K/yr, All Outgoings",
              sublabel:
                "15-year commitment. Tenant pays everything. Looks airtight.",
              icon: "FileText",
              variant: "normal" as const,
            },
            {
              id: "n3",
              label: "Bank Approves Lending",
              sublabel: "Bank only sees the formal lease. They love it.",
              icon: "Bank",
              variant: "normal" as const,
            },
            {
              id: "n4",
              label: "Due Diligence: Clear",
              sublabel:
                "Pest & building inspection done. Ready to go unconditional?",
              icon: "CheckCircle",
              variant: "normal" as const,
            },
            {
              id: "n5",
              label: "Hidden: Incentive Deed",
              sublabel:
                "12 months rent-free. No bond. The clause nobody showed you.",
              icon: "Lock",
              variant: "hidden" as const,
            },
            {
              id: "n6",
              label: "Year 1 Income: $0",
              sublabel:
                "No protection if the tenant leaves. Real risk exposed.",
              icon: "Warning",
              variant: "warning" as const,
            },
          ],
          hiddenConnectorAfter: 3,
        },

        // ── Q2: Redline Reveal ─────────────────────────────
        {
          id: "q2-redline-reveal",
          type: "redline-reveal" as const,
          xp: 23,
          title: "Childcare Centre, SA — 15 Year Lease",
          clauses: [
            {
              id: "c1",
              leaseText: "Annual Rent: $430,000/yr",
              deedText: "12 months rent-free — Year 1 rent = $0",
              deedType: "override" as const,
            },
            {
              id: "c2",
              leaseText: "Bond: 3 months rent ($107,500)",
              deedText: "No bond required",
              deedType: "override" as const,
            },
            {
              id: "c3",
              leaseText: "Term: 15 years",
              deedText: "15 years (unchanged)",
              deedType: "unchanged" as const,
            },
          ],
          incomeLine: {
            label: "Year 1 Gross Income",
            leaseValue: 430000,
            realValue: 0,
            unit: "/yr",
          },
          followUpQuestion:
            "What is the gross income from this property in Year 1?",
          followUpOptions: ["$430,000", "$322,500", "$0", "$107,500"],
          correctFollowUp: 2,
          explanation:
            "The incentive deed overrides the lease for Year 1. With 12 months rent-free and no bond, the landlord collects $0 in income and holds nothing as security. On face value the deal looks solid — the incentive deed tells a very different story.",
        },

        // ── Q3: Deal Scanner ──────────────────────────────
        {
          id: "q3-deal-scanner",
          type: "deal-scanner" as const,
          xp: 22,
          instruction: "Scan each deal for hidden incentive deed risk.",
          deals: [
            {
              id: "d1",
              name: "Greenfield Childcare",
              location: "Salisbury, SA",
              leaseHeadline:
                "$380K/yr, 12-year term, national operator, outgoings paid",
              hiddenRisk: "6 months rent-free via separate incentive deed",
              isRisk: true,
            },
            {
              id: "d2",
              name: "Metro Medical Suite",
              location: "Richmond, VIC",
              leaseHeadline:
                "$210K/yr, 5-year term, GP practice, bond held",
              hiddenRisk: undefined,
              isRisk: false,
            },
            {
              id: "d3",
              name: "Retail Strip Shop",
              location: "Fortitude Valley, QLD",
              leaseHeadline:
                "$95K/yr, 3-year term, café operator, gross lease",
              hiddenRisk:
                "No bond held. Fitout contribution $150K via side letter.",
              isRisk: true,
            },
          ],
          passMark: 2,
          explanation:
            "Always ask the vendor or agent: 'Is there an incentive deed, side letter, or any agreement outside the formal lease?' If they hesitate, that's your answer. Unconditional means unconditional — you own every risk after that.",
        },

        // ── Q4: Bucket Sort ───────────────────────────────
        {
          id: "q4-bucket-sort",
          type: "bucket-sort" as const,
          xp: 23,
          instruction: "Which document does each term belong in?",
          buckets: ["THE LEASE", "INCENTIVE DEED"],
          items: [
            { label: "$430,000 annual rent", correctBucket: 0 },
            { label: "Tenant pays all outgoings", correctBucket: 0 },
            { label: "15 year term", correctBucket: 0 },
            { label: "National operator as tenant", correctBucket: 0 },
            { label: "12 months rent-free", correctBucket: 1 },
            { label: "No bond required", correctBucket: 1 },
            { label: "Fitout contribution $200K", correctBucket: 1 },
          ],
          explanation:
            "The formal lease is what banks and buyers see first — it contains the headline terms. The incentive deed lives separately as a side letter or attachment and contains all the sweeteners given to attract the tenant. Always request both before going unconditional.",
        },
      ],
    },
```

- [ ] **Step 2: Verify TypeScript compiles with zero errors**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npx tsc --noEmit 2>&1 | head -30
```

Expected: no output (zero errors).

- [ ] **Step 3: Start dev server and manually verify the lesson loads**

```bash
cd /Users/samyakjain/Desktop/au-property-learner && npm run dev
```

Navigate to: `http://localhost:3000/learn/module-13/lesson-02-hidden-deal`

Verify:
- Q1 StoryMap: 1 node visible, tap reveals next, 4→5 connector is red+dashed, node 5 slides in from right, node 6 pulses, "Understood ✓" appears after node 6
- Q2 RedlineReveal: 3 amber-highlighted clauses, tap each → strikethrough + deed text, income counter rolls to $0, MCQ appears, correct answer = "$0"
- Q3 DealScanner: deals appear one at a time, scan beam sweeps, hidden risk reveals, Red Flag/Clean Deal buttons work for all 3
- Q4 BucketSort: 7 items sort into THE LEASE (4) and INCENTIVE DEED (3)

- [ ] **Step 4: Commit**

```bash
git add src/data/modules/module-13-broker-exclusive.ts
git commit -m "feat: add lesson-02-hidden-deal to Module 13 with 4 interactive questions"
```

---

## Self-Review

**Spec coverage:**
- ✅ Q1 StoryMap — sequential node reveal, animated SVG paths, hidden connector at index 3, node 5 slides from x:40, node 6 pulses, "Understood" button
- ✅ Q2 RedlineReveal — tappable amber clauses, strikethrough animation, deed text reveal, income counter useEffect, MCQ with 4 options, correct index 2, shake on wrong, ParticleBurst on correct
- ✅ Q3 DealScanner — shuffled deals, teal scan beam, hidden text reveal, Clean Deal / Red Flag, ParticleBurst on correct, score summary with passMark:2
- ✅ Q4 BucketSort — 7 items, 2 buckets (Lease/Incentive Deed), reuses existing component
- ✅ Types — 3 new interfaces + 3 type strings + Question union updated
- ✅ QuestionRenderer — 3 new cases registered
- ✅ Asset fallback — components use Phosphor icons when `image` is undefined; no broken renders

**Type consistency check:**
- `StoryMapQuestion.nodes[].variant` defined as `"normal" | "hidden" | "warning"` in Task 1 → used as `variant: "normal" as const` in Task 6 ✅
- `RedlineRevealQuestion.clauses[].deedType` defined as `"override" | "unchanged"` → used as `deedType: "override" as const` in Task 6 ✅
- `DealScannerQuestion.deals[].isRisk: boolean` → checked as `(choice === "risk") === deal.isRisk` in Task 4 ✅
- `hiddenConnectorAfter: 3` in data → `i === question.hiddenConnectorAfter` in StoryMap ✅
