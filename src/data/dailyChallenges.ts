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
];

/** Get today's daily challenge based on the date */
export function getDailyChallenge(): Question {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return DAILY_CHALLENGES[dayOfYear % DAILY_CHALLENGES.length];
}
