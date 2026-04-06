import { Lesson } from "@/lib/types";

export const lesson04CgtAdvantage: Lesson = {
  id: "lesson-4",
  title: "The CGT Advantage",
  description: "Why superannuation is the lowest-taxed structure for property investment in Australia — and how the numbers compare.",
  questions: [
    {
      id: "m11-l4-q1",
      type: "story-map" as const,
      xp: 22,
      title: "Same Gain. Very Different Tax.",
      nodes: [
        {
          id: "n1",
          label: "$2M Capital Gain",
          sublabel: "Buy $1M → sell $3M after 20 yrs.",
          icon: "Buildings",
          variant: "normal" as const,
          position: { x: 50, y: 10 },
          number: 1,
        },
        {
          id: "n2",
          label: "Personal Name",
          sublabel: "23.5% CGT → $470K tax",
          icon: "Warning",
          variant: "warning" as const,
          position: { x: 22, y: 38 },
          number: 2,
        },
        {
          id: "n3",
          label: "Company",
          sublabel: "30% CGT → $600K tax",
          icon: "Warning",
          variant: "warning" as const,
          position: { x: 75, y: 36 },
          number: 3,
        },
        {
          id: "n4",
          label: "SMSF Accumulation",
          sublabel: "10% CGT → $200K tax",
          icon: "Vault",
          variant: "hidden" as const,
          position: { x: 50, y: 58 },
          number: 4,
        },
        {
          id: "n5",
          label: "SMSF Pension Phase",
          sublabel: "0% CGT → $0 tax",
          icon: "CheckCircle",
          variant: "hidden" as const,
          position: { x: 50, y: 78 },
          number: 5,
        },
      ],
      connections: [
        { from: "n1", to: "n2", style: "normal" as const },
        { from: "n1", to: "n3", style: "normal" as const },
        { from: "n1", to: "n4", style: "hidden" as const },
        { from: "n4", to: "n5", style: "hidden" as const },
      ],
      stepNarratives: [
        "You sell an investment property held for 20 years — a $1M purchase that grew to $3M. That's a $2M capital gain. What tax do you pay?",
        "In a personal name: 23.5% after the 50% discount — that's $470K gone. In a company: 30% with no discount — $600K. Standard structures are costly.",
        "Your SMSF holds the same property. In accumulation phase the CGT rate is just 10% — $200K tax. You keep $1.8M instead of $1.53M.",
        "In pension phase? Zero. No CGT at all. You keep the full $2 million. This is the lowest CGT rate available in Australia.",
      ],
      conceptSummary:
        "When property is held inside a superannuation fund, CGT drops to 10% in accumulation phase — or 0% when the fund is paying a pension. Compared to 23.5% in a personal name or 30% in a company, that gap on a $2M gain is $270K–$600K in extra tax you never had to pay. Superannuation is the most tax-effective structure for long-term property investment in Australia. Always seek financial planning advice before restructuring ownership.",
    },
    {
      id: "m11-l4-q2",
      type: "swipe-cards" as const,
      xp: 20,
      instruction: "Swipe RIGHT if true about SMSF capital gains tax, LEFT if false.",
      rightLabel: "True",
      leftLabel: "False",
      cards: [
        {
          label: "SMSF in accumulation phase pays 10% CGT",
          correct: "right" as const,
        },
        {
          label: "An SMSF in pension phase pays no CGT on property sales",
          correct: "right" as const,
        },
        {
          label: "A company gets the 50% CGT discount after 12 months",
          description: "Companies do NOT receive the 50% CGT discount — only individuals and trusts do",
          correct: "left" as const,
        },
        {
          label: "Holding a property for 12+ months in a personal name triggers the 50% CGT discount",
          correct: "right" as const,
        },
        {
          label: "SMSF pension phase CGT exemption applies to any property in the fund",
          description: "Only assets supporting a pension interest are exempt — segregated or proportional method applies",
          correct: "left" as const,
        },
        {
          label: "Moving property into an SMSF after buying it personally triggers a CGT event",
          description: "Transfer is treated as a disposal at market value — a taxable CGT event occurs",
          correct: "right" as const,
        },
      ],
      explanation:
        "The 50% CGT discount applies to individuals and trusts (not companies). SMSF accumulation phase pays 10% CGT (after the 1/3 discount on 15% fund tax). Pension phase is tax-free only for pension-supporting assets. Transferring property into an SMSF is a CGT event — you can't move an existing property in without triggering tax.",
    },
    {
      id: "m11-l4-q3",
      type: "card-picker" as const,
      xp: 21,
      scenario: "Sarah is 52, has $900K in her SMSF, and wants to hold a commercial property for 15+ years until retirement. Which ownership structure minimises her CGT on eventual sale?",
      cards: [
        {
          title: "Personal Name",
          icon: "🧍",
          color: "#F59E0B",
          stats: [
            { label: "CGT rate", value: "23.5%" },
            { label: "50% discount", value: "✓ (12+ months)" },
            { label: "On $2M gain", value: "$470K tax" },
          ],
        },
        {
          title: "SMSF → Pension Phase",
          icon: "🏦",
          color: "#10B981",
          stats: [
            { label: "CGT rate (accumulation)", value: "10%" },
            { label: "CGT rate (pension phase)", value: "0%" },
            { label: "On $2M gain", value: "$0 tax" },
          ],
        },
        {
          title: "Company",
          icon: "🏢",
          color: "#94A3B8",
          stats: [
            { label: "CGT rate", value: "30%" },
            { label: "50% discount", value: "✗" },
            { label: "On $2M gain", value: "$600K tax" },
          ],
        },
      ],
      correctIndex: 1,
      explanation:
        "Sarah is 15+ years from drawing on her super and has sufficient funds to justify SMSF setup. By holding through the SMSF, she pays 10% CGT in accumulation phase — and 0% once she begins a pension. Personal name and company structures both result in substantially higher tax bills on the same gain.",
    },
  ],
};
