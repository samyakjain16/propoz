import { Module } from "@/lib/types";

// ════════════════════════════════════════════════════════════
// MODULE 3 — Your State, Your Rules
// ════════════════════════════════════════════════════════════
export const module3: Module = {
    id: "module-3",
    number: 3,
    title: "Your State, Your Rules",
    description: "Stamp duty, grants & schemes — personalised to your state",
    icon: "MapPin",
    color: "streak",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    image: "/images/suburbs/sydney.jpg",
    free: true,
    lessons: [
      {
        id: "lesson-1",
        title: "Stamp Duty Decoded",
        description: "Understand the biggest hidden cost in property buying",
        questions: [
          {
            id: "m3-l1-q1",
            type: "build-stack",
            xp: 25,
            scenario:
              "You're buying a $700,000 property in NSW as an investor (not first home buyer). Build the stamp duty and government charges you'll pay.",
            instruction: "Select all charges that apply to build your total government costs",
            availableBlocks: [
              { label: "Transfer duty (stamp duty)", value: 26990, included: true },
              { label: "Mortgage registration fee", value: 154, included: true },
              { label: "Transfer registration fee", value: 154, included: true },
              { label: "Real estate agent commission", value: 14000, included: false },
              { label: "Council rates (first year)", value: 2200, included: false },
              { label: "Foreign buyer surcharge (8%)", value: 56000, included: false },
            ],
            correctTotal: 27298,
            tolerance: 500,
            unit: "$",
            explanation:
              "As a domestic investor in NSW, you pay transfer duty (~$27k on $700k), plus small registration fees. The agent commission is paid by the seller. Council rates are ongoing, not a purchase cost. The foreign buyer surcharge only applies to non-residents.",
          },
          {
            id: "m3-l1-q2",
            type: "drag-arrange",
            xp: 20,
            instruction: "Rank these states from HIGHEST to LOWEST stamp duty on a $600,000 investment property",
            items: [
              { label: "VIC — ~$31,000 (+ COVID debt levy)" },
              { label: "NSW — ~$22,500" },
              { label: "QLD — ~$17,350" },
              { label: "SA — ~$21,330" },
              { label: "WA — ~$17,765" },
            ],
            correctOrder: [0, 1, 3, 4, 2],
            explanation:
              "Victoria has the highest stamp duty in Australia, especially with the COVID debt levy on investment properties. NSW is second. SA, WA, and QLD are more affordable. Stamp duty is a major factor in investment returns.",
          },
          {
            id: "m3-l1-q3",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how property price affects stamp duty in NSW. The rate is tiered — it jumps at certain thresholds.",
            sliders: [
              { label: "Property Price", min: 200000, max: 1200000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
            ],
            outputLabel: "NSW Stamp Duty (approx.)",
            outputUnit: "$",
            formula: "Math.round(s0 <= 300000 ? s0 * 0.0125 * 8.99 : s0 <= 1000000 ? 8990 + (s0 - 300000) * 0.045 : 8990 + 700000 * 0.045 + (s0 - 1000000) * 0.055)",
            question: "At what price point does NSW stamp duty become a MAJOR cost (over $20,000)?",
            options: [
              "Around $400,000",
              "Around $550,000",
              "Around $700,000",
            ],
            correctOption: 1,
            explanation:
              "NSW stamp duty crosses $20,000 at around $550,000. At $700,000 it's roughly $27,000. This is why stamp duty is often called the 'silent killer' of property returns — it can represent 3-5% of the purchase price.",
          },
          {
            id: "m3-l1-q4",
            type: "swipe-cards",
            xp: 20,
            instruction: "Swipe RIGHT if this reduces stamp duty, LEFT if it doesn't",
            rightLabel: "Reduces Duty",
            leftLabel: "No Effect",
            cards: [
              { label: "Being a first home buyer", description: "Most states offer FHB stamp duty concessions", correct: "right" },
              { label: "Buying a new build vs existing", description: "Some states offer concessions on new properties", correct: "right" },
              { label: "Having a bigger deposit", description: "Stamp duty is based on purchase price, not deposit", correct: "left" },
              { label: "Buying in ACT (which is phasing out stamp duty)", correct: "right" },
              { label: "Negotiating a lower purchase price", description: "Lower price = lower stamp duty", correct: "right" },
              { label: "Using a mortgage broker", description: "Brokers help with loans, not stamp duty", correct: "left" },
            ],
            explanation:
              "Stamp duty is based on the property price and your buyer status. FHB concessions, new builds, and ACT's transition to land tax all reduce it. Deposit size and brokers have no effect on stamp duty.",
          },
        ],
      },
      {
        id: "lesson-2",
        title: "First Home Buyer Schemes",
        description: "Grants, guarantees & schemes that save you thousands",
        questions: [
          {
            id: "m3-l2-q1",
            type: "match-pairs",
            xp: 25,
            instruction: "Match each state to its current First Home Owner Grant (new homes)",
            leftItems: [
              { id: "nsw", label: "NSW" },
              { id: "qld", label: "QLD" },
              { id: "sa", label: "SA" },
              { id: "act", label: "ACT" },
            ],
            rightItems: [
              { id: "r1", label: "$10,000" },
              { id: "r2", label: "$30,000" },
              { id: "r3", label: "$15,000" },
              { id: "r4", label: "$0 (abolished — uses duty concessions)" },
            ],
            correctPairs: [
              ["nsw", "r1"],
              ["qld", "r2"],
              ["sa", "r3"],
              ["act", "r4"],
            ],
            explanation:
              "QLD has the most generous FHOG at $30,000 for new builds. NSW offers $10,000, SA $15,000. ACT abolished the grant entirely and replaced it with stamp duty concessions. These amounts can change — always verify before purchasing.",
          },
          {
            id: "m3-l2-q2",
            type: "card-picker",
            xp: 25,
            scenario:
              "You're a first home buyer in NSW with $40,000 saved. You earn $85,000/year. Compare these two approaches.",
            cards: [
              {
                title: "Buy with 5% deposit + First Home Guarantee",
                image: "/images/properties/apartment.jpg",
                stats: [
                  { label: "Deposit needed", value: "$30,000 (5%)" },
                  { label: "LMI", value: "$0 (gov guarantee)" },
                  { label: "Stamp duty", value: "$0 (FHB exempt)" },
                  { label: "Cash remaining", value: "$10,000 buffer" },
                ],
              },
              {
                title: "Save for 20% deposit (no schemes)",
                image: "/images/finance/money.jpg",
                stats: [
                  { label: "Deposit needed", value: "$120,000 (20%)" },
                  { label: "LMI", value: "$0 (20% deposit)" },
                  { label: "Stamp duty", value: "~$8,000 (FHB concession)" },
                  { label: "Time to save", value: "~4 more years" },
                ],
              },
            ],
            correctIndex: 0,
            explanation:
              "With the First Home Guarantee, you avoid LMI with just 5% deposit ($30k on a $600k property). Combined with the FHB stamp duty exemption in NSW (up to $800k), you could buy NOW with $40k saved. Waiting 4 years to save $120k means missing out on potential capital growth and paying more as prices rise.",
          },
          {
            id: "m3-l2-q3",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these: available to FIRST HOME BUYERS ONLY vs available to ALL BUYERS",
            buckets: ["FHB Only", "All Buyers"],
            items: [
              { label: "First Home Owner Grant ($10-30k)", correctBucket: 0 },
              { label: "First Home Guarantee (5% deposit, no LMI)", correctBucket: 0 },
              { label: "Stamp duty concessions for FHBs", correctBucket: 0 },
              { label: "Mortgage offset accounts", correctBucket: 1 },
              { label: "Depreciation tax deductions", correctBucket: 1 },
              { label: "First Home Super Saver Scheme", correctBucket: 0 },
            ],
            explanation:
              "FHOG, the guarantee scheme, FHB stamp duty concessions, and the FHSSS are exclusively for first home buyers. Offset accounts and depreciation are available to everyone. FHBs have significant advantages — use them before you lose eligibility!",
          },
          {
            id: "m3-l2-q4",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "The First Home Super Saver Scheme (FHSSS) lets you salary sacrifice into super at 15% tax instead of your marginal rate, then withdraw for a home deposit. Explore the tax savings.",
            sliders: [
              { label: "Annual Salary", min: 50000, max: 150000, step: 5000, defaultValue: 85000, unit: "$", prefix: "$" },
              { label: "Amount to Salary Sacrifice (per year)", min: 5000, max: 15000, step: 1000, defaultValue: 10000, unit: "$", prefix: "$" },
              { label: "Years of Saving", min: 1, max: 4, step: 1, defaultValue: 2, unit: "years" },
            ],
            outputLabel: "Tax Saved via FHSSS",
            outputUnit: "$",
            formula: "Math.round(s1 * s2 * (s0 > 120000 ? 0.32 : s0 > 90000 ? 0.255 : s0 > 45000 ? 0.175 : 0.04))",
            question: "On an $85k salary, saving $10k/year for 2 years via FHSSS, roughly how much tax do you save?",
            options: [
              "About $1,500",
              "About $3,500",
              "About $6,000",
            ],
            correctOption: 1,
            explanation:
              "At $85k, your marginal rate is 32.5% but you pay only 15% on super contributions — saving 17.5% per dollar. $10,000 × 2 years × 17.5% = $3,500 in tax savings. That's $3,500 extra toward your deposit just from the tax benefit!",
          },
        ],
      },
      {
        id: "lesson-3",
        title: "State-by-State Traps",
        description: "Hidden costs and gotchas specific to each state",
        questions: [
          {
            id: "m3-l3-q1",
            type: "match-pairs",
            xp: 25,
            instruction: "Match each state to its unique property cost 'trap'",
            leftItems: [
              { id: "vic", label: "Victoria" },
              { id: "qld", label: "Queensland" },
              { id: "nsw", label: "NSW" },
              { id: "wa", label: "WA" },
            ],
            rightItems: [
              { id: "r1", label: "Highest stamp duty + COVID debt levy on investors" },
              { id: "r2", label: "Aggregates interstate land for land tax calculations" },
              { id: "r3", label: "Land tax opt-in scheme for FHBs may have sunset" },
              { id: "r4", label: "Lowest stamp duty thresholds for FHB exemptions" },
            ],
            correctPairs: [
              ["vic", "r1"],
              ["qld", "r2"],
              ["nsw", "r3"],
              ["wa", "r4"],
            ],
            explanation:
              "VIC hits investors hardest with stamp duty + COVID levy. QLD uniquely aggregates land holdings across ALL states for land tax (so owning in NSW + QLD means higher QLD land tax). NSW's FHB opt-in land tax scheme may expire. WA has the lowest FHB exemption thresholds.",
          },
          {
            id: "m3-l3-q2",
            type: "swipe-cards",
            xp: 20,
            instruction: "Swipe RIGHT if this is a RECURRING annual cost, LEFT if it's a ONE-OFF purchase cost",
            rightLabel: "Recurring",
            leftLabel: "One-off",
            cards: [
              { label: "Stamp duty / transfer duty", correct: "left" },
              { label: "Land tax", description: "Assessed annually by state revenue office", correct: "right" },
              { label: "Council rates", description: "Paid quarterly to local council", correct: "right" },
              { label: "Conveyancer fees", correct: "left" },
              { label: "Landlord insurance", description: "Renewed annually", correct: "right" },
              { label: "Building & pest inspection", correct: "left" },
              { label: "Strata levies", description: "Quarterly if apartment/townhouse", correct: "right" },
              { label: "Loan application fee", correct: "left" },
            ],
            explanation:
              "One-off costs (stamp duty, legal, inspections) are paid at purchase. Recurring costs (land tax, rates, insurance, strata) eat into your annual returns. Smart investors factor both into their cashflow calculations before buying.",
          },
          {
            id: "m3-l3-q3",
            type: "build-stack",
            xp: 25,
            scenario:
              "You own a $600,000 investment property in VIC. Build the total annual holding costs you need to budget for.",
            instruction: "Select all ANNUAL costs that apply to an investment property owner",
            availableBlocks: [
              { label: "Land tax (VIC, incl COVID levy)", value: 2475, included: true },
              { label: "Council rates", value: 1800, included: true },
              { label: "Water rates", value: 900, included: true },
              { label: "Landlord insurance", value: 1200, included: true },
              { label: "Property management (7% of rent)", value: 2184, included: true },
              { label: "Stamp duty", value: 31000, included: false },
              { label: "Depreciation schedule", value: 700, included: false },
              { label: "Maintenance allowance", value: 2000, included: true },
            ],
            correctTotal: 10559,
            tolerance: 500,
            unit: "$",
            explanation:
              "Annual holding costs: land tax + rates + water + insurance + management + maintenance ≈ $10,559/year or $203/week. Stamp duty is a one-off (not annual). A depreciation schedule is a one-off cost that SAVES you tax. These costs mean your gross rental yield of 5.2% becomes a net yield closer to 3.4%.",
          },
          {
            id: "m3-l3-q4",
            type: "balance-scale",
            xp: 25,
            instruction: "Place all income and expense items to see if this VIC investment property is cashflow positive or negative after ALL costs",
            leftLabel: "Income",
            rightLabel: "All Costs",
            items: [
              { label: "Monthly rent", value: 2600, side: "left" as const },
              { label: "Mortgage (P&I)", value: 2800, side: "right" as const },
              { label: "Rates + water", value: 225, side: "right" as const },
              { label: "Insurance", value: 100, side: "right" as const },
              { label: "Management", value: 182, side: "right" as const },
              { label: "Land tax", value: 206, side: "right" as const },
            ],
            correctHeavier: "right",
            followUpQuestion: "This property has a monthly cashflow shortfall of roughly:",
            followUpOptions: [
              "-$400/month (investor needs to top up from salary)",
              "-$900/month (heavy negative gearing)",
              "Break-even (roughly covers all costs)",
            ],
            correctFollowUp: 1,
            explanation:
              "Income: $2,600/mo. Costs: $3,513/mo. That's -$913/mo shortfall. In VIC, the high land tax + rates make negative gearing more pronounced. However, the investor can claim this loss as a tax deduction, reducing the real out-of-pocket cost to roughly -$550/mo after tax benefits (at 32.5% marginal rate).",
          },
        ],
      },
    ],
  };
