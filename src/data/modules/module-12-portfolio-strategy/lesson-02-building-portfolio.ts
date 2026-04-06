import { Lesson } from "@/lib/types";

export const lesson02BuildingPortfolio: Lesson = {
  id: "lesson-2",
  title: "Building Your Portfolio",
  description: "Diversification, growth vs cashflow balance, and the property clock",
  questions: [
    {
      id: "m12-l2-q1",
      type: "bucket-sort",
      xp: 20,
      instruction: "Sort these properties: Growth Focus vs Cashflow Focus",
      buckets: ["Growth Focus", "Cashflow Focus"],
      items: [
        { label: "Inner Sydney apartment, 3% yield, strong demand", correctBucket: 0 },
        { label: "Regional QLD house, 7% yield, stable tenant", correctBucket: 1 },
        { label: "Melbourne townhouse near new train line, 3.5% yield", correctBucket: 0 },
        { label: "Mining town house, 9% yield, single employer", correctBucket: 1 },
        { label: "Brisbane house, gentrifying suburb, 4% yield", correctBucket: 0 },
        { label: "Adelaide unit near university, 6.5% yield", correctBucket: 1 },
      ],
      explanation: "Growth properties are in high-demand, land-scarce areas with strong fundamentals. Cashflow properties generate immediate income but often in areas with less capital appreciation. A balanced portfolio needs both — growth builds wealth, cashflow funds holding costs.",
    },
    {
      id: "m12-l2-q2",
      type: "card-picker",
      xp: 25,
      scenario: "You own 2 properties in Sydney (total value $1.4M, combined yield 3.2%). You have $120k equity. Where should property #3 be?",
      cards: [
        {
          title: "Another Sydney Property",
          stats: [
            { label: "Price", value: "$650k" },
            { label: "Yield", value: "3.3%" },
            { label: "Diversification", value: "None (3× Sydney)" },
            { label: "Land Tax Impact", value: "High (aggregate)" },
          ],
        },
        {
          title: "Brisbane House",
          stats: [
            { label: "Price", value: "$550k" },
            { label: "Yield", value: "5.1%" },
            { label: "Diversification", value: "New state & city" },
            { label: "Land Tax Impact", value: "Separate threshold" },
          ],
        },
      ],
      correctIndex: 1,
      explanation: "Brisbane adds diversification across state (separate land tax threshold), city (different economic drivers), and improves portfolio cashflow. Concentrating in one city exposes you to local downturns and land tax aggregation.",
    },
    {
      id: "m12-l2-q3",
      type: "match-pairs",
      xp: 20,
      instruction: "Match each property clock phase to the best investor strategy",
      leftItems: [
        { id: "early", label: "Early growth (prices rising)" },
        { id: "peak", label: "Peak (all-time highs)" },
        { id: "correction", label: "Correction (prices falling)" },
        { id: "bottom", label: "Bottom (stabilised, low activity)" },
      ],
      rightItems: [
        { id: "r1", label: "Buy — best entry point, least competition" },
        { id: "r2", label: "Hold existing, avoid overpaying" },
        { id: "r3", label: "Hold tight, focus on debt reduction" },
        { id: "r4", label: "Buy with caution — growth may slow" },
      ],
      correctPairs: [
        ["early", "r4"],
        ["peak", "r2"],
        ["correction", "r3"],
        ["bottom", "r1"],
      ],
      explanation: "Buy at the bottom or early recovery (least competition, best value). Avoid buying at the peak when FOMO is highest. Different cities are at different stages simultaneously — Sydney might be peaking while Brisbane is recovering. Time IN the market beats timing the market, but entry point still matters.",
    },
    {
      id: "m12-l2-q4",
      type: "slider-explorer",
      xp: 25,
      scenario: "Explore how portfolio composition (growth vs cashflow mix) affects your annual wealth increase.",
      sliders: [
        { label: "Total Portfolio Value", min: 500000, max: 3000000, step: 100000, defaultValue: 1500000, unit: "$", prefix: "$" },
        { label: "Growth Properties (%)", min: 0, max: 100, step: 10, defaultValue: 60, unit: "%" },
        { label: "Average Growth Rate", min: 3, max: 8, step: 0.5, defaultValue: 6, unit: "%" },
      ],
      outputLabel: "Annual Wealth Increase (growth + net cashflow)",
      outputUnit: "$",
      formula: "Math.round(s0 * s2 / 100 - s0 * (s1 / 100) * 0.02 + s0 * ((100 - s1) / 100) * 0.01)",
      question: "$1.5M portfolio, 60% growth / 40% cashflow, 6% growth — approximate annual wealth increase?",
      options: ["About $72,000", "About $90,000", "About $108,000"],
      correctOption: 0,
      explanation: "Growth: $1.5M × 6% = $90,000. Growth property cashflow drag: $900k × -2% = -$18,000. Cashflow surplus: $600k × 1% = $6,000. Net: ~$78,000. The cashflow properties subsidise the growth properties' holding costs. This 60/40 split is a common balanced approach.",
    },
  ],
};
