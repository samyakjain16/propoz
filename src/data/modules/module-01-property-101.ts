import { Module } from "@/lib/types";

// ════════════════════════════════════════════════════════════
// MODULE 1 — Property Investment 101
// ════════════════════════════════════════════════════════════
export const module1: Module = {
    id: "module-1",
    number: 1,
    title: "Property Investment 101",
    description: "The fundamentals of Australian property investment",
    icon: "House",
    color: "primary",
    gradient: "linear-gradient(135deg, #0d9488, #0ea5e9)",
    image: "/images/properties/modern-house.jpg",
    free: true,
    lessons: [
      // ── Lesson 1: Growth vs Cashflow ──
      {
        id: "lesson-1",
        title: "Growth vs Cashflow",
        description: "Two strategies — sort, compare, and decide",
        questions: [
          {
            id: "m1-l1-q1",
            type: "bucket-sort",
            xp: 20,
            instruction:
              "Sort these property traits into Growth Strategy or Cashflow Strategy",
            buckets: ["Growth Strategy", "Cashflow Strategy"],
            items: [
              { label: "Inner-city location, high demand", correctBucket: 0 },
              { label: "High rental yield (6%+)", correctBucket: 1 },
              { label: "Low yield but strong price appreciation", correctBucket: 0 },
              { label: "Regional area with low vacancy", correctBucket: 1 },
              { label: "Near new infrastructure (metro, hospital)", correctBucket: 0 },
              { label: "Positive cashflow from day one", correctBucket: 1 },
            ],
            explanation:
              "Growth properties focus on capital appreciation in high-demand areas. Cashflow properties generate immediate rental income, typically in regional or high-yield markets.",
          },
          {
            id: "m1-l1-q2",
            type: "card-picker",
            xp: 25,
            scenario:
              "You're a first-time investor with a stable $95k salary. You can cover a small weekly shortfall. Your goal is long-term wealth building over 15+ years.",
            cards: [
              {
                title: "Sydney Apartment",
                image: "/images/properties/apartment.jpg",
                color: "primary",
                stats: [
                  { label: "Price", value: "$680,000" },
                  { label: "Rental Yield", value: "3.2%" },
                  { label: "10yr Growth", value: "High" },
                  { label: "Weekly Cashflow", value: "-$85/wk" },
                ],
              },
              {
                title: "Regional QLD House",
                image: "/images/properties/house.jpg",
                color: "gold",
                stats: [
                  { label: "Price", value: "$320,000" },
                  { label: "Rental Yield", value: "6.8%" },
                  { label: "10yr Growth", value: "Moderate" },
                  { label: "Weekly Cashflow", value: "+$45/wk" },
                ],
              },
            ],
            correctIndex: 0,
            explanation:
              "For long-term wealth building with a stable income that can cover the shortfall, the higher-growth Sydney apartment compounds over decades. The -$85/wk is manageable on $95k, and the superior capital growth dwarfs the cashflow difference over 15 years.",
          },
          {
            id: "m1-l1-q3",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how rental yield and property price interact. Adjust the sliders to see the annual rental income change.",
            sliders: [
              { label: "Property Price", min: 200000, max: 1000000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
              { label: "Gross Yield", min: 2, max: 8, step: 0.1, defaultValue: 4, unit: "%" },
            ],
            outputLabel: "Annual Rental Income",
            outputUnit: "$",
            formula: "(s0 * s1) / 100",
            question: "At $500,000 with a 5.2% yield, what's the approximate weekly rent?",
            options: [
              "About $350/week",
              "About $500/week",
              "About $650/week",
            ],
            correctOption: 1,
            explanation:
              "$500,000 × 5.2% = $26,000/year ÷ 52 = $500/week. Use the slider to verify — set price to $500k and yield to 5.2%.",
          },
          {
            id: "m1-l1-q4",
            type: "swipe-cards",
            xp: 20,
            instruction: "Swipe RIGHT for Capital Growth, LEFT for Rental Income",
            rightLabel: "Capital Growth",
            leftLabel: "Rental Income",
            cards: [
              { label: "Property value rises from $500k to $600k", correct: "right" },
              { label: "Tenant pays $520/week", correct: "left" },
              { label: "Suburb median price up 8% this year", correct: "right" },
              { label: "Annual rent collected: $27,040", correct: "left" },
              { label: "You sell for $150k more than you paid", correct: "right" },
              { label: "Bond and monthly rent from tenant", correct: "left" },
            ],
            explanation:
              "Capital growth = increase in property value over time. Rental income = cash received from tenants. Most investors want both, but the balance depends on your strategy.",
          },
        ],
      },
      // ── Lesson 2: The Buying Process ──
      {
        id: "lesson-2",
        title: "The Buying Journey",
        description: "Arrange, build, and sort your way through the process",
        questions: [
          {
            id: "m1-l2-q1",
            type: "drag-arrange",
            xp: 20,
            instruction:
              "Arrange the property buying steps in the correct order",
            items: [
              { label: "Get mortgage pre-approval" },
              { label: "Research suburbs & shortlist" },
              { label: "Inspect properties & due diligence" },
              { label: "Make an offer or bid at auction" },
              { label: "Exchange contracts & pay deposit" },
              { label: "Settlement — get the keys" },
            ],
            correctOrder: [0, 1, 2, 3, 4, 5],
            explanation:
              "Always get pre-approval first so you know your budget. Then research, inspect, offer, exchange, and settle. Skipping pre-approval before bidding can be very costly.",
          },
          {
            id: "m1-l2-q2",
            type: "build-stack",
            xp: 25,
            scenario:
              "You're buying a $600,000 investment property in NSW. Build the total upfront costs you'll need cash for (beyond the mortgage).",
            instruction: "Select all the costs that apply to build your upfront cost stack",
            availableBlocks: [
              { label: "Deposit (10%)", value: 60000, included: true },
              { label: "Stamp duty (NSW)", value: 22490, included: true },
              { label: "Conveyancer/solicitor", value: 1500, included: true },
              { label: "Building & pest inspection", value: 600, included: true },
              { label: "Strata report", value: 300, included: true },
              { label: "Real estate agent fee", value: 12000, included: false },
              { label: "Council rates (annual)", value: 1800, included: false },
              { label: "Loan application fee", value: 600, included: true },
            ],
            correctTotal: 85490,
            tolerance: 1000,
            unit: "$",
            explanation:
              "The seller pays the agent, not the buyer. Council rates are ongoing, not upfront. Your real upfront costs: deposit + stamp duty + legal + inspections + loan fee ≈ $85,490. Many first-timers forget stamp duty — it's often the second-biggest cost after the deposit!",
          },
          {
            id: "m1-l2-q3",
            type: "bucket-sort",
            xp: 20,
            instruction:
              "Sort these costs: paid BEFORE settlement vs AT/AFTER settlement",
            buckets: ["Before Settlement", "At/After Settlement"],
            items: [
              { label: "Building & pest inspection", correctBucket: 0 },
              { label: "Stamp duty", correctBucket: 1 },
              { label: "Deposit (5-10%)", correctBucket: 0 },
              { label: "Conveyancer final fees", correctBucket: 1 },
              { label: "Strata report", correctBucket: 0 },
              { label: "Landlord insurance", correctBucket: 1 },
            ],
            explanation:
              "Inspections, reports, and deposit are paid before or at exchange. Stamp duty, final legal fees, and insurance are due at or after settlement.",
          },
          {
            id: "m1-l2-q4",
            type: "match-pairs",
            xp: 20,
            instruction:
              "Match each professional to their role in the buying process",
            leftItems: [
              { id: "broker", label: "Mortgage Broker" },
              { id: "convey", label: "Conveyancer" },
              { id: "inspector", label: "Building Inspector" },
              { id: "valuer", label: "Property Valuer" },
            ],
            rightItems: [
              { id: "r1", label: "Checks structural integrity" },
              { id: "r2", label: "Handles legal transfer of title" },
              { id: "r3", label: "Finds the best loan for you" },
              { id: "r4", label: "Assesses property worth for the bank" },
            ],
            correctPairs: [
              ["broker", "r3"],
              ["convey", "r2"],
              ["inspector", "r1"],
              ["valuer", "r4"],
            ],
            explanation:
              "Each professional plays a crucial role. The broker finds your loan, conveyancer handles legal paperwork, inspector checks the building, and the valuer tells the bank what the property is worth.",
          },
        ],
      },
      // ── Lesson 3: Investment Returns ──
      {
        id: "lesson-3",
        title: "Crunching the Numbers",
        description: "Explore returns with interactive calculators",
        questions: [
          {
            id: "m1-l3-q1",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "You're evaluating properties. Explore how purchase price, weekly rent, and expenses affect your net rental yield.",
            sliders: [
              { label: "Purchase Price", min: 300000, max: 900000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
              { label: "Weekly Rent", min: 200, max: 800, step: 10, defaultValue: 450, unit: "$", prefix: "$" },
              { label: "Annual Expenses", min: 2000, max: 15000, step: 500, defaultValue: 5000, unit: "$", prefix: "$" },
            ],
            outputLabel: "Net Rental Yield",
            outputUnit: "%",
            formula: "Math.round(((s1 * 52 - s2) / s0) * 1000) / 10",
            question:
              "A $500k property renting at $500/wk with $6k expenses — what's the approximate net yield?",
            options: ["About 3.0%", "About 3.8%", "About 4.0%", "About 5.2%"],
            correctOption: 2,
            explanation:
              "($500 × 52 - $6,000) / $500,000 = $20,000 / $500,000 = 4.0% net yield. Gross yield would be 5.2%, but expenses reduce it significantly.",
          },
          {
            id: "m1-l3-q2",
            type: "balance-scale",
            xp: 25,
            instruction:
              "Place all income and expense items on the scale to see if this property is positively or negatively geared",
            leftLabel: "Income",
            rightLabel: "Expenses",
            items: [
              { label: "Rent", value: 2080, side: "left" },
              { label: "Mortgage", value: 2400, side: "right" },
              { label: "Rates & Insurance", value: 280, side: "right" },
              { label: "Management Fee", value: 160, side: "right" },
            ],
            correctHeavier: "right",
            followUpQuestion: "This property is:",
            followUpOptions: [
              "Positively geared — income exceeds expenses",
              "Negatively geared — expenses exceed income",
              "Neutrally geared — they're balanced",
            ],
            correctFollowUp: 1,
            explanation:
              "Income: $2,080/mo. Expenses: $2,840/mo. That's -$760/mo negative gearing. The investor can claim this loss as a tax deduction, but they need to fund the shortfall from their salary.",
          },
          {
            id: "m1-l3-q3",
            type: "card-picker",
            xp: 25,
            scenario:
              "You have $100,000 saved. You're comparing two investment approaches. Which gives you more exposure to property growth?",
            cards: [
              {
                title: "Buy outright: $100k property",
                image: "/images/properties/land.jpg",
                stats: [
                  { label: "Property Value", value: "$100,000" },
                  { label: "Your Cash In", value: "$100,000" },
                  { label: "Leverage", value: "1:1 (none)" },
                  { label: "If 7% growth", value: "+$7,000/yr" },
                ],
              },
              {
                title: "Use leverage: $500k property",
                image: "/images/properties/modern-house.jpg",
                stats: [
                  { label: "Property Value", value: "$500,000" },
                  { label: "Your Cash In", value: "$100,000" },
                  { label: "Leverage", value: "5:1" },
                  { label: "If 7% growth", value: "+$35,000/yr" },
                ],
              },
            ],
            correctIndex: 1,
            explanation:
              "With $100k as a 20% deposit on a $500k property, you get capital growth on the full $500k — that's 5× the growth of buying a $100k property outright. This is the power of leverage. Of course, leverage amplifies losses too.",
          },
          {
            id: "m1-l3-q4",
            type: "swipe-cards",
            xp: 20,
            instruction:
              "Swipe RIGHT if it's a benefit of property investment, LEFT if it's a risk",
            rightLabel: "Benefit",
            leftLabel: "Risk",
            cards: [
              { label: "Leverage amplifies your returns", correct: "right" },
              { label: "Property can be hard to sell quickly", description: "Unlike shares, selling takes weeks/months", correct: "left" },
              { label: "Rental income provides regular cashflow", correct: "right" },
              { label: "Interest rate rises increase repayments", correct: "left" },
              { label: "Tax deductions reduce your taxable income", correct: "right" },
              { label: "Bad tenants can damage property or not pay rent", correct: "left" },
              { label: "Property values historically rise over time", correct: "right" },
              { label: "Unexpected repairs can be expensive", correct: "left" },
            ],
            explanation:
              "Property investment has significant benefits (leverage, income, tax, growth) but also real risks (liquidity, rates, tenants, maintenance). Understanding both sides is essential before investing.",
          },
        ],
      },
      // ── Lesson 4: The Power of Leverage ──
      // (lesson-4 block is below lesson-6)
      // ── Lesson 5: Understanding Property Risk ──
      {
        id: "lesson-5",
        title: "Understanding Property Risk",
        description: "Know the risks before you invest — and how to manage them",
        questions: [
          {
            id: "m1-l5-q1",
            type: "match-pairs",
            xp: 20,
            instruction: "Match each risk type to what it actually means for investors",
            leftItems: [
              { id: "rate", label: "Interest Rate Risk" },
              { id: "vacancy", label: "Vacancy Risk" },
              { id: "liquidity", label: "Liquidity Risk" },
              { id: "market", label: "Market Risk" },
            ],
            rightItems: [
              { id: "r1", label: "Monthly repayments rise when rates go up" },
              { id: "r2", label: "Weeks or months without a tenant paying rent" },
              { id: "r3", label: "Can't sell quickly when you need cash" },
              { id: "r4", label: "Property values fall below what you paid" },
            ],
            correctPairs: [
              ["rate", "r1"],
              ["vacancy", "r2"],
              ["liquidity", "r3"],
              ["market", "r4"],
            ],
            explanation:
              "Property has four key risk types. Interest rate risk is most immediate — a 1% rate rise adds roughly $500/month to a $600k interest-only loan. Vacancy risk hits cashflow — even 2 weeks of vacancy erases a month of profit on a low-yield property. Liquidity risk is unique to property — unlike shares you can't sell half a house overnight. Market risk is real — Sydney fell nearly 15% in 2017-2019. Knowing the risks lets you manage them.",
          },
          {
            id: "m1-l5-q2",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "You have a $600,000 interest-only investment loan. Explore how rising interest rates change your monthly repayment.",
            sliders: [
              {
                label: "Interest Rate",
                min: 4,
                max: 9,
                step: 0.25,
                defaultValue: 5,
                unit: "%",
              },
            ],
            outputLabel: "Monthly Repayment",
            outputUnit: "$",
            formula: "Math.round(600000 * s0 / 1200)",
            question: "Rates rise from 5% to 7%. How much extra do you pay per month?",
            options: [
              "$500 more",
              "$750 more",
              "$1,000 more",
              "$1,500 more",
            ],
            correctOption: 2,
            explanation:
              "At 5%: $600,000 × 5% ÷ 12 = $2,500/month. At 7%: $600,000 × 7% ÷ 12 = $3,500/month. That's $1,000 more per month. Each 1% rate rise adds exactly $500/month to a $600k IO loan. The RBA raised rates 4.25% from 2022-2023 — that would have added $2,125/month for investors at that loan size. Cash buffers of 3-6 months of holding costs are essential protection against rate cycles.",
          },
          {
            id: "m1-l5-q3",
            type: "bucket-sort",
            xp: 20,
            instruction:
              "Your property is vacant for 3 weeks. Sort these cashflow items: Continues vs Pauses",
            buckets: ["Continues During Vacancy", "Pauses During Vacancy"],
            items: [
              { label: "Mortgage repayments", correctBucket: 0 },
              { label: "Rental income ($600/wk)", correctBucket: 1 },
              { label: "Council rates", correctBucket: 0 },
              { label: "Landlord insurance", correctBucket: 0 },
              { label: "Water rates", correctBucket: 0 },
              { label: "Property management fees", correctBucket: 1 },
            ],
            explanation:
              "3 weeks of vacancy on a $600/week rental = $1,800 in lost rent. Meanwhile your mortgage, rates, and insurance still run — roughly $700+/week in costs. That's a $2,100+ hit to your cashflow for one tenant change. Capital city vacancy averages around 1-2%, meaning roughly 1 week of vacancy per year. Regional markets can see 4-8 weeks. Vacancy is inevitable — always price your rent competitively and keep your cash buffer stocked.",
          },
          {
            id: "m1-l5-q4",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these property scenarios: Higher Risk vs Lower Risk",
            buckets: ["Higher Risk", "Lower Risk"],
            items: [
              { label: "Single employer mining town", correctBucket: 0 },
              { label: "Capital city near university", correctBucket: 1 },
              { label: "Off-the-plan apartment, oversupplied market", correctBucket: 0 },
              { label: "Established house, inner-ring suburb", correctBucket: 1 },
              { label: "Interest-only loan at 95% LVR", correctBucket: 0 },
              { label: "P&I loan at 70% LVR", correctBucket: 1 },
              { label: "5 IPs, all in the same suburb", correctBucket: 0 },
              { label: "1 IP with diversified other assets", correctBucket: 1 },
            ],
            explanation:
              "Property risk is multi-dimensional — it's about the asset (location, supply/demand), the financing (LVR, loan type), and the portfolio (concentration). A mining town property with a 95% LVR interest-only loan is triple-stacked risk. An inner-ring capital city house with a conservative P&I loan is much more defensible. Risk-aware investors assess all three layers before buying.",
          },
          {
            id: "m1-l5-q5",
            type: "decision-tree",
            xp: 25,
            instruction:
              "Navigate this decision tree to find the right cash buffer size for your situation",
            tree: {
              question: "Is your property in a high-vacancy market (e.g. regional area)?",
              yes: {
                question: "Is your employment income stable (PAYG salaried)?",
                yes: {
                  result: "Keep 4 months of holding costs as your buffer",
                  resultIcon: "🛡️",
                },
                no: {
                  result: "Keep 6 months — irregular income + high vacancy = compounding risk",
                  resultIcon: "⚠️",
                },
              },
              no: {
                question: "Is your loan on a variable interest rate?",
                yes: {
                  result: "Keep 4 months — repayments can rise unexpectedly mid-year",
                  resultIcon: "🛡️",
                },
                no: {
                  result: "Fixed rate + low-vacancy market: 3 months is a solid minimum",
                  resultIcon: "✅",
                },
              },
            },
            followUpQuestion:
              "Why do variable-rate investors need a bigger buffer than fixed-rate investors?",
            followUpOptions: [
              "They pay higher total interest over the loan life",
              "Their monthly repayments can rise unexpectedly when rates change",
              "Banks require larger buffers for variable loans",
            ],
            correctFollowUp: 1,
            explanation:
              "A cash buffer is your insurance policy against vacancy, rate rises, and unexpected repairs. The minimum rule: 3-6 months of total holding costs (mortgage + rates + insurance + management fees). On a $600k property costing $700/week to hold, that's $9k–$18k. Variable rate investors face the extra risk that their repayments can jump $500+/month overnight when the RBA moves — your buffer needs to cover that uncertainty.",
          },
        ],
      },
      // ── Lesson 6: Choosing Your Property Type ──
      {
        id: "lesson-6",
        title: "Choosing Your Property Type",
        description: "Houses, units, townhouses — understand what each offers before you buy",
        questions: [
          {
            id: "m1-l6-q1",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these into: Appreciates Over Time vs Depreciates Over Time",
            buckets: ["Appreciates Over Time", "Depreciates Over Time"],
            items: [
              { label: "Land (the block itself)", correctBucket: 0 },
              { label: "Building structure (bricks, roof)", correctBucket: 1 },
              { label: "Kitchen fixtures & appliances", correctBucket: 1 },
              { label: "Location in a growing suburb", correctBucket: 0 },
              { label: "Carpets and floor coverings", correctBucket: 1 },
              { label: "Water views or park frontage", correctBucket: 0 },
              { label: "Air conditioning unit", correctBucket: 1 },
              { label: "New train line opening nearby", correctBucket: 0 },
            ],
            explanation:
              "\"Land appreciates, buildings depreciate\" is one of the most important principles in property investing. The land becomes more valuable as population grows and supply tightens. The building — bricks, roof, carpets, fixtures — wears out and needs replacing. This is why houses (more land) typically outgrow units (less land, more building) over the long run. It's also why depreciation deductions are so valuable for investors: you can claim the building's decline as a tax deduction.",
          },
          {
            id: "m1-l6-q2",
            type: "card-picker",
            xp: 25,
            scenario:
              "An investor's primary goal is maximum long-run capital growth over 15+ years. They have an $800k budget. Which property type should they prioritise?",
            cards: [
              {
                title: "House",
                color: "primary",
                stats: [
                  { label: "Land content", value: "High" },
                  { label: "Capital growth", value: "Typically higher" },
                  { label: "Gross yield (city)", value: "3–4%" },
                  { label: "Strata fees", value: "None" },
                  { label: "Entry price", value: "Higher" },
                ],
              },
              {
                title: "Unit / Apartment",
                color: "gold",
                stats: [
                  { label: "Land content", value: "Low" },
                  { label: "Capital growth", value: "Typically lower" },
                  { label: "Gross yield (city)", value: "4–6%" },
                  { label: "Strata fees", value: "$1k–$6k+/qtr" },
                  { label: "Entry price", value: "Lower" },
                ],
              },
              {
                title: "Townhouse",
                color: "primary",
                stats: [
                  { label: "Land content", value: "Medium" },
                  { label: "Capital growth", value: "Moderate" },
                  { label: "Gross yield (city)", value: "3.5–5%" },
                  { label: "Strata fees", value: "Low or none" },
                  { label: "Entry price", value: "Mid-range" },
                ],
              },
            ],
            correctIndex: 0,
            explanation:
              "For long-run capital growth, houses win — because land is scarce and appreciates as population grows. Units have lower land content, are more exposed to oversupply risk, and historically underperform houses in capital growth over long timeframes. Townhouses are a middle ground. For an investor focused purely on growth with an $800k budget, an established house in a capital city or inner-ring suburb is the strongest choice. Units shine for cashflow investors and first-time investors with smaller budgets.",
          },
          {
            id: "m1-l6-q3",
            type: "bucket-sort",
            xp: 20,
            instruction:
              "Buying a unit vs a house — sort who pays each cost: House Owner or Owners Corporation (Strata)",
            buckets: ["House Owner Pays", "Owners Corporation (Strata)"],
            items: [
              { label: "Building insurance (exterior)", correctBucket: 1 },
              { label: "Lobby and lift maintenance", correctBucket: 1 },
              { label: "Roof repairs (full building)", correctBucket: 1 },
              { label: "Internal pest treatment", correctBucket: 0 },
              { label: "Garden maintenance (common area)", correctBucket: 1 },
              { label: "Special levy for new cladding", correctBucket: 1 },
              { label: "Hot water system (inside unit)", correctBucket: 0 },
            ],
            explanation:
              "Owning a unit means joining an Owners Corporation (body corporate in QLD). You pay quarterly levies covering building insurance, exterior maintenance, and a sinking fund. These fees ($1,000–$6,000+ per quarter) directly reduce your rental cashflow. The hidden danger is special levies — if the whole building needs new cladding or lifts, each owner can face a sudden bill of $10,000–$50,000. Always check the strata report before buying a unit.",
          },
          {
            id: "m1-l6-q4",
            type: "decision-tree",
            xp: 25,
            instruction:
              "Navigate this decision tree to match your strategy to the right property type",
            tree: {
              question: "Is your primary goal capital growth (long-run wealth)?",
              yes: {
                question: "Is your budget over $600,000?",
                yes: {
                  result: "House in an established suburb — maximise land content for long-run growth",
                  resultIcon: "🏡",
                },
                no: {
                  result: "Townhouse or inner-ring unit — moderate land content within a tighter budget",
                  resultIcon: "🏘️",
                },
              },
              no: {
                question: "Are you buying in a capital city?",
                yes: {
                  result: "Unit or apartment — higher yield and more tenants per $ invested",
                  resultIcon: "🏢",
                },
                no: {
                  result: "House in a regional area — high yield with moderate growth potential",
                  resultIcon: "🏠",
                },
              },
            },
            followUpQuestion:
              "Why do experienced investors often prefer houses over units for long-run wealth building?",
            followUpOptions: [
              "Houses are cheaper to maintain",
              "Houses have more land content, driving stronger capital growth over time",
              "Houses deliver higher rental yields than units",
            ],
            correctFollowUp: 1,
            explanation:
              "There's no universally 'best' property type — it depends on your strategy, budget, and market. Growth investors favour houses for land content and lower strata complexity. Cashflow investors in expensive cities often accept units for higher yields. Many experienced investors start with houses for growth, then add higher-yield units later to balance portfolio income. Match property type to strategy — not to what looks nice or what an agent recommends.",
          },
        ],
      },
      // ── Lesson 4: The Power of Leverage ──
      {
        id: "lesson-4",
        title: "The Power of Leverage",
        description: "How borrowing multiplies returns — and risks",
        questions: [
          {
            id: "m1-l4-q1",
            type: "leverage-compare",
            xp: 25,
            scenario: "You have $100,000 to invest. Compare what happens with and without leverage.",
            unleveraged: {
              label: "No Leverage",
              cashInvested: 100000,
              propertyValue: 100000,
            },
            leveraged: {
              label: "With Leverage",
              cashInvested: 100000,
              propertyValue: 500000,
              leverageRatio: 5,
            },
            slider: {
              label: "Annual Growth Rate",
              min: 3,
              max: 12,
              step: 0.5,
              defaultValue: 7,
              unit: "%",
            },
            question: "Markets turn. The property DROPS 8% in the next 12 months. What percentage of your $100,000 deposit is now gone?",
            options: ["8% — same as the property drop", "16% — leverage doubles the pain", "40% — leverage amplifies the loss", "80% — almost everything wiped"],
            correctOption: 2,
            explanation:
              "8% drop on a $500k property = $40,000 loss. Your deposit was $100k — so 40% is gone. The slider only shows growth, but leverage cuts both ways. At 5× leverage, every 1% price move = 5% swing on your deposit. A modest correction can wipe nearly half your equity before you've even made a repayment.",
          },
          {
            id: "m1-l4-q2",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "The Rule of 72: divide 72 by the annual growth rate to estimate how long until your property doubles in value.",
            sliders: [
              {
                label: "Annual Growth Rate",
                min: 3,
                max: 12,
                step: 0.5,
                defaultValue: 7,
                unit: "%",
              },
            ],
            outputLabel: "Years to Double",
            outputUnit: "yrs",
            formula: "Math.round(72 / s0 * 10) / 10",
            question:
              "Inflation is running at 3% p.a. If your property grows at 7% nominally, how long before your real (inflation-adjusted) wealth from this property actually doubles?",
            options: [
              "About 10 years (Rule of 72 at 7%)",
              "About 14 years (Rule of 72 at the real rate)",
              "About 18 years (Rule of 72 at the real rate)",
              "About 24 years — inflation nearly cancels growth",
            ],
            correctOption: 2,
            explanation:
              "The Rule of 72 works on real returns, not nominal. Real return = 7% − 3% inflation = 4%. 72 ÷ 4 = 18 years to double real wealth. Many investors make the mistake of using the nominal 7% and think they'll double in 10 years — but inflation silently erodes those gains. Use the slider to explore: set it to 4% and you'll see ~18 years to double in nominal terms, which is what your real wealth does at 7% nominal.",
          },
          {
            id: "m1-l4-q3",
            type: "equity-squeeze",
            xp: 25,
            scenario:
              "You bought a Sydney property at the peak for $1,000,000 with a 20% deposit ($200,000). The bank lent you $800,000.",
            propertyValue: 1000000,
            depositPercent: 20,
            crashRange: { min: 0, max: 25 },
            keyEvent: { dropPercent: 14.9, label: "Sydney 2017–2019 crash" },
            question:
              "After the Sydney crash, your bank triggers a margin call if LVR exceeds 90%. Drag to 14.9% — then calculate: is your loan in breach, and by how much?",
            options: [
              "No breach — LVR is ~80%, within limits",
              "Borderline — LVR is ~88%, just under the threshold",
              "In breach — LVR is ~94%, bank can demand funds or force sale",
              "Deep breach — LVR over 100%, you owe more than the property is worth",
            ],
            correctOption: 2,
            explanation:
              "After a 14.9% drop: property = $851,000. Your loan is still $800,000 (fixed). LVR = $800k ÷ $851k = 94% — well above the 90% trigger. The bank can demand you top up equity or sell. This is why lenders stress-test your ability to hold. At 25% drop: property = $750k, LVR = 107% — you'd owe more than it's worth (negative equity). Sydney did recover by 2021, but forced sellers in 2019 locked in permanent losses.",
          },
          {
            id: "m1-l4-q4",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these into: Makes Leverage More Dangerous vs Makes Leverage Safer",
            buckets: ["More Dangerous", "Safer"],
            items: [
              { label: "Cross-collateralising 3 properties as security for each other's loans", correctBucket: 0 },
              { label: "Offset account with 6 months of repayments", correctBucket: 1 },
              { label: "Fixing your rate just before the RBA cuts", correctBucket: 0 },
              { label: "P&I loan instead of interest-only", correctBucket: 1 },
              { label: "Buying in a single suburb with one employer driving demand", correctBucket: 0 },
              { label: "LMI-covered 5% deposit loan to 'get in the market'", correctBucket: 0 },
              { label: "Holding 2+ years before selling (CGT discount eligibility)", correctBucket: 1 },
              { label: "Serviceability buffer stress-tested at 3% above current rate", correctBucket: 1 },
            ],
            explanation:
              "Cross-collateralisation lets the bank use all properties as security — one default can trigger action across your entire portfolio. Fixing rates before cuts locks you into above-market costs. LMI enables low-deposit entry but starts you with almost no equity buffer. Concentrated geographic/economic risk amplifies any local downturn. Conversely: offset accounts reduce interest daily, P&I builds equity, the CGT discount rewards patience, and a 3% serviceability buffer means you can absorb rate rises without panic-selling.",
          },
          {
            id: "m1-l4-q5",
            type: "card-picker",
            xp: 25,
            scenario:
              "Two investors each start with $100,000. Alex buys $100k in shares outright (no leverage). Sam uses it as a 20% deposit on a $500k property. After 10 years of 7% annual growth with 3% inflation, which investor has better real (inflation-adjusted) returns — and why?",
            cards: [
              {
                title: "Alex (No Leverage)",
                icon: "📊",
                color: "gold",
                stats: [
                  { label: "Asset", value: "$100k → $197k" },
                  { label: "Nominal gain", value: "+$97k (97%)" },
                  { label: "Real gain (3% inflation)", value: "~+$49k (49%)" },
                  { label: "Leverage amplifier", value: "1× (none)" },
                ],
              },
              {
                title: "Sam (5× Leverage)",
                icon: "🏠",
                color: "primary",
                stats: [
                  { label: "Asset", value: "$500k → $984k" },
                  { label: "Nominal equity gain", value: "+$484k (484%)" },
                  { label: "Real equity gain (infl.)", value: "~+$360k (360%)" },
                  { label: "Leverage amplifier", value: "5× on real gains" },
                ],
              },
            ],
            correctIndex: 1,
            explanation:
              "Sam's 5× leverage applies to REAL returns too — not just nominal. The $500k property grows to ~$984k nominally; in real (inflation-adjusted) terms it's worth ~$732k. Sam's equity: $732k − $800k loan... wait, the loan hasn't grown with inflation. In real terms the $800k loan is worth less (~$595k in today's dollars after 10 years of 3% inflation). Real equity ≈ $732k − $595k = $137k net — still roughly 3× Alex's real gain. Leverage amplifies real returns because the debt erodes in real terms while the asset holds its real value.",
          },
        ],
      },
    ],
  };
