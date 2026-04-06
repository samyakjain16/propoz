import { Lesson } from "@/lib/types";

export const lesson03TaxAdvantages: Lesson = {
  id: "lesson-3",
  title: "SMSF Tax Advantages & Traps",
  description: "Contribution strategies, accumulation vs pension phase, and compliance",
  questions: [
    {
      id: "m11-l3-q1",
      type: "balance-scale",
      xp: 25,
      instruction: "Compare the annual tax on $50,000 rental income — SMSF (accumulation) vs Personal (37% bracket)",
      leftLabel: "SMSF Tax (15%)",
      rightLabel: "Personal Tax (37%)",
      items: [
        { label: "SMSF: 15% of $50,000", value: 7500, side: "left" as const },
        { label: "Personal: 37% of $50,000", value: 18500, side: "right" as const },
      ],
      correctHeavier: "right" as const,
      followUpQuestion: "The annual tax saving of holding in SMSF vs personal is:",
      followUpOptions: [
        "$5,000/year",
        "$11,000/year",
        "$18,500/year — you pay no tax in SMSF",
      ],
      correctFollowUp: 1,
      explanation: "SMSF saves $11,000/year in tax on $50k income ($7,500 vs $18,500). Over 15 years, that's $165,000 in tax savings. In pension phase, tax drops to $0 — saving the full $18,500/year. But SMSF annual costs ($5,000-8,000) reduce the net benefit.",
    },
    {
      id: "m11-l3-q2",
      type: "match-pairs",
      xp: 20,
      instruction: "Match each SMSF phase to its tax treatment",
      leftItems: [
        { id: "acc-inc", label: "Accumulation — income" },
        { id: "acc-cgt", label: "Accumulation — CGT (12+ months)" },
        { id: "pen-inc", label: "Pension phase — income" },
        { id: "pen-cgt", label: "Pension phase — CGT" },
      ],
      rightItems: [
        { id: "r1", label: "15% tax" },
        { id: "r2", label: "10% tax (33% discount on 15%)" },
        { id: "r3", label: "0% tax" },
        { id: "r4", label: "0% tax" },
      ],
      correctPairs: [
        ["acc-inc", "r1"],
        ["acc-cgt", "r2"],
        ["pen-inc", "r3"],
        ["pen-cgt", "r4"],
      ],
      explanation: "SMSF tax rates are the most favourable in Australia. Accumulation: 15% income, 10% CGT (the 33% discount reduces 15% to 10%). Pension phase: ZERO on everything. The transition to pension phase is the most powerful tax event in SMSF property ownership.",
    },
    {
      id: "m11-l3-q3",
      type: "slider-explorer",
      xp: 25,
      scenario: "Explore the impact of the transfer balance cap on moving SMSF assets to pension phase.",
      sliders: [
        { label: "SMSF Total Balance", min: 500000, max: 3000000, step: 100000, defaultValue: 2000000, unit: "$", prefix: "$" },
        { label: "Transfer Balance Cap", min: 1700000, max: 1900000, step: 100000, defaultValue: 1900000, unit: "$", prefix: "$" },
      ],
      outputLabel: "Amount Remaining in Accumulation (15% tax)",
      outputUnit: "$",
      formula: "Math.round(Math.max(0, s0 - s1))",
      question: "With a $2M SMSF balance and $1.9M transfer balance cap, how much stays in the 15% tax zone?",
      options: ["$0 — it all goes to pension", "$100,000", "$500,000"],
      correctOption: 1,
      explanation: "Only $1.9M can move to tax-free pension phase. The remaining $100,000 stays in accumulation at 15% tax. If your SMSF property is worth more than the cap, part of the income will still be taxed. The transfer balance cap ($1.9M for 2023-24) is indexed.",
    },
    {
      id: "m11-l3-q4",
      type: "card-picker",
      xp: 25,
      scenario: "Two investors each have $600k in super and want property exposure. Compare SMSF direct property vs a listed property fund (A-REIT) inside their existing industry fund.",
      cards: [
        {
          title: "SMSF Direct Property",
          stats: [
            { label: "Annual Return", value: "~5% yield + growth" },
            { label: "Annual Costs", value: "$5,000-8,000" },
            { label: "Liquidity", value: "Very low" },
            { label: "Diversification", value: "One property" },
          ],
        },
        {
          title: "A-REIT in Industry Fund",
          stats: [
            { label: "Annual Return", value: "~5-7% total" },
            { label: "Annual Costs", value: "~$3,000 (0.5%)" },
            { label: "Liquidity", value: "High (sell anytime)" },
            { label: "Diversification", value: "50+ properties" },
          ],
        },
      ],
      correctIndex: 1,
      explanation: "For $600k, the A-REIT provides instant diversification across 50+ properties, lower costs, high liquidity, and similar returns. SMSF direct property concentrates risk in one asset and costs $2,000-5,000 more per year. Direct SMSF property makes most sense with $1M+ in super.",
    },
  ],
};
