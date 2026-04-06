# Question Data Patterns

Shared reference used by both `/concept-research` and `/challenge-design`.

- **concept-research** uses this to understand learning mechanics and how to structure content briefs
- **challenge-design** uses this to map learning mechanics to interaction types (existing or new) and produce TypeScript data

Below: how learning mechanics map to the 11 existing question types, with TypeScript interface reminders and examples from `modules.ts`.

## Concept-to-Type Mapping

| Content Pattern | Best Type(s) | Example |
|----------------|-------------|---------|
| Classify items into 2 categories | `bucket-sort` | "Sort costs into Before Settlement vs After Settlement" |
| Binary yes/no on a series of items | `swipe-cards` | "Swipe right if deductible, left if not" |
| Classify + compare weight/magnitude | `balance-scale` | "Place income vs expenses, then determine gearing" |
| Order/sequence/rank items | `drag-arrange` | "Put the buying steps in order" |
| Explore how changing inputs affects output | `slider-explorer` | "Adjust property price and yield to see rental income" |
| Select items to hit a target total | `build-stack` | "Select all upfront costs to build total" |
| Compare 2-3 options with data | `card-picker` | "Which property suits this investor?" |
| Match terms to definitions/roles | `match-pairs` | "Match each professional to their role" |
| Navigate a yes/no decision | `decision-tree` | "Should you fix your rate? Depends on..." |
| Select Australian states on a map | `tap-map` | "Which states have the highest FHOG?" |
| Trace money/process flow through nodes | `money-flow` | "Connect the rental income flow: tenant → agent → owner → ATO" |

## Type Reference & Patterns

### bucket-sort
**When**: Binary classification of 5-8 items. Good for teaching vocabulary and categories.

```typescript
{
  id: "m1-l1-q1",
  type: "bucket-sort",
  xp: 20,
  instruction: "Sort these property traits into Growth Strategy or Cashflow Strategy",
  buckets: ["Growth Strategy", "Cashflow Strategy"],
  items: [
    { label: "Inner-city location, high demand", correctBucket: 0 },
    { label: "High rental yield (6%+)", correctBucket: 1 },
    // 4-6 more items...
  ],
  explanation: "Growth properties focus on capital appreciation...",
}
```

**Tips**: Keep to 2 buckets (interface supports only 2). Items should be clearly one category — avoid ambiguous items that could go either way.

---

### swipe-cards
**When**: Binary classification, one item at a time. Good for "deductible or not", "true or false" type content.

```typescript
{
  id: "m3-l1-q3",
  type: "swipe-cards",
  xp: 20,
  instruction: "Swipe RIGHT if this can reduce your stamp duty, LEFT if it can't",
  rightLabel: "Reduces Stamp Duty",
  leftLabel: "No Effect",
  cards: [
    { label: "Being a first home buyer", description: "Most states offer FHB concessions", correct: "right" as const },
    { label: "Having a bigger deposit", description: "Stamp duty is based on purchase price", correct: "left" as const },
    // 4-6 more cards...
  ],
  explanation: "Stamp duty is based on the property's purchase price...",
}
```

**Tips**: Always use `as const` on the `correct` field. Include a `description` for context on each card.

---

### balance-scale
**When**: Two categories with numerical weight, plus a follow-up question. Good for income vs expenses, pros vs cons with magnitude.

```typescript
{
  id: "m1-l3-q2",
  type: "balance-scale",
  xp: 25,
  instruction: "Place each item on the Income or Expenses side of this investment property",
  leftLabel: "Income",
  rightLabel: "Expenses",
  items: [
    { label: "Weekly Rent: $500", value: 26000, side: "left" as const },
    { label: "Mortgage Repayments", value: 28000, side: "right" as const },
    // more items...
  ],
  correctHeavier: "right",
  followUpQuestion: "Is this property positively or negatively geared?",
  followUpOptions: ["Positively geared", "Negatively geared", "Neutrally geared"],
  correctFollowUp: 1,
  explanation: "When expenses exceed income, the property is negatively geared...",
}
```

**Tips**: Always use `as const` on `side` fields. The `value` is numerical weight — make it realistic. The follow-up question deepens understanding.

---

### drag-arrange
**When**: Items need ordering (sequence, ranking, timeline). Good for processes and steps.

```typescript
{
  id: "m1-l2-q1",
  type: "drag-arrange",
  xp: 20,
  instruction: "Arrange the property buying steps in the correct order",
  items: [
    { label: "Get mortgage pre-approval" },
    { label: "Research suburbs & shortlist" },
    { label: "Inspect properties & due diligence" },
    // more items...
  ],
  correctOrder: [0, 1, 2, 3, 4, 5], // indices in correct sequence
  explanation: "Always get pre-approval first...",
}
```

**Tips**: `correctOrder` uses array indices. If items are listed in correct order, `correctOrder` = `[0,1,2,3...]`. For scrambled correct order, map the index of each item to its correct position.

---

### slider-explorer
**When**: Exploring cause-and-effect with numbers. Good for financial calculations, "what if" scenarios.

```typescript
{
  id: "m1-l1-q3",
  type: "slider-explorer",
  xp: 25,
  scenario: "Explore how rental yield and property price interact.",
  sliders: [
    { label: "Property Price", min: 200000, max: 1000000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
    { label: "Gross Yield", min: 2, max: 8, step: 0.1, defaultValue: 4, unit: "%" },
  ],
  outputLabel: "Annual Rental Income",
  outputUnit: "$",
  formula: "(s0 * s1) / 100", // s0 = first slider, s1 = second slider
  question: "At $500,000 with a 5.2% yield, what's the approximate weekly rent?",
  options: ["About $350/week", "About $500/week", "About $650/week"],
  correctOption: 1,
  explanation: "$500,000 x 5.2% = $26,000/year / 52 = $500/week.",
  // Optional: capture a slider value into buyer profile
  profileCapture: {
    field: "estimatedIncome",
    sliderIndex: 0,
  },
}
```

**Tips**: Formula uses `s0`, `s1`, `s2` for slider values by index. Test the formula manually! Common functions: `Math.round()`, `Math.floor()`. The `profileCapture` is optional — only use when a slider represents user-specific data.

---

### build-stack
**When**: Selecting items that add up to a target total. Good for cost breakdowns, budgets.

```typescript
{
  id: "m1-l2-q2",
  type: "build-stack",
  xp: 25,
  scenario: "You're buying a $600,000 investment property in NSW.",
  instruction: "Select all the costs that apply to build your upfront cost stack",
  availableBlocks: [
    { label: "Deposit (10%)", value: 60000, included: true },
    { label: "Stamp Duty", value: 22490, included: true },
    { label: "Legal/Conveyancing", value: 1500, included: true },
    { label: "Monthly mortgage repayment", value: 2800, included: false }, // distractor
    // more blocks...
  ],
  correctTotal: 85490, // sum of included: true blocks
  tolerance: 1000, // +/- acceptable range
  unit: "$",
  explanation: "The key upfront costs are...",
}
```

**Tips**: `correctTotal` MUST equal the sum of all blocks where `included: true`. Always verify this arithmetic. `tolerance` allows for rounding. Include 2-3 distractors (`included: false`).

---

### card-picker
**When**: Comparing 2-3 options with data. Good for "which property/strategy is better for this scenario?"

```typescript
{
  id: "m1-l1-q2",
  type: "card-picker",
  xp: 25,
  scenario: "You're a first-time investor with a stable $95k salary...",
  cards: [
    {
      title: "Sydney Apartment",
      image: "/images/properties/apartment.jpg", // optional
      color: "primary", // optional
      stats: [
        { label: "Price", value: "$680,000" },
        { label: "Rental Yield", value: "3.2%" },
        { label: "10yr Growth", value: "High" },
      ],
    },
    // more cards (typically 2-3)
  ],
  correctIndex: 0,
  explanation: "For long-term wealth building with a stable income...",
}
```

**Tips**: Stats are key-value pairs shown on the card. Keep to 2-3 cards maximum. The scenario must provide enough context to determine the "correct" choice.

---

### match-pairs
**When**: 1:1 associations between terms and definitions/roles.

```typescript
{
  id: "m1-l2-q4",
  type: "match-pairs",
  xp: 20,
  instruction: "Match each professional to their role in the buying process",
  leftItems: [
    { id: "broker", label: "Mortgage Broker" },
    { id: "conveyancer", label: "Conveyancer" },
    // more...
  ],
  rightItems: [
    { id: "legal", label: "Handles legal paperwork & title transfer" },
    { id: "loans", label: "Finds competitive loan options" },
    // more...
  ],
  correctPairs: [
    ["broker", "loans"],
    ["conveyancer", "legal"],
  ],
  explanation: "Each professional plays a distinct role...",
}
```

**Tips**: Use semantic IDs (not "a", "b"). Left and right items must be equal count. Each left maps to exactly one right.

---

### decision-tree
**When**: Binary yes/no decision path. Good for "should you do X?" with conditions.

```typescript
{
  id: "m5-l3-q1",
  type: "decision-tree",
  xp: 25,
  instruction: "Navigate this decision tree to find out if negative gearing suits your situation",
  tree: {
    question: "Is your taxable income above $90,000?",
    yes: {
      question: "Can you cover a monthly shortfall of $200-500?",
      yes: {
        question: "Is your investment horizon 10+ years?",
        yes: { result: "Negative gearing could work well for you", resultIcon: "✅" },
        no: { result: "Short timeframe increases risk", resultIcon: "⚠️" },
      },
      no: { result: "Monthly shortfall may cause financial stress", resultIcon: "❌" },
    },
    no: { result: "Tax benefit is smaller at lower tax brackets", resultIcon: "⚠️" },
  },
  followUpQuestion: "What is the MAIN reason negative gearing benefits higher income earners more?",
  followUpOptions: [
    "They can afford more properties",
    "The tax deduction is worth more at higher marginal rates",
    "Banks lend them more money",
  ],
  correctFollowUp: 1,
  explanation: "A $10k loss saves $4,700 for someone in the 47% bracket but only $3,250 in the 32.5% bracket...",
}
```

**Tips**: Keep the tree to 2-3 levels deep (mobile screen constraint). Every branch must end in a `TreeLeaf` with `result` and `resultIcon`. The follow-up question tests understanding of the concept.

---

### tap-map
**When**: Geographic/state-based selection. Good for "which states have X?" or state comparisons.

```typescript
{
  id: "m3-l3-q1",
  type: "tap-map",
  xp: 20,
  instruction: "Tap the states where you DON'T pay land tax on investment properties",
  stateData: {
    NSW: { label: "NSW", value: 80 },
    VIC: { label: "VIC", value: 75 },
    QLD: { label: "QLD", value: 70 },
    WA: { label: "WA", value: 60 },
    SA: { label: "SA", value: 50 },
    TAS: { label: "TAS", value: 40 },
    ACT: { label: "ACT", value: 65 },
    NT: { label: "NT", value: 0 },
  },
  correctStates: ["NT"], // only NT has no land tax
  multiSelect: true,
  explanation: "The Northern Territory is the only jurisdiction without land tax...",
}
```

**Tips**: `stateData` uses state codes (NSW, VIC, QLD, WA, SA, TAS, ACT, NT). The `value` field creates heat-map intensity (0-100). Set `multiSelect: true` when multiple states can be correct.

---

### money-flow
**When**: Tracing money or processes through connected nodes. Good for "how does rent get from tenant to owner?"

```typescript
{
  id: "m4-l1-q3",
  type: "money-flow",
  xp: 25,
  instruction: "Connect the nodes to show how rental income flows",
  nodes: [
    { id: "tenant", label: "Tenant", icon: "🏠", column: 0, row: 0 },
    { id: "agent", label: "Property Manager", icon: "📋", column: 1, row: 0 },
    { id: "owner", label: "Landlord", icon: "👤", column: 2, row: 0 },
    { id: "ato", label: "ATO", icon: "🏛️", column: 2, row: 1 },
  ],
  correctFlow: [
    ["tenant", "agent"],
    ["agent", "owner"],
    ["owner", "ato"],
  ],
  explanation: "Rent flows: Tenant pays agent, agent takes their fee and forwards the rest...",
}
```

**Tips**: `column` (0-2) and `row` control grid position. `correctFlow` is ordered pairs `[from, to]`. Keep to 4-6 nodes maximum.

## Difficulty Scaffolding Pattern

Within a lesson, sequence questions by cognitive load:

| Position | Difficulty | Best Types | Purpose |
|----------|-----------|------------|---------|
| Q1-Q2 | Low (classify/recall) | bucket-sort, swipe-cards, match-pairs | Build vocabulary, establish categories |
| Q3-Q4 | Medium (apply/calculate) | slider-explorer, build-stack, tap-map | Work with real numbers, apply concepts |
| Q5-Q6 | High (analyze/decide) | card-picker, balance-scale, decision-tree, money-flow | Make judgments, synthesize understanding |

## XP Guidelines

| Complexity | XP | When |
|-----------|-----|------|
| 20 | Simple classification, matching | bucket-sort, swipe-cards, match-pairs, drag-arrange |
| 25 | Calculation, multi-step, comparison | slider-explorer, build-stack, card-picker, balance-scale, decision-tree, money-flow, tap-map |
| 30 | Daily challenge (standalone) | Any type in dailyChallenges.ts |
