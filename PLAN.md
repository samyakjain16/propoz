# AU Property Learner — Product Plan

## Vision
Duolingo-style, interactive, gamified Australian property investment education platform.
**Strategic pivot (see strategic_pivot.md):** The education is a Trojan Horse — the real product is qualified buyer leads sold to Mortgage Brokers, Buyer's Agents, and PropTech acquirers.

## Target Users
1. **First Home Buyers** (25-35) — overwhelmed by grants, stamp duty, FHSSS
2. **Aspiring Investors** (30-45) — want to learn tax strategy, negative gearing, portfolio building

---

## Core Product: Bite-Sized Challenge Modules

Each **module** = a topic. Each module has **3-5 lessons** of 5-7 questions each. ~3-5 minutes per lesson.

### Question/Challenge Formats
- 40% **Scenario-based** — "You found a $650k unit in Brisbane, building report shows cracking — what do you do?"
- 25% **Calculation fill-in-the-blank** — "Rent $520/wk, mortgage $2,800/mo. Monthly cashflow = $___"
- 20% **Multiple choice** — knowledge checks
- 15% **Visual interactions** — drag-and-drop, bucket sorting, card pickers

### Visual Interaction Types — Built ✅
1. **BucketSort** — drag cards into correct categories (e.g., "Tax deductible or not?")
2. **DragArrange** — order items on a timeline/stack (e.g., buying process steps)
3. **CardPicker** — compare illustrated property cards and choose based on criteria
4. **BalanceScale** — visual income vs expenses, gearing
5. **SliderExplorer** — interactive cashflow modelling (input discarded — needs Intent Engine wiring)
6. **SwipeCards** — swipe left/right on scenario cards
7. **MatchPairs** — match term to definition
8. **BuildStack** — stack-building interaction
9. **DecisionTree** — branching yes/no decision logic
10. **TapMap** — interactive SVG Australia map (tap the right state)
11. **MoneyFlow** — pipeline diagram with flowing dots
12. **CostXray** — x-ray breakdown of cost layers
13. **EquitySqueeze** — equity under pressure visual
14. **LeverageCompare** — side-by-side leverage comparison

**Mastery gating:** 70%+ on module final challenge to unlock next module.

---

## Learning Path (Module Map)

### Free Tier (Modules 1-4)
| # | Module | Status |
|---|--------|--------|
| 1 | Property Investment 101 | ✅ Built |
| 2 | Understanding Mortgages | ✅ Built |
| 3 | Your State, Your Rules | ✅ Built |
| 4 | Rental Yield Basics | ✅ Built |

### Premium Tier (Modules 5-12)
| # | Module | Status |
|---|--------|--------|
| 5 | Negative Gearing Mastery | ✅ Built |
| 6 | Capital Gains Tax | ✅ Built |
| 7 | Depreciation Deep Dive | ✅ Built |
| 8 | Due Diligence Pro | ✅ Built |
| 9 | Ownership Structures | ✅ Built |
| 10 | Land Tax & Hidden Costs | ✅ Built |
| 11 | SMSF Property | ✅ Built |
| 12 | Portfolio Strategy | ✅ Built |

---

## Gamification Mechanics — Status

| Mechanic | Status |
|----------|--------|
| **XP & Levels** | ✅ Built |
| **Streaks** | ✅ Built |
| **Daily Challenge** | ✅ Built |
| **Badges** | ✅ Built |
| **Weekly Leaderboard** | ✅ Built (local mock) |
| **Hearts System** | ✅ Built |
| **Progress Map** | ✅ Built |

---

## Design System — Status

| Item | Status |
|------|--------|
| Color palette + Tailwind config | ✅ Done |
| Plus Jakarta Sans typography | ✅ Done |
| Phosphor Icons | ✅ Done |
| Framer Motion animations | ✅ Done |
| Module background images (8-12) | ✅ Done |
| Dark mode | ❌ Not started |

---

## Pages Built

| Page | Status |
|------|--------|
| Home / landing (`/`) | ✅ |
| Onboarding (`/onboarding`) | ✅ (state selection — needs Intent Engine expansion) |
| Module map (`/learn`) | ✅ |
| Module overview (`/learn/[moduleId]`) | ✅ |
| Lesson / quiz engine (`/learn/[moduleId]/[lessonId]`) | ✅ |
| Daily challenge (`/daily`) | ✅ |
| Leaderboard (`/leaderboard`) | ✅ |
| Badges (`/badges`) | ✅ |
| Profile (`/profile`) | ✅ |

---

## Strategic Pivot — What Still Needs to Be Built

These are the 4 pillars of the B2B lead-gen engine. **None are built yet.**

### 1. "Data Trap" Onboarding Expansion ❌
Expand `/onboarding` beyond just state selection:
- **Buying Timeline:** "Researching" / "Ready in 1–2 years" / "Ready in <12 months" / "Already investing"
- **Primary Goal:** "First Home Buyer" / "Property Investor" / "Both"
Save both to `userProgress` (localStorage for now, Supabase later)

### 2. Intent Engine — Wire SliderExplorer Inputs ❌
`SliderExplorer` currently discards all inputs. Need to:
- Add `buyerProfile` object to `userProgress` in `types.ts`
- Save Income, Deposit, Debts from SliderExplorer interactions to `buyerProfile`
- This data is the lead profile — the most valuable asset in the system

### 3. Dynamic Market Scenarios ❌
Replace hardcoded prices in module content with state-injected values:
- Maintain a `stateMedianPrices` map (house/unit by state — update quarterly)
- At lesson load, inject user's selected state prices into scenario text
- e.g. "You're looking at a property in Sydney for $780k..." dynamically uses real Sydney median

### 4. B2B Hand-Off Trigger ("Graduation Offer") ❌
The most critical monetisation feature:
- Condition: XP ≥ 1,500 + Module 2 (Mortgages) completed with ≥ 70% + Buying Timeline = "<12 months"
- Trigger: Modal/screen — "You're in the top 10% of learners. Want a free strategy session with a partnered Senior Mortgage Broker?"
- CTA: Connects user to broker partner (email capture / Calendly / direct)
- This is the revenue event

---

## Phase 3 — Backend & Monetisation (Not Started)

| Item | Status |
|------|--------|
| Supabase auth + user profiles | ❌ |
| Persist progress to Supabase (replace localStorage) | ❌ |
| Stripe Premium subscription ($9.99/mo) | ❌ |
| Lead capture form / broker hand-off backend | ❌ |
| Certificate generation on module completion | ❌ |

---

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS 4
- Framer Motion (animations)
- Plus Jakarta Sans (Google Fonts)
- Phosphor Icons
- **Supabase** (auth, data, leaderboards) — Phase 3
- **Stripe** (subscriptions) — Phase 3
- Vercel (hosting)
