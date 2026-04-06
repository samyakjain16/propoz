import { Lesson } from "@/lib/types";

export const lesson05SmsfJourney: Lesson = {
  id: "lesson-5",
  title: "The SMSF Setup Journey",
  description: "A complete walkthrough — from rolling over your industry super to buying property, managing debt, and cashing out",
  questions: [
    // Q1 — Story Map: end-to-end SMSF property lifecycle
    {
      id: "m11-l5-q1",
      type: "story-map" as const,
      xp: 22,
      title: "Super to Property: Start to Exit",
      nodes: [
        {
          id: "n1",
          label: "Roll Over Super",
          sublabel: "$250K into SMSF",
          icon: "Bank",
          variant: "normal" as const,
          position: { x: 50, y: 10 },
          number: 1,
        },
        {
          id: "n2",
          label: "Bare Trust",
          sublabel: "Title & protection",
          icon: "FileText",
          variant: "normal" as const,
          position: { x: 50, y: 30 },
          number: 2,
        },
        {
          id: "n3",
          label: "Buy Property",
          sublabel: "$800K, $640K LRBA",
          icon: "House",
          variant: "normal" as const,
          position: { x: 50, y: 50 },
          number: 3,
        },
        {
          id: "n4",
          label: "Pay Down Debt",
          sublabel: "Contributions + rent",
          icon: "Buildings",
          variant: "normal" as const,
          position: { x: 50, y: 70 },
          number: 4,
        },
        {
          id: "n5",
          label: "Sell & Reinvest",
          sublabel: "10% CGT → 2 assets",
          icon: "CheckCircle",
          variant: "hidden" as const,
          position: { x: 50, y: 87 },
          number: 5,
        },
      ],
      connections: [
        { from: "n1", to: "n2", style: "normal" as const },
        { from: "n2", to: "n3", style: "normal" as const },
        { from: "n3", to: "n4", style: "normal" as const },
        { from: "n4", to: "n5", style: "hidden" as const },
      ],
      stepNarratives: [
        "You roll $250K from an industry fund into your new SMSF — this becomes your starting investment capital.",
        "Before buying, a bare trust is set up. It holds legal title during the loan, limiting any default to that property alone.",
        "You buy an $800K property: $160K deposit + $40K costs from the SMSF, $640K LRBA. $50K cash stays in reserve.",
        "Year after year: $30K in super contributions plus rental income flows in, steadily eroding the loan.",
        "Once equity grows substantially, sell at just 10% CGT — then reinvest the proceeds into two new assets.",
      ],
      conceptSummary:
        "The SMSF property journey has five phases: rollover, legal structure (bare trust), acquisition, debt reduction, and exit. The bare trust and LRBA work together — the SMSF gets the upside, but the lender's recourse is capped to that one property. The critical constraint: equity is locked inside the trust, so every new purchase needs fresh SMSF cash, not an equity draw. Always seek independent financial and legal advice before establishing an SMSF.",
    },

    // Q2 — Balance Scale: SMSF cash committed vs LRBA leverage
    {
      id: "m11-l5-q2",
      type: "balance-scale" as const,
      xp: 22,
      instruction: "Place each item on the correct side — what comes from SMSF cash vs what the lender provides",
      leftLabel: "SMSF Cash",
      rightLabel: "LRBA Loan",
      items: [
        { label: "20% deposit on $800K property", value: 160000, side: "left" as const },
        { label: "Stamp duty and settlement costs", value: 40000, side: "left" as const },
        { label: "LRBA from the lender at 7%", value: 640000, side: "right" as const },
      ],
      correctHeavier: "right" as const,
      followUpQuestion: "After settlement, how much cash remains in the SMSF?",
      followUpOptions: [
        "$0 — the SMSF is fully committed",
        "$50,000",
        "$90,000",
      ],
      correctFollowUp: 1,
      explanation: "The SMSF commits $200K ($160K deposit + $40K costs), leaving $50K in reserve — a thin buffer. The lender provides $640K, which is 3.2× more than the SMSF's own cash. This leverage is what makes SMSF property viable, but the limited recourse structure means if the loan defaults, the lender can only claim the bare trust property — not the rest of your super.",
    },

    // Q3 — Swipe Cards: SMSF management truths
    {
      id: "m11-l5-q3",
      type: "swipe-cards" as const,
      xp: 20,
      instruction: "Swipe RIGHT if true about running property inside an SMSF, LEFT if false.",
      rightLabel: "True",
      leftLabel: "False",
      cards: [
        {
          label: "Rental income flows into the SMSF — not to you personally",
          correct: "right" as const,
        },
        {
          label: "You can draw on SMSF property equity to fund a second purchase",
          description: "LRBA rules lock equity in — each new SMSF property needs fresh cash deposits",
          correct: "left" as const,
        },
        {
          label: "The bare trust holds legal title until the LRBA is fully repaid",
          correct: "right" as const,
        },
        {
          label: "If the loan defaults, the lender can pursue all assets in the SMSF",
          description: "Limited recourse — the lender's claim is restricted to the bare trust property only",
          correct: "left" as const,
        },
        {
          label: "Super contributions help service the LRBA alongside rental income",
          correct: "right" as const,
        },
        {
          label: "Selling in pension phase and accumulation phase both attract 10% CGT",
          description: "Accumulation = 10% CGT. Pension phase = 0% CGT. Same property, very different outcome.",
          correct: "left" as const,
        },
      ],
      explanation: "The LRBA's limited recourse is the key protection — a property default cannot bleed into your other super savings. But this comes with a permanent trade-off: equity stays locked inside the trust. To buy a second SMSF property you need new cash, not an equity top-up loan. Plan your SMSF cash balance carefully from the start.",
    },

    // Q4 — Card Picker: exit strategy comparison
    {
      id: "m11-l5-q4",
      type: "card-picker" as const,
      xp: 21,
      scenario: "Your SMSF bought a property for $800K eight years ago. It's now worth $1.1M with $200K left on the LRBA — you have $900K equity. You're 38 and want portfolio growth. What's the right move?",
      cards: [
        {
          title: "Draw Equity to Deposit",
          icon: "🏦",
          color: "#F43F5E",
          stats: [
            { label: "Equity access", value: "$900K available" },
            { label: "LRBA rules", value: "Not permitted" },
            { label: "Result", value: "Blocked" },
          ],
        },
        {
          title: "Sell → 10% CGT → Buy 2",
          icon: "✅",
          color: "#10B981",
          stats: [
            { label: "CGT on ~$300K gain", value: "~$30K" },
            { label: "Net proceeds", value: "~$870K" },
            { label: "New deposits possible", value: "2 × $200K+" },
          ],
        },
        {
          title: "Hold Indefinitely",
          icon: "⏸️",
          color: "#64748B",
          stats: [
            { label: "Capital locked", value: "$900K" },
            { label: "New purchases", value: "Blocked — no cash" },
            { label: "Portfolio", value: "Single asset" },
          ],
        },
      ],
      correctIndex: 1,
      explanation: "Drawing equity (Option 1) is simply not available under LRBA rules — the ATO does not permit equity release from SMSF properties. Holding indefinitely (Option 3) is safe but leaves all capital in one asset with no path to diversification. Selling (Option 2) triggers just 10% CGT in accumulation phase, frees ~$870K in proceeds, and enables deposits on two new SMSF properties — exactly the strategy described by the expert in the transcript.",
    },
  ],
};
