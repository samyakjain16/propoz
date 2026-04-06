import { Lesson } from "@/lib/types";

export const lesson04RetireAt45: Lesson = {
  id: "lesson-4",
  title: "Retire at 45",
  description: "How property + super can fund early retirement by your mid-40s",
  questions: [
    // ── Q1: Story Map — The full journey from 28 to 67 ──
    {
      id: "q1-retire-at-45-roadmap",
      type: "story-map" as const,
      xp: 20,
      title: "The Retire-at-45 Roadmap",
      nodes: [
        {
          id: "n1",
          label: "Age 28: Start",
          sublabel: "Buy first home",
          icon: "House",
          variant: "normal" as const,
          position: { x: 50, y: 10 },
          number: 1,
        },
        {
          id: "n2",
          label: "17 Years: Build",
          sublabel: "Add 2 IPs, pay all off",
          icon: "Buildings",
          variant: "normal" as const,
          position: { x: 50, y: 29 },
          number: 2,
        },
        {
          id: "n3",
          label: "Age 45: Free",
          sublabel: "$3M assets, $0 debt",
          icon: "CheckCircle",
          variant: "normal" as const,
          position: { x: 50, y: 50 },
          number: 3,
        },
        {
          id: "n4",
          label: "Option A: Rent",
          sublabel: "Live off rental income",
          icon: "House",
          variant: "normal" as const,
          position: { x: 24, y: 70 },
          number: 4,
        },
        {
          id: "n5",
          label: "Option B: Invest",
          sublabel: "$150k/yr at 5%",
          icon: "Bank",
          variant: "normal" as const,
          position: { x: 74, y: 70 },
          number: 5,
        },
        {
          id: "n6",
          label: "Age 60: Super",
          sublabel: "~$800k unlocked",
          icon: "Bank",
          variant: "hidden" as const,
          position: { x: 50, y: 87 },
          number: 6,
        },
      ],
      connections: [
        { from: "n1", to: "n2", style: "normal" as const },
        { from: "n2", to: "n3", style: "normal" as const },
        { from: "n3", to: "n4", style: "normal" as const },
        { from: "n3", to: "n5", style: "normal" as const },
        { from: "n4", to: "n6", style: "hidden" as const },
        { from: "n5", to: "n6", style: "hidden" as const },
      ],
      stepNarratives: [
        "You're 28 — buy your first home using first home buyer incentives.",
        "Over 17 years, add two investment properties and pay off all debt.",
        "At 45, you're debt-free with $3M in property and zero mortgage.",
        "Pick your income path: rent out the properties or sell and invest the proceeds.",
        "At 60, superannuation unlocks — potentially $800k, tax-free below threshold.",
      ],
      conceptSummary:
        "Retiring at 45 in Australia is achievable by owning a home and two investment properties, all debt-free, by your mid-40s. The 15-year gap to 60 is funded by rental or investment income; then superannuation bridges you to the age pension at 67 as a final safety net. Starting at 28 gives compounding 17 years to clear all debt — the earlier you start, the shorter the bridge you need.",
    },

    // ── Q2: Retirement Income Calculator ──
    {
      id: "q2-retirement-income-dial",
      type: "slider-explorer" as const,
      xp: 25,
      scenario:
        "Explore how your invested portfolio size and return rate determines annual retirement income. This is the 'income bridge' from age 45 to 60 — before super kicks in.",
      sliders: [
        {
          label: "Portfolio Value",
          min: 500000,
          max: 5000000,
          step: 100000,
          defaultValue: 3000000,
          unit: "$",
          prefix: "$",
        },
        {
          label: "Annual Return Rate",
          min: 2,
          max: 8,
          step: 0.5,
          defaultValue: 5,
          unit: "%",
        },
      ],
      outputLabel: "Annual Retirement Income",
      outputUnit: "$",
      formula: "Math.round(s0 * s1 / 100)",
      question:
        "Jack sells his 3 debt-free properties for ~$3M and invests at 5% p.a. What annual income does that generate?",
      options: ["$75,000", "$150,000", "$300,000"],
      correctOption: 1,
      explanation:
        "$3M × 5% = $150,000 per year. Split between two people, this is ~$75,000 each — potentially zero tax if below the tax-free threshold. At 4% the same $3M only generates $120k, so the return rate matters. That's why the quality of investments post-sale is critical to making the 15-year bridge to 60 work.",
    },

    // ── Q3: Life Stage Match ──
    {
      id: "q3-life-stage-match",
      type: "match-pairs" as const,
      xp: 20,
      instruction: "Match each financial action to the correct phase of the retire-at-45 journey",
      leftItems: [
        { id: "a", label: "Buy first home using FHOG/FHSS" },
        { id: "b", label: "All properties paid off, zero debt" },
        { id: "c", label: "Live off rental or invested income" },
        { id: "d", label: "Top up super, access tax-free income" },
      ],
      rightItems: [
        { id: "r1", label: "Age 28 — The Start" },
        { id: "r2", label: "Age 45 — Retirement Day" },
        { id: "r3", label: "Age 45–60 — The Bridge" },
        { id: "r4", label: "Age 60 — Super Unlocks" },
      ],
      correctPairs: [
        ["a", "r1"],
        ["b", "r2"],
        ["c", "r3"],
        ["d", "r4"],
      ],
      explanation:
        "Each phase has a specific focus: 28–45 is about building and paying down, 45 is the freedom milestone, 45–60 is the income bridge, and 60 unlocks superannuation's tax advantages. Knowing which actions belong in which phase prevents common mistakes like accessing super too early or selling properties at the wrong time.",
    },

    // ── Q4: Retirement Reality Check ──
    {
      id: "q4-retirement-myths",
      type: "swipe-cards" as const,
      xp: 20,
      instruction:
        "Swipe RIGHT if TRUE about the retire-at-45 strategy, LEFT if it's a MYTH",
      rightLabel: "True",
      leftLabel: "Myth",
      cards: [
        {
          label: "Super can be accessed tax-free at 60 if balance is under $1.9M",
          correct: "right" as const,
        },
        {
          label: "The age pension at 67 is the primary retirement income in this strategy",
          correct: "left" as const,
        },
        {
          label: "$3M invested at 5% generates $150,000 per year",
          correct: "right" as const,
        },
        {
          label: "You can't retire before 60 in Australia without superannuation",
          correct: "left" as const,
        },
        {
          label: "Selling all properties is the only way to fund early retirement",
          correct: "left" as const,
        },
        {
          label: "Spending typically decreases after 60, allowing some capital drawdown",
          correct: "right" as const,
        },
      ],
      explanation:
        "The age pension is a safety net at 67, not the goal. Super provides tax-free income after 60 if below the $1.9M threshold ($3.8M for couples). The 45-to-60 bridge runs entirely on investment income — no super needed. Keeping properties (rather than selling) is a valid alternative income path. This strategy is about creating options, not following a single script.",
    },
  ],
};
