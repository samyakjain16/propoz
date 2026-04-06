import { Module } from "@/lib/types";

// ════════════════════════════════════════════════════════════
// MODULE 4 — Rental Yield Basics
// ════════════════════════════════════════════════════════════
export const module4: Module = {
    id: "module-4",
    number: 4,
    title: "Rental Yield Mastery",
    description: "Calculate, compare, and optimise your rental returns",
    icon: "ChartLineUp",
    color: "gold",
    gradient: "linear-gradient(135deg, #8b5cf6, #d946ef)",
    image: "/images/finance/calculator.jpg",
    free: true,
    lessons: [
      {
        id: "lesson-1",
        title: "Gross vs Net Yield",
        description: "The number every investor must know — and the one they often get wrong",
        questions: [
          {
            id: "m4-l1-q1",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore the difference between gross and net rental yield. Gross ignores expenses. Net is what you actually keep.",
            sliders: [
              { label: "Property Price", min: 300000, max: 900000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
              { label: "Weekly Rent", min: 250, max: 800, step: 10, defaultValue: 450, unit: "$", prefix: "$" },
              { label: "Annual Expenses", min: 3000, max: 18000, step: 500, defaultValue: 8000, unit: "$", prefix: "$" },
            ],
            outputLabel: "Net Yield (after expenses)",
            outputUnit: "%",
            formula: "Math.round(((s1 * 52 - s2) / s0) * 1000) / 10",
            question: "A property advertised at '5.2% yield' — is that usually gross or net?",
            options: [
              "Gross (before expenses — net will be lower)",
              "Net (after all expenses deducted)",
              "It includes capital growth too",
            ],
            correctOption: 0,
            explanation:
              "Advertised yields are almost always GROSS. A 5.2% gross yield becomes roughly 3.0-3.5% net after expenses (rates, insurance, management, maintenance, vacancies). Always calculate net yield before comparing properties.",
          },
          {
            id: "m4-l1-q2",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these: expenses that REDUCE net yield vs items that DON'T affect yield calculation",
            buckets: ["Reduces Net Yield", "Not a Yield Expense"],
            items: [
              { label: "Property management fees (7-10%)", correctBucket: 0 },
              { label: "Council rates", correctBucket: 0 },
              { label: "Mortgage repayments", correctBucket: 1 },
              { label: "Landlord insurance", correctBucket: 0 },
              { label: "Stamp duty (purchase cost)", correctBucket: 1 },
              { label: "Maintenance & repairs", correctBucket: 0 },
              { label: "Vacancy periods", correctBucket: 0 },
              { label: "Capital growth", correctBucket: 1 },
            ],
            explanation:
              "Net yield = (Annual Rent - Operating Expenses) / Purchase Price. Operating expenses include management, rates, insurance, maintenance, and vacancy. Mortgage repayments are a FINANCING cost (not operating). Stamp duty is a purchase cost. Capital growth is a separate return metric.",
          },
          {
            id: "m4-l1-q3",
            type: "card-picker",
            xp: 25,
            scenario: "You're comparing two properties. Both cost $500,000. Which has the better NET yield?",
            cards: [
              {
                title: "Property A — House",
                image: "/images/properties/house.jpg",
                stats: [
                  { label: "Weekly Rent", value: "$480" },
                  { label: "Gross Yield", value: "5.0%" },
                  { label: "Annual Expenses", value: "$10,500" },
                  { label: "Net Yield", value: "2.9%" },
                ],
              },
              {
                title: "Property B — Unit",
                image: "/images/properties/apartment.jpg",
                stats: [
                  { label: "Weekly Rent", value: "$420" },
                  { label: "Gross Yield", value: "4.4%" },
                  { label: "Annual Expenses", value: "$5,800" },
                  { label: "Net Yield", value: "3.2%" },
                ],
              },
            ],
            correctIndex: 1,
            explanation:
              "Property B has a lower gross yield (4.4% vs 5.0%) but HIGHER net yield (3.2% vs 2.9%) because its expenses are much lower. Houses often have higher maintenance, gardens, and no strata but more repairs. Always compare NET yield, not gross.",
          },
          {
            id: "m4-l1-q4",
            type: "match-pairs",
            xp: 20,
            instruction: "Match each yield range to its typical market type",
            leftItems: [
              { id: "low", label: "2-3% yield" },
              { id: "mid", label: "4-5% yield" },
              { id: "high", label: "6-8% yield" },
              { id: "vhigh", label: "8%+ yield" },
            ],
            rightItems: [
              { id: "r1", label: "Premium suburbs (Sydney, Melbourne inner)" },
              { id: "r2", label: "Middle-ring suburbs, balanced markets" },
              { id: "r3", label: "Regional towns, mining areas" },
              { id: "r4", label: "High-risk areas — investigate vacancy rates!" },
            ],
            correctPairs: [
              ["low", "r1"],
              ["mid", "r2"],
              ["high", "r3"],
              ["vhigh", "r4"],
            ],
            explanation:
              "Low yields in premium areas are offset by high capital growth. High yields often signal higher risk — regional dependency on one employer, mining towns that can bust, or high vacancy. The 'sweet spot' for most investors is 4-5% gross yield with moderate growth potential.",
          },
        ],
      },
      {
        id: "lesson-2",
        title: "Vacancy & Cashflow",
        description: "The weeks without rent that kill your returns",
        questions: [
          {
            id: "m4-l2-q1",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how vacancy (weeks without a tenant) destroys your cashflow. Even 2-3 weeks per year has a big impact.",
            sliders: [
              { label: "Weekly Rent", min: 300, max: 700, step: 10, defaultValue: 500, unit: "$", prefix: "$" },
              { label: "Vacancy Weeks Per Year", min: 0, max: 8, step: 1, defaultValue: 2, unit: "weeks" },
              { label: "Annual Expenses", min: 5000, max: 15000, step: 500, defaultValue: 8000, unit: "$", prefix: "$" },
            ],
            outputLabel: "Annual Net Income (after vacancy & expenses)",
            outputUnit: "$",
            formula: "Math.round(s0 * (52 - s1) - s2)",
            question: "At $500/week rent, how much does 4 weeks vacancy cost you per year?",
            options: [
              "$500",
              "$1,000",
              "$2,000",
            ],
            correctOption: 2,
            explanation:
              "$500/week × 4 weeks = $2,000 in lost rent. That's equivalent to about 0.4% off your yield. National average vacancy is 2-3%, but some areas have 5%+ vacancy — always check vacancy rates on SQM Research before buying.",
          },
          {
            id: "m4-l2-q2",
            type: "swipe-cards",
            xp: 20,
            instruction: "Swipe RIGHT if this REDUCES vacancy risk, LEFT if it INCREASES vacancy risk",
            rightLabel: "Reduces Risk",
            leftLabel: "Increases Risk",
            cards: [
              { label: "Property near public transport and shops", correct: "right" },
              { label: "Small mining town with one employer", description: "If the mine closes, tenants leave", correct: "left" },
              { label: "Pricing rent slightly below market rate", description: "Attracts tenants faster, reduces gaps", correct: "right" },
              { label: "Allowing pets", description: "Only ~10% of rentals allow pets, huge demand", correct: "right" },
              { label: "Property in poor condition with deferred maintenance", correct: "left" },
              { label: "Near a university or hospital", description: "Consistent tenant demand year-round", correct: "right" },
              { label: "Overpriced rent above market rate", correct: "left" },
            ],
            explanation:
              "Low vacancy comes from desirable locations, reasonable pricing, good condition, and tenant-friendly policies. Pet-friendly properties are one of the easiest vacancy reducers — massive demand, tiny supply.",
          },
          {
            id: "m4-l2-q3",
            type: "balance-scale",
            xp: 25,
            instruction: "Place all income and cost items to see the monthly cashflow of this property with realistic assumptions including vacancy",
            leftLabel: "Monthly Income",
            rightLabel: "Monthly Costs",
            items: [
              { label: "Rent (incl. 3% vacancy)", value: 2080, side: "left" as const },
              { label: "Mortgage (IO at 6.2%)", value: 2325, side: "right" as const },
              { label: "Rates + water", value: 200, side: "right" as const },
              { label: "Insurance", value: 100, side: "right" as const },
              { label: "Management (8%)", value: 166, side: "right" as const },
              { label: "Maintenance provision", value: 120, side: "right" as const },
            ],
            correctHeavier: "right",
            followUpQuestion: "The monthly cashflow shortfall is about $830. Over a year, how much do you need from your salary to hold this property?",
            followUpOptions: [
              "About $5,000/year",
              "About $10,000/year",
              "About $15,000/year",
            ],
            correctFollowUp: 1,
            explanation:
              "$830/mo × 12 = $9,960/year. However, with negative gearing tax deductions (at 32.5% marginal rate), the real cost is closer to $6,700/year or $129/week. This is the true 'cost of holding' that investors must budget for.",
          },
          {
            id: "m4-l2-q4",
            type: "drag-arrange",
            xp: 20,
            instruction: "Rank these property types from LOWEST to HIGHEST typical vacancy rate in Australia",
            items: [
              { label: "3-bedroom house near good schools (1-2%)" },
              { label: "2-bedroom unit near CBD (2-3%)" },
              { label: "Student accommodation near university (3-5%)" },
              { label: "Holiday rental / Airbnb (varies 10-30%)" },
              { label: "Remote mining town house (5-15%)" },
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation:
              "Family homes near schools have the lowest vacancy — families stay for years. CBD units have steady demand. Student housing has seasonal gaps. Holiday rentals and mining towns have the highest and most volatile vacancy rates.",
          },
        ],
      },
      {
        id: "lesson-3",
        title: "Maximising Your Returns",
        description: "Practical strategies to boost yield without buying a new property",
        questions: [
          {
            id: "m4-l3-q1",
            type: "drag-arrange",
            xp: 25,
            instruction: "Rank these strategies from MOST to LEAST impact on boosting rental yield",
            items: [
              { label: "Add a granny flat / secondary dwelling" },
              { label: "Cosmetic renovation (paint, flooring, kitchen)" },
              { label: "Allow pets (increases tenant pool)" },
              { label: "Switch to a better property manager" },
              { label: "Increase rent by $10/week" },
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation:
              "A granny flat can add $250-400/week in rent for $100-150k build cost — the single biggest yield booster. Cosmetic renovations can add $30-80/week. Pet-friendly policies reduce vacancy. A good property manager finds better tenants and higher rents. $10/week adds $520/year — meaningful but smallest impact.",
          },
          {
            id: "m4-l3-q2",
            type: "build-stack",
            xp: 25,
            scenario:
              "You've done a $25,000 cosmetic renovation on your investment property. Build the items that will increase the weekly rent.",
            instruction: "Select the improvements that justify a rent increase",
            availableBlocks: [
              { label: "New kitchen (modern appliances)", value: 35, included: true },
              { label: "Fresh paint throughout", value: 15, included: true },
              { label: "New carpet/flooring", value: 15, included: true },
              { label: "Updated bathroom fixtures", value: 20, included: true },
              { label: "New fence (not visible to tenant)", value: 0, included: false },
              { label: "Structural repairs to roof", value: 0, included: false },
            ],
            correctTotal: 85,
            tolerance: 10,
            unit: "$",
            explanation:
              "Cosmetic improvements that tenants SEE and USE justify rent increases: kitchen (+$35/wk), paint (+$15/wk), floors (+$15/wk), bathroom (+$20/wk) = $85/week total increase. That's $4,420/year extra rent on a $25k spend — 17.7% return on the renovation investment! Structural repairs are essential but don't increase rent.",
          },
          {
            id: "m4-l3-q3",
            type: "swipe-cards",
            xp: 20,
            instruction: "Swipe RIGHT if this is a TAX DEDUCTIBLE expense for investors, LEFT if it's NOT deductible",
            rightLabel: "Deductible",
            leftLabel: "Not Deductible",
            cards: [
              { label: "Mortgage interest payments", correct: "right" },
              { label: "Property management fees", correct: "right" },
              { label: "Mortgage principal repayments", description: "Repaying the loan itself isn't an expense", correct: "left" },
              { label: "Landlord insurance premiums", correct: "right" },
              { label: "Travel to inspect your property", description: "Since 2017, travel costs are not deductible for residential investors", correct: "left" },
              { label: "Depreciation on fixtures & fittings", correct: "right" },
              { label: "Council rates", correct: "right" },
              { label: "Purchase price of the property", description: "This is a capital cost, not an expense", correct: "left" },
            ],
            explanation:
              "Interest, management fees, insurance, rates, and depreciation are all tax deductible for investment properties. Principal repayments, travel (since 2017), and the purchase price itself are NOT deductible. Understanding what you can claim is crucial for maximising after-tax returns.",
          },
          {
            id: "m4-l3-q4",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore the impact of a granny flat on your total rental yield. A granny flat typically costs $120-180k to build and adds $250-400/week in rent.",
            sliders: [
              { label: "Main house value", min: 400000, max: 800000, step: 25000, defaultValue: 600000, unit: "$", prefix: "$" },
              { label: "Main house weekly rent", min: 350, max: 700, step: 10, defaultValue: 500, unit: "$", prefix: "$" },
              { label: "Granny flat build cost", min: 100000, max: 200000, step: 10000, defaultValue: 150000, unit: "$", prefix: "$" },
              { label: "Granny flat weekly rent", min: 200, max: 450, step: 10, defaultValue: 300, unit: "$", prefix: "$" },
            ],
            outputLabel: "Combined Gross Yield",
            outputUnit: "%",
            formula: "Math.round(((s1 + s3) * 52 / (s0 + s2)) * 1000) / 10",
            question: "Adding a $150k granny flat renting at $300/wk to a $600k property — the yield jumps from 4.3% to roughly:",
            options: [
              "5.0%",
              "5.5%",
              "6.0%",
            ],
            correctOption: 1,
            explanation:
              "($500 + $300) × 52 / ($600,000 + $150,000) = $41,600 / $750,000 = 5.5%. The granny flat boosted yield from 4.3% to 5.5% — a 28% improvement. Granny flats are one of the highest-ROI strategies in Australian property investment.",
          },
        ],
      },
    ],
  };
