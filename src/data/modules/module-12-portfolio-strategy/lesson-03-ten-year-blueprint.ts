import { Lesson } from "@/lib/types";

export const lesson03TenYearBlueprint: Lesson = {
  id: "lesson-3",
  title: "The 10-Year Blueprint",
  description: "Timeline planning, buffer strategy, and knowing when to hold, sell, or pivot",
  questions: [
    {
      id: "m12-l3-q1",
      type: "decision-tree",
      xp: 25,
      instruction: "Navigate the decision tree to find what this investor should do next",
      tree: {
        question: "Do you already own an investment property?",
        yes: {
          question: "Has your equity grown above 20% of current value?",
          yes: {
            question: "Can you pass bank serviceability for another loan?",
            yes: {
              result: "Refinance and buy your next property",
              resultIcon: "🏘️",
            },
            no: {
              result: "Focus on paying down debt to improve serviceability",
              resultIcon: "💳",
            },
          },
          no: {
            result: "Wait for equity growth — focus on maximising deductions",
            resultIcon: "⏳",
          },
        },
        no: {
          result: "Start with one well-researched property in a growth area",
          resultIcon: "🎯",
        },
      },
      followUpQuestion: "Why is serviceability the biggest constraint for portfolio growth?",
      followUpOptions: [
        "Because banks charge more for multiple loans",
        "Because banks assess ALL your debts when approving a new loan",
        "Because you can only have 4 investment loans maximum",
      ],
      correctFollowUp: 1,
      explanation: "Banks assess your TOTAL debt obligations when you apply for a new loan. Each existing mortgage reduces your borrowing capacity for the next property. This is why investors focus on debt reduction between purchases — it restores serviceability for the next acquisition.",
    },
    {
      id: "m12-l3-q2",
      type: "build-stack",
      xp: 25,
      scenario: "You own 2 investment properties. Calculate the 6-month emergency buffer you should hold.",
      instruction: "Select all items you need to cover for 6 months without rental income",
      availableBlocks: [
        { label: "Mortgage 1 (6 months × $2,800/mo)", value: 16800, included: true },
        { label: "Mortgage 2 (6 months × $2,200/mo)", value: 13200, included: true },
        { label: "Rates, insurance, strata (6mo × $900/mo)", value: 5400, included: true },
        { label: "Property management fees", value: 0, included: false },
        { label: "Interest rate rise buffer (+1%)", value: 3000, included: true },
        { label: "Emergency repair fund", value: 5000, included: true },
        { label: "Your personal living expenses", value: 0, included: false },
      ],
      correctTotal: 43400,
      tolerance: 2000,
      unit: "$",
      explanation: "6-month buffer for 2 properties: ~$43,400. This covers mortgages, holding costs, a rate-rise cushion, and emergency repairs. PM fees don't apply during vacancy (no rent = no PM fee). Personal expenses are a separate buffer. Keep this in an offset account — it saves interest AND provides safety.",
    },
    {
      id: "m12-l3-q3",
      type: "card-picker",
      xp: 25,
      scenario: "You've held Property A for 8 years (45% growth, 2.8% yield) and Property B for 4 years (25% growth, 4.5% yield). You need to sell one to reduce debt.",
      cards: [
        {
          title: "Sell Property A",
          stats: [
            { label: "Capital Gain", value: "$225,000" },
            { label: "CGT (after 50% discount)", value: "$41,625" },
            { label: "Equity Released", value: "$350,000" },
            { label: "Yield Lost", value: "2.8% (low)" },
          ],
        },
        {
          title: "Sell Property B",
          stats: [
            { label: "Capital Gain", value: "$112,500" },
            { label: "CGT (after 50% discount)", value: "$20,813" },
            { label: "Equity Released", value: "$180,000" },
            { label: "Yield Lost", value: "4.5% (good)" },
          ],
        },
      ],
      correctIndex: 0,
      explanation: "Sell the low-yield Property A. Despite higher CGT, it releases $350k and removes a cashflow drag. Property B's 4.5% yield contributes positive cashflow and still has strong growth ahead. The freed capital reduces debt by $350k, saving ~$22,750/year in interest.",
    },
    {
      id: "m12-l3-q4",
      type: "swipe-cards",
      xp: 20,
      instruction: "Swipe RIGHT if this is a sign to KEEP holding, LEFT if it's a sign to consider SELLING",
      rightLabel: "Keep Holding",
      leftLabel: "Consider Selling",
      cards: [
        { label: "Property is in a high-growth corridor with new infrastructure", correct: "right" as const },
        { label: "Consistently underperforms the market for 5+ years", correct: "left" as const },
        { label: "Yield below 2.5% and suburb is oversupplied", correct: "left" as const },
        { label: "Strong tenant demand, low vacancy in the area", correct: "right" as const },
        { label: "Major maintenance needed ($50k+ roof/structural)", description: "Capital-intensive for uncertain return", correct: "left" as const },
        { label: "You're over-leveraged and losing sleep", description: "Financial stress is a valid reason", correct: "left" as const },
        { label: "Area rezoned for higher density — land value likely to jump", correct: "right" as const },
      ],
      explanation: "Hold when fundamentals are strong (growth, demand, infrastructure). Sell chronic underperformers, capital-intensive problems, or when you're under financial stress. There's no shame in selling — the goal is a portfolio that serves your life goals, not a property collection.",
    },
  ],
};
