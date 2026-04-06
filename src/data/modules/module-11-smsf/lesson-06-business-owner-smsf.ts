import { Lesson } from "@/lib/types";

export const lesson06BusinessOwnerSmsf: Lesson = {
  id: "lesson-6",
  title: "The Business Owner's Super Play",
  description: "How business owners stack concessional contributions, own their premises inside super, and exit tax-free at retirement",
  questions: [
    // Q1 — Story Map: business owner's SMSF property journey
    {
      id: "m11-l6-q1",
      type: "story-map" as const,
      xp: 22,
      title: "Salary → Super → Your Own Building",
      nodes: [
        {
          id: "n1",
          label: "Business Entity",
          sublabel: "$180K salary, 12% super",
          icon: "Buildings",
          variant: "normal" as const,
          position: { x: 50, y: 5 },
          number: 1,
        },
        {
          id: "n2",
          label: "Max Contributions",
          sublabel: "$30K cap → taxed 15%",
          icon: "Bank",
          variant: "normal" as const,
          position: { x: 50, y: 26 },
          number: 2,
        },
        {
          id: "n3",
          label: "SMSF Buys Office",
          sublabel: "Commercial premises",
          icon: "House",
          variant: "normal" as const,
          position: { x: 50, y: 47 },
          number: 3,
        },
        {
          id: "n4",
          label: "Rent to SMSF",
          sublabel: "Taxed at 15%, not 25%",
          icon: "FileText",
          variant: "normal" as const,
          position: { x: 50, y: 65 },
          number: 4,
        },
        {
          id: "n5",
          label: "Sell → 0% CGT",
          sublabel: "At retirement age",
          icon: "CheckCircle",
          variant: "hidden" as const,
          position: { x: 50, y: 78 },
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
        "You run a Pty Ltd — paying yourself a $180K salary, with compulsory 12% super going out the door.",
        "You open an SMSF and top up to the $30K concessional cap. That money is taxed at just 15%, not 30%.",
        "As your SMSF grows, it purchases the commercial premises your business operates from.",
        "Your Pty Ltd pays market rent into your SMSF — taxed at 15%, not 25% if it sat as company profit.",
        "At retirement, you sell the building from inside your SMSF — and under current rules, pay zero capital gains tax.",
      ],
      conceptSummary:
        "Business owners get a double tax win through SMSF: concessional contributions are taxed at 15% instead of your personal rate, and commercial rent paid from your business into your SMSF is also taxed at just 15% instead of 25%. At retirement, CGT on the sale can drop to zero. The critical legal permission: unlike residential property, an SMSF can legitimately lease commercial premises back to your own business — this is explicitly allowed, provided rent is at market rate. Always consult an accountant before restructuring.",
    },

    // Q2 — Balance Scale: tax on rent — inside SMSF vs retained in company
    {
      id: "m11-l6-q2",
      type: "balance-scale" as const,
      xp: 22,
      instruction: "Compare the annual tax on $80,000 rent — left if the company retains it, right if it's paid into the SMSF",
      leftLabel: "Company Tax (25%)",
      rightLabel: "SMSF Tax (15%)",
      items: [
        { label: "Company retains: 25% of $80,000", value: 20000, side: "left" as const },
        { label: "SMSF receives: 15% of $80,000", value: 12000, side: "right" as const },
      ],
      correctHeavier: "left" as const,
      followUpQuestion: "Redirecting $80,000 rent from the company to SMSF saves how much tax per year?",
      followUpOptions: [
        "$4,000 — a modest benefit",
        "$8,000 — meaningful annual saving",
        "$20,000 — SMSF pays nothing",
      ],
      correctFollowUp: 1,
      explanation: "The company pays 25% tax on retained profit, so $80K rent sitting in the company costs $20K in tax. The same rent paid into the SMSF costs only $12K (15%). That's an $8,000 annual saving — $80,000 over 10 years, simply by changing where the rent goes. Over the life of a mortgage, those savings can cover a significant portion of the loan.",
    },

    // Q3 — Swipe Cards: unit trust eligibility via SMSF
    {
      id: "m11-l6-q3",
      type: "swipe-cards" as const,
      xp: 20,
      instruction: "Swipe RIGHT if the SMSF can legally invest in this unit trust, LEFT if it's prohibited",
      rightLabel: "Allowed",
      leftLabel: "Prohibited",
      cards: [
        {
          label: "Three unrelated business partners own 33% each — your SMSF holds your 33%",
          correct: "right" as const,
        },
        {
          label: "Your SMSF owns 60% of the unit trust",
          description: "SMSF becomes a controlling party at >50% — not allowed",
          correct: "left" as const,
        },
        {
          label: "Your SMSF owns 33%, your spouse's SMSF owns 34%, partner owns 33%",
          description: "Spouse is a related party — this structure is prohibited",
          correct: "left" as const,
        },
        {
          label: "Your adult children own 67% between them, your SMSF owns 33%",
          description: "Children are related parties — cannot co-invest via this structure",
          correct: "left" as const,
        },
        {
          label: "Four unrelated colleagues each own 25% — your SMSF holds your 25%",
          correct: "right" as const,
        },
        {
          label: "Your SMSF owns 49%, two unrelated investors split the remaining 51%",
          correct: "right" as const,
        },
      ],
      explanation: "The SMSF unit trust rules have two hard limits: (1) your SMSF cannot be a controlling party — owning 50% or more makes it controlled; (2) you cannot co-invest with a 'related party', which includes spouse, children, parents, siblings, and entities they control. Unrelated business partners each holding their own non-controlling stake is the clean structure — as described in the transcript. Always get an accountant to verify compliance before investing.",
    },

    // Q4 — Card Picker: which structure for a business owner?
    {
      id: "m11-l6-q4",
      type: "card-picker" as const,
      xp: 21,
      scenario: "You run a Pty Ltd and pay $90,000/year rent for your premises. You have $600K in super and want to maximise long-term wealth. Which structure is best for buying the building?",
      cards: [
        {
          title: "SMSF Buys Premises",
          icon: "🏦",
          color: "#10B981",
          stats: [
            { label: "Rent tax rate", value: "15% (in SMSF)" },
            { label: "Annual tax saving", value: "~$9,000 vs company" },
            { label: "CGT at retirement", value: "0% (pension phase)" },
            { label: "Capital", value: "$600K — sufficient" },
          ],
        },
        {
          title: "Buy Personally",
          icon: "🧍",
          color: "#F59E0B",
          stats: [
            { label: "Rent tax rate", value: "37%+ marginal" },
            { label: "Annual tax saving", value: "None on rent" },
            { label: "CGT at sale", value: "23.5% (50% discount)" },
            { label: "Negative gearing", value: "Yes (if loss)" },
          ],
        },
        {
          title: "Keep Renting, Super in Industry Fund",
          icon: "🏢",
          color: "#64748B",
          stats: [
            { label: "Rent paid", value: "$90K/year — gone" },
            { label: "Tax arbitrage", value: "None" },
            { label: "Super growth", value: "Diversified 7-8%" },
            { label: "Complexity", value: "Very low" },
          ],
        },
      ],
      correctIndex: 0,
      explanation: "With $600K in super and $90K/year in rent, the SMSF purchase is compelling. Rent is taxed at 15% instead of 25% (saving ~$9K/year), the fund is building equity in an asset you'd otherwise rent indefinitely, and at retirement the CGT is zero. Buying personally results in rent income taxed at your marginal rate — the tax benefit flows the wrong way. Keeping the industry fund is low-risk but misses the double tax advantage that only the business-owner/SMSF combination unlocks.",
    },
  ],
};
