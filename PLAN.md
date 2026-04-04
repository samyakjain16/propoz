# AU Property Learner — Product Plan

## Vision
Duolingo-style, interactive, gamified Australian property investment education platform. Structured, vendor-neutral, bite-sized challenges with visual/tactile interactions.

## Target Users
1. **First Home Buyers** (25-35) — overwhelmed by grants, stamp duty, FHSSS
2. **Aspiring Investors** (30-45) — want to learn tax strategy, negative gearing, portfolio building

## Core Product: Bite-Sized Challenge Modules

Each **module** = a topic. Each module has **3-5 lessons** of 5-7 questions each. ~3-5 minutes per lesson.

### Question/Challenge Formats
- 40% **Scenario-based** — "You found a $650k unit in Brisbane, building report shows cracking — what do you do?"
- 25% **Calculation fill-in-the-blank** — "Rent $520/wk, mortgage $2,800/mo. Monthly cashflow = $___"
- 20% **Multiple choice** — knowledge checks
- 15% **Visual interactions** — drag-and-drop, bucket sorting, card pickers

### Visual Interaction Types (MVP)
1. **Bucket Sorting** — drag cards into correct categories (e.g., "Tax deductible or not?")
2. **Drag & Arrange** — order items on a timeline/stack (e.g., buying process steps, budget building)
3. **Property Card Picker** — compare illustrated property cards and choose based on criteria

### Future Interaction Types
- Visual Balance Scale (income vs expenses, gearing)
- Slider Dashboard (interactive cashflow modelling)
- Map-Based Challenges (tap the right state)
- Fill-the-Gap Flowcharts
- Before/After Reveals

**Mastery gating:** 70%+ on module final challenge to unlock next module.

---

## Learning Path (Module Map)

### Free Tier (Modules 1-4)
| # | Module | Key Concepts |
|---|--------|-------------|
| 1 | Property Investment 101 | Buy-to-hold, leverage, capital growth vs cashflow |
| 2 | Understanding Mortgages | LVR, LMI, fixed vs variable, offset, P&I vs IO |
| 3 | Your State, Your Rules | Stamp duty by state, FHB grants/schemes (personalised) |
| 4 | Rental Yield Basics | Gross vs net yield, calculating returns |

### Premium Tier (Modules 5-12)
| # | Module | Key Concepts |
|---|--------|-------------|
| 5 | Negative Gearing Mastery | How it works, tax impact, cashflow modelling |
| 6 | Capital Gains Tax | 50% discount, cost base, timing, main residence exemption |
| 7 | Depreciation Deep Dive | Div 43, Div 40, 2017 rules, quantity surveyors |
| 8 | Due Diligence Pro | Location analysis, supply/demand, building reports |
| 9 | Ownership Structures | Individual, joint, company, trust |
| 10 | Land Tax & Hidden Costs | State-by-state land tax, insurance, strata, rates |
| 11 | SMSF Property | Rules, LRBAs, sole purpose test |
| 12 | Portfolio Strategy | Debt recycling, equity extraction, 10-year plan |

---

## Gamification Mechanics

| Mechanic | Detail |
|----------|--------|
| **Streaks** | Daily login + complete 1 lesson. Milestones at 7, 30, 100 days |
| **Daily Challenge** | 1 fresh question/day, <60 seconds. Free for everyone |
| **XP & Levels** | Earn XP per question. Levels: Beginner Investor → Informed Buyer → Property Analyst → Portfolio Strategist |
| **Weekly Leaderboard** | Groups of ~30, weekly reset, top 3 promoted |
| **Badges** | "First Calculation", "Tax Expert", "Due Diligence Master", etc. |
| **Progress Map** | Visual journey showing completed/locked modules |
| **Hearts System** | Free = 5 hearts/day. Wrong = lose heart. Premium = unlimited |

---

## Freemium Model

### Free
- Modules 1-4, daily challenge, 5 hearts/day, basic leaderboard, progress tracking

### Premium ($9.99/mo or $89/year)
- All 12+ modules, unlimited hearts, interactive simulators, downloadable tools, certificate, streak freeze, weak-area analytics

### Conversion Trigger
After free modules → "Your Property IQ is 38/100. Unlock Premium to reach Expert."

---

## Design System

### Style: Soft Flat with Tactile Depth
Duolingo's pressable feel + Brilliant's clean intelligence. Flat design with subtle depth (bottom borders, soft shadows), rounded corners (12-16px).

### Color Palette
| Role | Hex | Usage |
|------|-----|-------|
| Primary | `#0D9488` | Buttons, nav, active states |
| Primary Dark | `#0F766E` | Hover, button depth borders |
| Primary Light | `#CCFBF1` | Highlights, selected states |
| Navy | `#1E293B` | Text, headers |
| Reward Gold | `#F59E0B` | XP, coins, streaks, achievements |
| Streak Orange | `#F97316` | Streaks, urgency CTAs |
| Success | `#10B981` | Correct answers, profit |
| Error | `#F43F5E` | Wrong answers, loss |
| Level Up Purple | `#8B5CF6` | Premium, milestones |
| Background | `#FAFAF9` | Page bg |
| Card | `#FFFFFF` | Card surfaces |
| Border | `#E7E5E4` | Dividers |

Default light mode, dark mode toggle available.

### Typography
**Plus Jakarta Sans** — geometric, slightly rounded, modern.
- Headings: 700 weight
- Body: 500 weight
- Use `tabular-nums` for financial figures

### Icons & Illustrations
- **Icons:** Phosphor Icons (regular + fill)
- **Illustrations:** Flat vector, 2-3 colors, geometric rounded
- **Mascot:** Stylized house with eyes. Sparingly used — onboarding, achievements, errors
- **Property visuals:** Simplified front-facing houses, flat gold coins, smooth curved charts

### Animations (Framer Motion)
- Card enter: slide up + fade, 300ms
- Correct: green pulse 1.02 scale
- Wrong: horizontal shake
- XP gain: counter + gold particles
- Level up: radial burst + confetti + mascot bounce
- Button press: scale 0.97 → 1.0
- All interactions < 400ms, celebrations < 800ms

---

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS 4
- Framer Motion (animations)
- Plus Jakarta Sans (Google Fonts)
- Phosphor Icons
- Supabase (auth, data, leaderboards) — Phase 3
- Stripe (subscriptions) — Phase 3
- Vercel (hosting)

---

## Build Phases

### Phase 1 — Core Learning Loop (MVP)
1. Design system setup (fonts, colors, Tailwind config, global styles)
2. State selection onboarding screen
3. Module/lesson data structure and content for Modules 1-2
4. Quiz engine — multiple choice, fill-in-blank, scenario-based
5. Visual interactions — bucket sorting, drag & arrange, card picker
6. Progress tracking (local storage)
7. Module map UI with mastery gating
8. Basic XP and level system

### Phase 2 — Gamification & Engagement
9. Streak system + daily challenge
10. Hearts system (free tier limit)
11. Badges and achievements
12. Weekly leaderboard (local mock first)
13. Animations and micro-interactions

### Phase 3 — Monetisation & Growth
14. Auth (Supabase) + user profiles
15. Stripe integration for Premium
16. Content gating (free vs premium)
17. Content for Modules 3-8
18. Certificate generation

### Phase 4 — Advanced Features
19. Interactive scenario simulators (slider dashboards)
20. Personalised analytics (weak areas)
21. Content for Modules 9-12
22. Dark mode
23. Push notifications / email reminders
