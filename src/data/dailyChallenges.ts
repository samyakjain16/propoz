import { Question } from "@/lib/types";

// Pool of daily challenge questions — one is picked per day based on date
export const DAILY_CHALLENGES: Question[] = [
  {
    id: "dc-1",
    type: "swipe-cards",
    xp: 30,
    instruction: "Quick fire! Swipe RIGHT for true, LEFT for false",
    rightLabel: "True",
    leftLabel: "False",
    cards: [
      { label: "LMI protects the LENDER, not the borrower", correct: "right" },
      { label: "Stamp duty is the same in every Australian state", correct: "left" },
      { label: "An offset account reduces the interest you pay", correct: "right" },
    ],
    explanation: "LMI protects the bank. Stamp duty varies hugely by state. Offset accounts are one of the most powerful tools for reducing interest.",
  },
  {
    id: "dc-2",
    type: "bucket-sort",
    xp: 30,
    instruction: "Quick sort: Capital Expense or Tax Deductible?",
    buckets: ["Capital (not deductible)", "Tax Deductible"],
    items: [
      { label: "Kitchen renovation", correctBucket: 0 },
      { label: "Mortgage interest", correctBucket: 1 },
      { label: "Property management fees", correctBucket: 1 },
      { label: "Adding a new bedroom", correctBucket: 0 },
    ],
    explanation: "Improvements that add VALUE are capital expenses (claimed via depreciation over time). Regular operating costs like interest and management are immediately deductible.",
  },
  {
    id: "dc-3",
    type: "card-picker",
    xp: 30,
    scenario: "You have $50,000. Which gives better leverage?",
    cards: [
      {
        title: "Option A",
        stats: [
          { label: "Strategy", value: "Buy $50k shares" },
          { label: "Leverage", value: "1:1 (none)" },
          { label: "If 7% growth", value: "+$3,500" },
        ],
      },
      {
        title: "Option B",
        stats: [
          { label: "Strategy", value: "$50k deposit → $250k property" },
          { label: "Leverage", value: "5:1" },
          { label: "If 7% growth", value: "+$17,500" },
        ],
      },
    ],
    correctIndex: 1,
    explanation: "Property's superpower is leverage. $50k controls $250k of assets, so 7% growth is on the full $250k = $17,500 vs just $3,500 on shares. Of course, leverage amplifies losses too.",
  },
  {
    id: "dc-4",
    type: "match-pairs",
    xp: 30,
    instruction: "Speed match! Connect each acronym to its meaning",
    leftItems: [
      { id: "lvr", label: "LVR" },
      { id: "lmi", label: "LMI" },
      { id: "io", label: "IO" },
      { id: "pi", label: "P&I" },
    ],
    rightItems: [
      { id: "r1", label: "Loan to Value Ratio" },
      { id: "r2", label: "Lenders Mortgage Insurance" },
      { id: "r3", label: "Interest Only" },
      { id: "r4", label: "Principal & Interest" },
    ],
    correctPairs: [
      ["lvr", "r1"],
      ["lmi", "r2"],
      ["io", "r3"],
      ["pi", "r4"],
    ],
    explanation: "These are the four most common acronyms in Australian property investing. Know them inside out!",
  },
  {
    id: "dc-5",
    type: "drag-arrange",
    xp: 30,
    instruction: "Rank from HIGHEST to LOWEST typical Australian rental yield",
    items: [
      { label: "Regional mining town (7-10%)" },
      { label: "Outer suburban house (4-6%)" },
      { label: "Inner Sydney apartment (2-3%)" },
    ],
    correctOrder: [0, 1, 2],
    explanation: "Higher yields typically come with higher risk. Mining towns can have great yields but also high vacancy. Inner Sydney has low yield but strong capital growth.",
  },
  {
    id: "dc-6",
    type: "swipe-cards",
    xp: 30,
    instruction: "Swipe RIGHT if a first home buyer can access this, LEFT if not",
    rightLabel: "FHB Access",
    leftLabel: "Not FHB",
    cards: [
      { label: "First Home Owner Grant", correct: "right" },
      { label: "Negative gearing tax deductions", correct: "left" },
      { label: "First Home Guarantee (5% deposit)", correct: "right" },
      { label: "Depreciation schedules", correct: "left" },
    ],
    explanation: "FHOG and the Guarantee are FHB-exclusive. Negative gearing and depreciation are available to ALL investors, not just first home buyers.",
  },
  {
    id: "dc-7",
    type: "bucket-sort",
    xp: 30,
    instruction: "Sort these: Fixed Rate advantage or Variable Rate advantage?",
    buckets: ["Fixed Rate", "Variable Rate"],
    items: [
      { label: "Predictable repayments", correctBucket: 0 },
      { label: "Access to offset account", correctBucket: 1 },
      { label: "No break fees for refinancing", correctBucket: 1 },
      { label: "Protection from rate rises", correctBucket: 0 },
    ],
    explanation: "Fixed gives certainty but less flexibility. Variable gives you offset access and freedom to refinance, but your repayments change with the market.",
  },
  {
    id: "dc-8",
    type: "balance-scale",
    xp: 30,
    instruction: "Place each item on the correct side of the scale",
    leftLabel: "Rental Income",
    rightLabel: "Expenses",
    items: [
      { label: "Weekly rent $700", value: 700, side: "left" },
      { label: "Mortgage (P&I)", value: 500, side: "right" },
      { label: "Property management", value: 100, side: "right" },
      { label: "Rates & insurance", value: 80, side: "right" },
    ],
    correctHeavier: "left",
    followUpQuestion: "This property is...",
    followUpOptions: ["Positively geared (+cashflow)", "Negatively geared (-cashflow)", "Break-even / neutral"],
    correctFollowUp: 0,
    explanation: "Rental income of $700/week beats total expenses of $680/week, making this property positively geared. It generates ~$20/week in cashflow — modest, but self-funding.",
  },
  {
    id: "dc-9",
    type: "build-stack",
    xp: 30,
    scenario: "Purchasing a $650,000 property in NSW",
    instruction: "Select all upfront purchase costs — tap to include or exclude",
    availableBlocks: [
      { label: "Stamp Duty (~$25,890)", value: 25890, included: true },
      { label: "Conveyancing / Legal", value: 1500, included: true },
      { label: "Building & Pest Inspection", value: 600, included: true },
      { label: "Loan Application Fee", value: 400, included: true },
      { label: "Council Rates (annual, ongoing)", value: 2000, included: false },
      { label: "Strata Levy (quarterly, ongoing)", value: 3600, included: false },
    ],
    correctTotal: 28390,
    tolerance: 1000,
    unit: "$",
    explanation: "Upfront transaction costs include stamp duty, legal/conveyancing, inspections, and loan fees — roughly $28k on a $650k NSW purchase. Council rates and strata are ongoing costs, not part of the purchase settlement.",
  },
  {
    id: "dc-10",
    type: "decision-tree",
    xp: 30,
    instruction: "Work through the decision — should this buyer fix their interest rate?",
    tree: {
      question: "Are you planning to sell or refinance within 2 years?",
      yes: {
        result: "Variable is better — fixed loans have break costs if you exit early",
        resultIcon: "⚠️",
      },
      no: {
        question: "Are interest rates currently rising?",
        yes: {
          result: "Fixing locks in today's rate — good protection against further rises",
          resultIcon: "🔒",
        },
        no: {
          result: "Variable is often better when rates are stable or falling",
          resultIcon: "📉",
        },
      },
    },
    followUpQuestion: "The main risk of fixing your interest rate is...",
    followUpOptions: [
      "Your repayments can increase at any time",
      "Break costs if you exit the loan early",
      "The bank can demand full repayment",
      "You can't make any extra repayments",
    ],
    correctFollowUp: 1,
    explanation: "Fixed rates provide certainty but come with break costs — fees charged if you pay off, refinance, or sell during the fixed period. Always check the break cost clause before locking in.",
  },
  {
    id: "dc-11",
    type: "tap-map",
    xp: 30,
    instruction: "Tap the state with the highest median dwelling price in Australia",
    stateData: {
      NSW: { label: "#1 highest" },
      VIC: { label: "2nd" },
      QLD: { label: "3rd" },
      WA: { label: "4th" },
      SA: { label: "5th" },
      TAS: { label: "6th" },
      ACT: { label: "High per capita" },
      NT: { label: "Lowest" },
    },
    correctStates: ["NSW"],
    multiSelect: false,
    explanation: "NSW consistently records Australia's highest median dwelling prices, driven by Sydney's premium market. As of 2025, Sydney's median house price exceeds $1.4M — nearly double the national average.",
  },
  {
    id: "dc-12",
    type: "slider-explorer",
    xp: 30,
    scenario: "You're evaluating a $500,000 investment property in Brisbane.",
    sliders: [
      { label: "Weekly Rent", min: 300, max: 700, step: 25, defaultValue: 450, unit: "$", prefix: "$" },
    ],
    outputLabel: "Gross Annual Yield",
    outputUnit: "%",
    formula: "(s0 * 52 / 500000) * 100",
    question: "At $450/week rent on a $500,000 property, the gross yield is approximately...",
    options: ["2.4%", "4.7%", "7.2%", "9.8%"],
    correctOption: 1,
    explanation: "Gross yield = (Annual Rent ÷ Property Value) × 100 = ($23,400 ÷ $500,000) × 100 = 4.68%. Most Australian capital cities have gross yields between 3–6%.",
  },
];

/** Get today's daily challenge based on the date */
export function getDailyChallenge(): Question {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return DAILY_CHALLENGES[dayOfYear % DAILY_CHALLENGES.length];
}
