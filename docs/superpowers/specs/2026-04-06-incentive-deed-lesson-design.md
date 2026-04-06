# The Hidden Deal — Incentive Deed Lesson Design
**Date:** 2026-04-06  
**Module:** 13 (Broker Exclusive)  
**Lesson:** "The Hidden Deal" (new lesson to be added as `lesson-02-hidden-deal`)  
**Total XP:** 90 (4 questions × ~22 XP each)

---

## Context

A property expert explained a critical commercial property trap: a lease can show $430K/year in rent, all outgoings paid, and pass a bank's due diligence — but a hidden "incentive deed" attached to the deal can grant the tenant 12 months rent-free or waive the bond entirely. Most buyers never see it. This lesson teaches the user to recognise, reveal, and classify what belongs in each document.

The lesson sits in Module 13 (broker-exclusive) because this is advanced commercial property knowledge, not covered by any existing module (Modules 1-12 cover residential due diligence, mortgages, tax, state rules, etc).

---

## Lesson Structure

```
lesson-02-hidden-deal
├── Q1: story-map        "The Deal Journey" (explainer — always correct)
├── Q2: redline-reveal   "What Did You Actually Buy?" (calculate real income)
├── Q3: deal-scanner     "Scan for Hidden Risk" (pattern recognition)
└── Q4: bucket-sort      "Which Document Is It In?" (classification)
```

---

## Q1 — Story Map: "The Deal Journey"

### New Type: `story-map`

**Learning objective:** Understand how an incentive deed sits hidden alongside a commercial lease and changes the actual deal.

**Interaction:** Sequential node reveal. User taps current node → SVG connector animates (pathLength 0→1) → next node springs in. At the 4th→5th connector, path is dashed and red, node 5 slides in from x:40 with slight rotation (feels "sneaky"). Always resolves `onAnswer(true)` — it's an explainer.

**Nodes (in order):**
1. 🏢 Commercial Property Listed — `public/elements/commercial_building.png` (placeholder: use house1.png)
2. 📄 Lease: $430K/yr, all outgoings — `public/elements/contract_document.png` (placeholder: Phosphor `FileText`)
3. 🏦 Bank Approves Lending — `public/elements/bank_building.png` (placeholder: Phosphor `Bank`)
4. ✅ Due Diligence: Clear — Phosphor `CheckCircle` (teal)
5. 🔒 Hidden: Incentive Deed — `public/elements/secret_document.png` (placeholder: Phosphor `Lock`)
6. ⚠️ Year 1 Income: $0 — Phosphor `Warning` (red), pulse animation

**Connector at 4→5:** dashed SVG stroke, rose-500, slower draw (1.2s vs 0.5s for others).

**Animation spec:**
- Connector draw: `motion.path` pathLength 0→1, `SPRING.gentle`, duration 0.6s (dashed connector: 1.2s)
- Node reveal: `opacity` 0→1 + `y` 20→0, `SPRING.bouncy`
- Node 5 slide-in: `x` 40→0 + `rotate` 3→0, `SPRING.gentle` (sneaky feel)
- Node 6 pulse: `animate={{ scale: [1, 1.06, 1] }}`, repeat Infinity, 1.4s, ease "easeInOut", color rose-500

**TypeScript interface:**
```typescript
export interface StoryMapQuestion extends BaseQuestion {
  type: "story-map";
  title: string;
  nodes: {
    id: string;
    label: string;
    sublabel?: string;
    icon?: string;        // Phosphor icon name (fallback)
    image?: string;       // public/ path (preferred)
    variant?: "normal" | "hidden" | "warning";
  }[];
  hiddenConnectorAfter: number; // index of node after which connector turns red/dashed
}
```

---

## Q2 — Redline Reveal: "What Did You Actually Buy?"

### New Type: `redline-reveal`

**Learning objective:** Calculate actual Year 1 income when an incentive deed overrides lease terms.

**Interaction:** Styled "legal document" card. Yellow-highlighted clauses are tappable. Tap a clause → strikethrough animates across (scaleX 0→1, rose-500), real clause slides in below. After all 3 clauses are tapped, the income tally at the bottom animates from $430,000 to $0 (numeric roll). Then a follow-up MCQ appears.

**Document clauses:**
| Clause | Lease Says | Incentive Deed Overrides |
|--------|-----------|--------------------------|
| Annual Rent | $430,000/yr | 12 months rent-free → $0 |
| Bond | 3 months rent ($107,500) | No bond required |
| Term | 15 years | 15 years (unchanged ✓) |

**Follow-up MCQ:**
- Q: "What is the gross income from this property in Year 1?"
- Options: `["$430,000", "$322,500", "$0", "$107,500"]`
- Correct: index 2 (`"$0"`)

**Animation spec:**
- Tap highlight: bg amber-200→transparent, duration 0.3s
- Strikethrough: `scaleX` 0→1 from left, `SPRING.snappy`, transformOrigin "left"
- Reveal clause: `height` 0→auto + `opacity` 0→1, `SPRING.gentle`, 0.4s delay
- Income counter: `useEffect` + `setInterval` counting down from 430000→0 over 1.2s (16ms steps) when all 3 tapped; display as `$${value.toLocaleString()}`
- Wrong MCQ answer: document `x` [-4,4,-4,0], `SPRING.snappy`
- Correct: `ParticleBurst` count=10, colors=["#10B981","#F59E0B"]

**TypeScript interface:**
```typescript
export interface RedlineRevealQuestion extends BaseQuestion {
  type: "redline-reveal";
  title: string;
  clauses: {
    id: string;
    leaseText: string;
    deedText: string;         // what the deed says instead
    deedType: "override" | "unchanged";
  }[];
  incomeLine: {
    label: string;            // "Year 1 Gross Income"
    leaseValue: number;       // 430000
    realValue: number;        // 0
    unit: string;             // "/yr"
  };
  followUpQuestion: string;
  followUpOptions: string[];
  correctFollowUp: number;
  explanation: string;
}
```

---

## Q3 — Deal Scanner: "Scan for Hidden Risk"

### New Type: `deal-scanner`

**Learning objective:** Identify which commercial deals have hidden incentive deed risks versus genuinely clean terms.

**Interaction:** 3 deal cards queue up. User taps "Scan" → animated teal beam sweeps top-to-bottom across the card over ~1.5s, revealing hidden text layer as it passes. Then user taps "Clean Deal" (emerald) or "Red Flag" (rose). Next card slides in.

**3 deals (randomised order):**
1. **Greenfield Childcare, SA** — "6 months rent-free via incentive deed" → Red Flag
2. **Metro Office, VIC** — "Standard lease, no incentive deed, bond held" → Clean Deal  
3. **Retail Strip, QLD** — "No bond, fitout contribution $150K via separate deed" → Red Flag

**Scan beam reveal:** Hidden text is masked with `overflow-hidden` + `clipPath`. As beam `y` position increases, clip path expands to reveal text below the beam. Beam = `motion.div` with teal gradient + blur shadow.

**Animation spec:**
- Card queue entry: `x` 300→0, `SPRING.bouncy`
- Scan beam: `y` -100%→100%, `duration` 1.5s, easing "linear"
- Hidden text reveal: `clipPath` inset(100%→0%) synced to beam position
- Correct answer (either "Red Flag" or "Clean Deal" when right): `ParticleBurst` count=8, colors=["#10B981","#F59E0B"]
- "Red Flag" correct: card background rose-50, shake `x` [-6,6,-6,0], then particles
- "Clean Deal" correct: card background emerald-50, tick `scale` 0→1, `SPRING.bouncy`, then particles
- Wrong answer: card background slate-100, `x` [-4,4,-4,0] shake, no particles
- Card exit: `x` 0→-300, `opacity` 1→0, `SPRING.snappy`

**Score:** 1 point per correct (2 of 3 required to pass, full correct = bonus particles)

**TypeScript interface:**
```typescript
export interface DealScannerQuestion extends BaseQuestion {
  type: "deal-scanner";
  instruction: string;
  deals: {
    id: string;
    name: string;
    location: string;
    leaseHeadline: string;    // what it looks like on surface
    hiddenRisk?: string;      // revealed during scan (undefined = clean)
    isRisk: boolean;
  }[];
  passMark: number;           // number of correct scans required
  explanation: string;
}
```

---

## Q4 — Folder Sort: "Which Document Is It In?"

### Reuses: `bucket-sort`

**Learning objective:** Know which terms belong in the formal lease vs the separate incentive deed.

**Customisation:** Bucket labels styled as folder headers. Bucket 0 = "THE LEASE" (blue), Bucket 1 = "INCENTIVE DEED" (amber). No code changes needed — existing BucketSort handles this via data.

**Items (7 total):**
| Item | Correct Bucket |
|------|---------------|
| "$430,000 annual rent" | 0 — Lease |
| "Tenant pays all outgoings" | 0 — Lease |
| "15 year term" | 0 — Lease |
| "National operator as tenant" | 0 — Lease |
| "12 months rent-free" | 1 — Incentive Deed |
| "No bond required" | 1 — Incentive Deed |
| "Fitout contribution $200K" | 1 — Incentive Deed |

**TypeScript data shape** uses existing `BucketSortQuestion` — no new type needed.

**Explanation:** "The formal lease is what banks and buyers see first. The incentive deed lives separately — often as a side letter or attachment. Always ask: 'Is there an incentive deed or side agreement?' If yes, request it before going unconditional."

---

## New Files to Create

| File | Purpose |
|------|---------|
| `src/components/interactions/StoryMap.tsx` | Q1 component |
| `src/components/interactions/RedlineReveal.tsx` | Q2 component |
| `src/components/interactions/DealScanner.tsx` | Q3 component |

## Files to Modify

| File | Change |
|------|--------|
| `src/lib/types.ts` | Add `story-map`, `redline-reveal`, `deal-scanner` to `QuestionType`; add 3 new interfaces; add to `Question` union |
| `src/app/learn/[moduleId]/[lessonId]/page.tsx` | Add 3 new cases to `QuestionRenderer` switch |
| `src/data/modules/module-13-broker-exclusive.ts` | Add `lesson-02-hidden-deal` with all 4 questions |

---

## Asset Placeholders (real PNGs to be sourced later)

Assets used in components will fall back gracefully:
- If `image` field is undefined, component uses Phosphor icon fallback
- All `public/elements/` references are optional — components must render without them

Placeholder paths (to be replaced when assets arrive):
```
public/elements/commercial_building.png  → fallback: Phosphor "Buildings"
public/elements/contract_document.png   → fallback: Phosphor "FileText"
public/elements/bank_building.png       → fallback: Phosphor "Bank"
public/elements/secret_document.png     → fallback: Phosphor "Lock"
```

---

## Verification Steps

1. Run `npm run dev`, navigate to Module 13 → Lesson 2
2. Q1: Tap through all 6 nodes — confirm path draws sequentially, node 5 slides in from right, node 6 pulses red
3. Q2: Tap all 3 clauses — confirm strikethroughs animate, income counter rolls to $0, MCQ appears. Select wrong → shake. Select correct → particles
4. Q3: Tap "Scan" on each card — confirm beam sweeps, hidden text reveals, Red Flag/Clean Deal selection gives correct feedback for all 3
5. Q4: Sort all 7 items — confirm 4 go to Lease, 3 to Incentive Deed
6. Confirm XP totals add up: 22+23+22+23 = 90
7. TypeScript: `npm run build` — zero type errors

---

## Content Classification Skill (Next Session)

A separate skill (`content-classifier`) will be created that:
- Takes: transcript + topic description
- Checks all 13 module topics + lesson descriptions
- Routes: existing module/lesson → or → Module 13 new lesson
- Output: recommended placement + confidence score

This is out of scope for this implementation but was discussed as the next piece.
