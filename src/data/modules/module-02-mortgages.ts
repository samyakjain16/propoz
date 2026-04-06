import { Module } from "@/lib/types";

// ════════════════════════════════════════════════════════════
// MODULE 2 — Understanding Mortgages
// ════════════════════════════════════════════════════════════
export const module2: Module = {
    id: "module-2",
    number: 2,
    title: "Understanding Mortgages",
    description: "Master the loan that powers property investment",
    icon: "Bank",
    color: "levelup",
    gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    image: "/images/finance/bank.jpg",
    free: true,
    lessons: [
      // ── Lesson 1: LVR & LMI ──
      {
        id: "lesson-1",
        title: "LVR & LMI",
        description: "Explore how deposits and insurance work",
        questions: [
          {
            id: "m2-l1-q1",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how your deposit size affects your Loan to Value Ratio (LVR) and whether you'll need Lenders Mortgage Insurance (LMI).",
            sliders: [
              { label: "Property Price", min: 300000, max: 1000000, step: 25000, defaultValue: 500000, unit: "$", prefix: "$" },
              { label: "Your Deposit", min: 15000, max: 250000, step: 5000, defaultValue: 50000, unit: "$", prefix: "$" },
            ],
            outputLabel: "LVR (Loan to Value Ratio)",
            outputUnit: "%",
            formula: "Math.round(((s0 - s1) / s0) * 1000) / 10",
            question: "To avoid LMI on a $600,000 property, what minimum deposit do you need?",
            options: ["$60,000 (10%)", "$90,000 (15%)", "$120,000 (20%)"],
            correctOption: 2,
            explanation:
              "LMI is required when LVR exceeds 80%. For a $600k property: 80% LVR = $480k loan, meaning you need $120k deposit (20%). Use the sliders to see — at $600k price, slide deposit to $120k and LVR hits exactly 80%.",
            profileCapture: { field: "estimatedDeposit", sliderIndex: 1 },
          },
          {
            id: "m2-l1-q2",
            type: "build-stack",
            xp: 25,
            scenario:
              "You're buying a $500,000 property with a 10% deposit ($50,000). Your LVR is 90%, so LMI applies. Build the total amount you'll owe the bank.",
            instruction: "Select the components that make up your total loan",
            availableBlocks: [
              { label: "Property price minus deposit", value: 450000, included: true },
              { label: "LMI premium", value: 8750, included: true },
              { label: "Stamp duty", value: 17990, included: false },
              { label: "Your deposit", value: 50000, included: false },
              { label: "Legal fees", value: 1500, included: false },
            ],
            correctTotal: 458750,
            tolerance: 500,
            unit: "$",
            explanation:
              "Your loan = $450,000 (purchase - deposit) + $8,750 (LMI, which gets added to the loan). Stamp duty, deposit, and legal fees are YOUR costs, not part of the loan. Many buyers don't realise LMI gets capitalised onto the loan — you pay interest on it for the life of the mortgage!",
          },
          {
            id: "m2-l1-q3",
            type: "match-pairs",
            xp: 20,
            instruction: "Match each deposit percentage to its LVR and LMI status",
            leftItems: [
              { id: "d5", label: "5% deposit" },
              { id: "d10", label: "10% deposit" },
              { id: "d15", label: "15% deposit" },
              { id: "d20", label: "20% deposit" },
            ],
            rightItems: [
              { id: "r1", label: "95% LVR — High LMI" },
              { id: "r2", label: "90% LVR — Medium LMI" },
              { id: "r3", label: "85% LVR — Low LMI" },
              { id: "r4", label: "80% LVR — No LMI" },
            ],
            correctPairs: [
              ["d5", "r1"],
              ["d10", "r2"],
              ["d15", "r3"],
              ["d20", "r4"],
            ],
            explanation:
              "LVR = 100% minus your deposit percentage. LMI kicks in above 80% LVR and gets more expensive the higher the LVR. The First Home Guarantee lets eligible FHBs avoid LMI with just 5% deposit.",
          },
          {
            id: "m2-l1-q4",
            type: "swipe-cards",
            xp: 20,
            instruction:
              "Swipe RIGHT if this helps you avoid LMI, LEFT if it doesn't",
            rightLabel: "Avoids LMI",
            leftLabel: "Doesn't Help",
            cards: [
              { label: "Save a 20% deposit", correct: "right" },
              { label: "Use the First Home Guarantee (5% deposit, gov backs the rest)", correct: "right" },
              { label: "Ask the seller to lower the price", description: "You still need 20% of the agreed price", correct: "left" },
              { label: "Get a family guarantee (parents' property as security)", correct: "right" },
              { label: "Choose interest-only repayments", description: "This affects repayment type, not LVR", correct: "left" },
              { label: "Buy a cheaper property you can afford 20% deposit on", correct: "right" },
            ],
            explanation:
              "LMI avoidance is about getting LVR to 80% or below: save more, use guarantor/government schemes, or buy cheaper. Repayment type and price negotiation don't directly help with LMI.",
          },
        ],
      },
      // ── Lesson 2: Fixed vs Variable ──
      {
        id: "lesson-2",
        title: "Fixed vs Variable",
        description: "Sort, explore, and choose your rate strategy",
        questions: [
          {
            id: "m2-l2-q1",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these features: Fixed Rate vs Variable Rate",
            buckets: ["Fixed Rate", "Variable Rate"],
            items: [
              { label: "Rate stays the same for a set period", correctBucket: 0 },
              { label: "Rate changes when the RBA moves", correctBucket: 1 },
              { label: "Predictable repayments", correctBucket: 0 },
              { label: "Unlimited extra repayments", correctBucket: 1 },
              { label: "Break fees if you refinance early", correctBucket: 0 },
              { label: "Can use an offset account", correctBucket: 1 },
            ],
            explanation:
              "Fixed = certainty but less flexibility. Variable = moves with the market but allows offset accounts and extra repayments without penalties.",
          },
          {
            id: "m2-l2-q2",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how interest rates and offset account balance affect your monthly repayments on a $500,000 loan (30-year, P&I).",
            sliders: [
              { label: "Interest Rate", min: 3, max: 9, step: 0.1, defaultValue: 6, unit: "%" },
              { label: "Offset Balance", min: 0, max: 200000, step: 5000, defaultValue: 0, unit: "$", prefix: "$" },
            ],
            outputLabel: "Monthly Repayment",
            outputUnit: "$",
            formula:
              "(() => { const P = 500000 - s1; const r = s0/100/12; const n = 360; return Math.round(P * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1)); })()",
            question:
              "With $50,000 in offset at 6%, roughly how much do you save per month vs no offset?",
            options: [
              "About $50/month",
              "About $150/month",
              "About $250/month",
              "About $500/month",
            ],
            correctOption: 2,
            explanation:
              "At 6%, $500k loan = ~$3,000/mo. With $50k offset, effective loan is $450k = ~$2,697/mo. That's ~$300/mo saved. Over 30 years, that $50k offset saves you over $100,000 in interest!",
          },
          {
            id: "m2-l2-q3",
            type: "card-picker",
            xp: 25,
            scenario:
              "Rates have been rising for 18 months. The RBA rate is 4.35%. Economists are split — some predict one more rise, others say cuts are coming within 6 months. You're taking out a $500,000 loan.",
            cards: [
              {
                title: "100% Fixed (3 years)",
                stats: [
                  { label: "Rate", value: "6.5% fixed" },
                  { label: "Certainty", value: "High" },
                  { label: "Flexibility", value: "Low" },
                  { label: "If rates drop", value: "Stuck paying more" },
                ],
              },
              {
                title: "50/50 Split",
                stats: [
                  { label: "Rate", value: "6.5% / 6.2%" },
                  { label: "Certainty", value: "Medium" },
                  { label: "Flexibility", value: "Medium" },
                  { label: "If rates drop", value: "Half benefits" },
                ],
              },
              {
                title: "100% Variable",
                stats: [
                  { label: "Rate", value: "6.2% variable" },
                  { label: "Certainty", value: "Low" },
                  { label: "Flexibility", value: "High" },
                  { label: "If rates drop", value: "Full benefit" },
                ],
              },
            ],
            correctIndex: 1,
            explanation:
              "In uncertain rate environments, splitting the loan is smart. You get some protection against rises (fixed half) while benefiting if rates drop (variable half), plus you keep offset account access on the variable portion.",
          },
          {
            id: "m2-l2-q4",
            type: "match-pairs",
            xp: 20,
            instruction: "Match each loan feature to its best description",
            leftItems: [
              { id: "offset", label: "Offset Account" },
              { id: "redraw", label: "Redraw Facility" },
              { id: "io", label: "Interest-Only" },
              { id: "pi", label: "Principal & Interest" },
            ],
            rightItems: [
              { id: "r1", label: "Your savings reduce the balance interest is calculated on" },
              { id: "r2", label: "Access extra repayments you've already made" },
              { id: "r3", label: "Lower repayments, but you don't build equity" },
              { id: "r4", label: "Higher repayments, but you pay off the loan over time" },
            ],
            correctPairs: [
              ["offset", "r1"],
              ["redraw", "r2"],
              ["io", "r3"],
              ["pi", "r4"],
            ],
            explanation:
              "Offset accounts and redraw both save interest but work differently. Interest-only keeps repayments low (good for cashflow/investors) while P&I builds equity (required by most lenders after 5 years).",
          },
        ],
      },
      // ── Lesson 3: Borrowing Power ──
      {
        id: "lesson-3",
        title: "Borrowing Power",
        description: "Build, explore, and understand your capacity",
        questions: [
          {
            id: "m2-l3-q1",
            type: "slider-explorer",
            xp: 25,
            scenario:
              "Explore how income, existing debts, and the APRA buffer affect your approximate borrowing power. (Simplified model — real assessments are more complex.)",
            sliders: [
              { label: "Annual Income", min: 50000, max: 200000, step: 5000, defaultValue: 85000, unit: "$", prefix: "$" },
              { label: "Monthly Debt Repayments", min: 0, max: 3000, step: 100, defaultValue: 500, unit: "$", prefix: "$" },
              { label: "Credit Card Limit", min: 0, max: 30000, step: 1000, defaultValue: 5000, unit: "$", prefix: "$" },
            ],
            outputLabel: "Approx. Borrowing Power",
            outputUnit: "$",
            formula:
              "Math.round(Math.max(0, (s0 * 0.35 / 12 - s1 - s2 * 0.038) / (0.092 / 12)) / 1000) * 1000",
            question:
              "If you close a $10,000 credit card you never use, your borrowing power increases by roughly:",
            options: ["$5,000", "$15,000-25,000", "$50,000+", "No change"],
            correctOption: 1,
            explanation:
              "Banks count your credit card LIMIT as a potential liability — roughly 3.8% of the limit per month. A $10k limit reduces borrowing power by ~$15-25k even if you never carry a balance. Closing unused cards before applying is one of the easiest borrowing power wins.",
            profileCapture: { field: "estimatedIncome", sliderIndex: 0 },
          },
          {
            id: "m2-l3-q2",
            type: "drag-arrange",
            xp: 20,
            instruction:
              "Rank these actions from MOST to LEAST impact on boosting borrowing power",
            items: [
              { label: "Increase your income (promotion, second job)" },
              { label: "Pay off existing debts (car loan, personal loan)" },
              { label: "Reduce credit card limits or close unused cards" },
              { label: "Reduce living expenses shown on bank statements" },
              { label: "Save a larger deposit" },
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation:
              "Income has the biggest impact (it determines your ceiling). Then reducing debts/credit limits (direct liabilities). Living expenses matter but are harder to prove. Larger deposit helps LVR but doesn't directly increase how much the bank will lend.",
          },
          {
            id: "m2-l3-q3",
            type: "balance-scale",
            xp: 25,
            instruction:
              "The bank weighs your income against your commitments. Place all items to see if this borrower is likely to be approved for a $500,000 loan.",
            leftLabel: "Income",
            rightLabel: "Commitments",
            items: [
              { label: "Salary", value: 7000, side: "left" },
              { label: "Rental income (80%)", value: 1600, side: "left" },
              { label: "Mortgage repayment (at 9.2%)", value: 4100, side: "right" },
              { label: "Car loan", value: 600, side: "right" },
              { label: "Living expenses", value: 2500, side: "right" },
              { label: "Credit card (3.8% of limit)", value: 380, side: "right" },
            ],
            correctHeavier: "left",
            followUpQuestion: "Based on the numbers, this borrower:",
            followUpOptions: [
              "Has a comfortable buffer — likely approved",
              "Is tight but might scrape through",
              "Will be declined — commitments exceed income",
            ],
            correctFollowUp: 1,
            explanation:
              "Income: $8,600/mo. Commitments: $7,580/mo. The surplus is only $1,020/mo — very tight. The bank uses the 9.2% assessment rate (6.2% + 3% APRA buffer), which is why many borrowers are surprised by how little they can borrow in a high-rate environment.",
          },
          {
            id: "m2-l3-q4",
            type: "swipe-cards",
            xp: 20,
            instruction:
              "Swipe RIGHT if this INCREASES borrowing power, LEFT if it DECREASES it",
            rightLabel: "Increases",
            leftLabel: "Decreases",
            cards: [
              { label: "Getting a pay rise", correct: "right" },
              { label: "Taking out a car loan", correct: "left" },
              { label: "Closing unused credit cards", correct: "right" },
              { label: "Having a HECS/HELP debt", description: "Reduces net income in bank's assessment", correct: "left" },
              { label: "Adding a partner's income to the application", correct: "right" },
              { label: "Buying on a buy-now-pay-later plan", description: "Shows up as a liability", correct: "left" },
              { label: "Paying off a personal loan", correct: "right" },
            ],
            explanation:
              "Anything that increases income or reduces liabilities boosts borrowing power. HECS, BNPL, car loans, and credit card limits all count against you — even if the balances are low.",
          },
        ],
      },
      {
        id: "lesson-4",
        title: "NSW Stamp Duty & Buying Costs",
        description: "Reveal the hidden costs that change what you actually pay",
        questions: [
          {
            id: "m2-l4-q1",
            type: "cost-xray",
            xp: 30,
            scenario:
              "You're a first home buyer in NSW with a $120k deposit. You've shortlisted three properties. The listing prices look close — but the TRUE cost of buying each is very different thanks to NSW stamp duty thresholds.",
            instruction: "Tap each property to X-ray its hidden costs, then pick the best value",
            properties: [
              {
                title: "Bankstown 2BR Unit",
                icon: "🏢",
                listingPrice: 780000,
                costLayers: [
                  { label: "Stamp Duty", amount: 0, color: "emerald", highlight: true, note: "FHB Exempt! Under $800k" },
                  { label: "Legal & Conveyancing", amount: 2500, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 783900,
              },
              {
                title: "Dulwich Hill 2BR Unit",
                icon: "🏠",
                listingPrice: 850000,
                costLayers: [
                  { label: "Stamp Duty", amount: 14663, color: "rose", highlight: true, note: "Partial concession ($800k–$1M)" },
                  { label: "Legal & Conveyancing", amount: 2500, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 868563,
              },
              {
                title: "Newtown 3BR Terrace",
                icon: "🏡",
                listingPrice: 1050000,
                costLayers: [
                  { label: "Stamp Duty", amount: 43340, color: "rose", highlight: true, note: "Full duty — over $1M" },
                  { label: "Legal & Conveyancing", amount: 3000, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 1097740,
              },
            ],
            correctIndex: 0,
            followUpQuestion: "How much extra does the Dulwich Hill unit REALLY cost vs Bankstown, including stamp duty?",
            followUpOptions: [
              "About $70,000 (just the listing gap)",
              "About $85,000 (listing gap + $14,663 stamp duty)",
              "About $50,000 (stamp duty makes them closer)",
            ],
            correctFollowUp: 1,
            explanation:
              "The listing gap is $70k but Dulwich Hill also has $14,663 in stamp duty while Bankstown has $0 (FHB exempt under $800k). True gap: $84,663. The NSW FHBAS saves ~$31,335 on homes under $800,000. Between $800k–$1M you get a sliding concession. Above $1M — full stamp duty.",
          },
          {
            id: "m2-l4-q2",
            type: "cost-xray",
            xp: 30,
            scenario:
              "Your colleague (NOT a first home buyer — they already own an investment property) is looking at the same three properties. How do the costs change without the FHB exemption?",
            instruction: "X-ray each property again — notice what changes for a non-FHB buyer",
            properties: [
              {
                title: "Bankstown 2BR Unit",
                icon: "🏢",
                listingPrice: 780000,
                costLayers: [
                  { label: "Stamp Duty", amount: 30294, color: "rose", highlight: true, note: "No FHB exemption — full duty" },
                  { label: "Legal & Conveyancing", amount: 2500, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 814194,
              },
              {
                title: "Dulwich Hill 2BR Unit",
                icon: "🏠",
                listingPrice: 850000,
                costLayers: [
                  { label: "Stamp Duty", amount: 33711, color: "rose", highlight: true, note: "No FHB concession available" },
                  { label: "Legal & Conveyancing", amount: 2500, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 887611,
              },
              {
                title: "Newtown 3BR Terrace",
                icon: "🏡",
                listingPrice: 1050000,
                costLayers: [
                  { label: "Stamp Duty", amount: 43340, color: "rose", highlight: true, note: "Full stamp duty" },
                  { label: "Legal & Conveyancing", amount: 3000, color: "slate" },
                  { label: "Building & Pest", amount: 800, color: "amber" },
                  { label: "Loan Application", amount: 600, color: "sky" },
                ],
                trueCost: 1097740,
              },
            ],
            correctIndex: 0,
            followUpQuestion: "How much MORE does the Bankstown unit cost a non-FHB buyer compared to a first home buyer?",
            followUpOptions: [
              "About $10,000 more",
              "About $30,000 more",
              "No difference — stamp duty is the same",
            ],
            correctFollowUp: 1,
            explanation:
              "Without FHB exemption, the Bankstown unit attracts ~$30,294 in stamp duty that a first home buyer would pay $0 on. That's $30,294 extra — real money that could have gone into your deposit or offset account. This is why the NSW FHB Assistance Scheme is such a powerful benefit for homes under $800,000.",
          },
          {
            id: "m2-l4-q3",
            type: "bucket-sort",
            xp: 20,
            instruction: "Sort these into the correct stamp duty category for a first home buyer in NSW",
            buckets: ["Full Exemption ($0)", "Partial Concession", "Full Stamp Duty"],
            items: [
              { label: "$650,000 apartment", correctBucket: 0 },
              { label: "$800,000 house", correctBucket: 0 },
              { label: "$920,000 townhouse", correctBucket: 1 },
              { label: "$1,100,000 house", correctBucket: 2 },
              { label: "$750,000 unit", correctBucket: 0 },
              { label: "$850,000 duplex", correctBucket: 1 },
            ],
            explanation:
              "Under the NSW FHBAS: properties up to $800,000 get full stamp duty exemption, $800,001–$1,000,000 get a sliding concession (you pay some duty but less than full), and over $1,000,000 you pay the full amount with no assistance.",
          },
          {
            id: "m2-l4-q4",
            type: "drag-arrange",
            xp: 20,
            instruction: "Rank these properties from LOWEST to HIGHEST true acquisition cost for a NSW first home buyer",
            items: [
              { label: "$790,000 unit (FHB exempt)", icon: "🏢" },
              { label: "$810,000 house (partial concession)", icon: "🏠" },
              { label: "$799,000 apartment (FHB exempt)", icon: "🏢" },
              { label: "$950,000 terrace (partial concession)", icon: "🏡" },
            ],
            correctOrder: [0, 2, 1, 3],
            explanation:
              "The $790k unit costs ~$793,900 total ($0 duty). The $799k apartment costs ~$802,900 ($0 duty — just under threshold!). The $810k house costs ~$815,600 ($2,400 duty from concession). The $950k terrace costs ~$976,500 (~$23,000 duty). Notice how staying under $800k saves you thousands in stamp duty.",
          },
        ],
      },
    ],
  };
