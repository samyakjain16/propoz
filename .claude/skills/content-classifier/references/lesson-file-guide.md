# Lesson File Guide

How to create, name, and wire new lesson files in the AU Property Learner app.

---

## Folder structure

Most modules (1–12) are a single flat file:
```
src/data/modules/
  module-01-property-101.ts
  module-02-mortgages.ts
  ...
```

**Module 13 uses a folder** (the template for future multi-lesson modules):
```
src/data/modules/module-13-broker-exclusive/
  index.ts                              ← module metadata only, imports lessons
  lesson-01-meeting-your-broker.ts
  lesson-02-hidden-deal.ts
  lesson-03-[slug].ts                   ← new lessons go here
```

> When a module (1–12) grows beyond 3 lessons, convert it to the folder pattern.
> Steps: create folder, move the file in as `index.ts`, extract each lesson to its own file.

---

## Adding a new lesson to Module 13

### 1. Create the lesson file

File: `src/data/modules/module-13-broker-exclusive/lesson-NN-[slug].ts`

Naming rules:
- `NN` = two-digit zero-padded number (e.g. `03`, `04`)
- `slug` = lowercase-hyphenated description of the lesson topic
- Example: `lesson-03-commercial-yield-traps.ts`

```typescript
import { Lesson } from "@/lib/types";

export const lesson03CommercialYieldTraps: Lesson = {
  id: "lesson-03-commercial-yield-traps",
  title: "Commercial Yield Traps",
  description: "One sentence description shown on the lesson card.",
  questions: [
    // Q1: always story-map (see story-map-authoring.md)
    // Q2–Q4: challenge questions
  ],
};
```

Export naming convention: `lessonNN` + PascalCase slug (e.g. `lesson03CommercialYieldTraps`).

### 2. Wire into index.ts

Open `src/data/modules/module-13-broker-exclusive/index.ts` and:

```typescript
import { lesson03CommercialYieldTraps } from "./lesson-03-commercial-yield-traps";

export const module13: Module = {
  // ... metadata unchanged ...
  lessons: [
    lesson01MeetingYourBroker,
    lesson02HiddenDeal,
    lesson03CommercialYieldTraps,  // ← add here
  ],
};
```

### 3. That's it

No changes needed to `src/data/modules/index.ts` — it imports `module13` from the folder and TypeScript resolves `./module-13-broker-exclusive` to the folder's `index.ts` automatically.

---

## Adding a lesson to modules 1–12

Single-file modules don't have a lessons array yet. When adding the first additional lesson:

1. Open e.g. `src/data/modules/module-05-negative-gearing.ts`
2. Add to the `lessons` array directly (no separate file needed unless > 3 lessons):

```typescript
{
  id: "lesson-02-slug",
  title: "...",
  description: "...",
  questions: [...],
}
```

---

## Question ID conventions

| Field | Convention | Example |
|---|---|---|
| lesson id | `lesson-NN-slug` | `lesson-03-yield-traps` |
| question id | `qN-slug` | `q1-yield-map`, `q2-yield-calc` |
| node id (story-map) | `n1`, `n2`, ... | `n1`, `n2`, `n3` |
| connection style | `"normal"` or `"hidden"` | — |

---

## Lesson structure pattern (standard 4-question layout)

```
Q1: story-map          — spatial journey map showing the concept visually
Q2: redline-reveal     — expose a hidden clause/number (if financial manipulation involved)
    OR slider-explorer — let user adjust variables to feel the impact
    OR swipe-cards     — true/false misconception buster
Q3: deal-scanner       — spot the risk across 3 real-world deals
    OR build-stack     — build a sequence or checklist
Q4: bucket-sort        — classify terms into two categories
    OR match-pairs     — match concepts to definitions
```

Not every topic needs all 4. Use 2–3 if the concept is simpler.
