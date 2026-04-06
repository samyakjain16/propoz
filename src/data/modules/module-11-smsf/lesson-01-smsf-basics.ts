import { Lesson } from "@/lib/types";

export const lesson01SmsfBasics: Lesson = {
  id: "lesson-1",
  title: "SMSF Property Basics",
  description: "What you can and can't do with property in your SMSF",
  questions: [
    {
      id: "m11-l1-q1",
      type: "swipe-cards",
      xp: 20,
      instruction: "Swipe RIGHT if your SMSF CAN do this, LEFT if it's PROHIBITED",
      rightLabel: "Allowed",
      leftLabel: "Prohibited",
      cards: [
        { label: "Buy residential property and rent to strangers", correct: "right" as const },
        { label: "Buy residential property and live in it yourself", description: "Fails sole purpose test", correct: "left" as const },
        { label: "Rent residential property to your adult child", description: "Related party — residential", correct: "left" as const },
        { label: "Buy commercial property and lease to your own business", description: "Commercial related-party allowed", correct: "right" as const },
        { label: "Renovate SMSF property using personal funds", description: "All costs must come from SMSF", correct: "left" as const },
        { label: "Hold the property until retirement then sell", correct: "right" as const },
        { label: "Use the property for a holiday 2 weeks per year", description: "Any personal use fails sole purpose test", correct: "left" as const },
      ],
      explanation: "The sole purpose test is absolute — the property must ONLY provide retirement benefits. You CAN rent to unrelated tenants and lease commercial property to your own business. You CANNOT live in it, holiday in it, or rent residential to family. All SMSF expenses must be paid from SMSF funds.",
    },
    {
      id: "m11-l1-q2",
      type: "match-pairs",
      xp: 20,
      instruction: "Match each SMSF rule to its purpose",
      leftItems: [
        { id: "sole", label: "Sole purpose test" },
        { id: "members", label: "1-6 members limit" },
        { id: "trustee", label: "Corporate trustee" },
        { id: "audit", label: "Annual audit requirement" },
      ],
      rightItems: [
        { id: "r1", label: "Ensures fund only provides retirement benefits" },
        { id: "r2", label: "Keeps fund manageable and compliant" },
        { id: "r3", label: "Provides limited liability and easier member changes" },
        { id: "r4", label: "Independent check that rules are being followed" },
      ],
      correctPairs: [
        ["sole", "r1"],
        ["members", "r2"],
        ["trustee", "r3"],
        ["audit", "r4"],
      ],
      explanation: "SMSF rules exist to protect retirement savings. The sole purpose test prevents personal benefit. Corporate trustees cost more but provide liability protection and make it easier when members change. Annual audits ensure compliance with super law.",
    },
    {
      id: "m11-l1-q3",
      type: "bucket-sort",
      xp: 20,
      instruction: "Sort these: assets your SMSF CAN buy vs assets it CANNOT buy",
      buckets: ["SMSF Can Buy", "SMSF Cannot Buy"],
      items: [
        { label: "Residential property rented to non-related tenants", correctBucket: 0 },
        { label: "Commercial property leased to your business", correctBucket: 0 },
        { label: "Artwork displayed in your home", correctBucket: 1 },
        { label: "Shares in ASX-listed companies", correctBucket: 0 },
        { label: "A holiday house used by members 'sometimes'", correctBucket: 1 },
        { label: "Residential property bought from a related party", correctBucket: 1 },
      ],
      explanation: "SMSFs can invest broadly — residential property, commercial property, shares, and more. But assets CANNOT provide personal benefit. Artwork must be professionally stored. Holiday houses fail the sole purpose test. Residential property cannot be acquired from related parties (but commercial CAN).",
    },
    {
      id: "m11-l1-q4",
      type: "card-picker",
      xp: 25,
      scenario: "Dr. Patel has $400,000 in super across industry funds. He wants to buy a $650,000 investment property. Should he set up an SMSF?",
      cards: [
        {
          title: "Set Up SMSF and Buy Property",
          stats: [
            { label: "SMSF Balance", value: "$400k" },
            { label: "LRBA Needed", value: "Yes ($250k loan)" },
            { label: "Annual SMSF Costs", value: "$5,000-8,000" },
            { label: "Risk Level", value: "High concentration" },
          ],
        },
        {
          title: "Keep Industry Fund, Buy Personally",
          stats: [
            { label: "Super Growth", value: "7-8% avg return" },
            { label: "Personal Deposit Needed", value: "$130k (20%)" },
            { label: "Negative Gearing", value: "Yes (tax benefit)" },
            { label: "Risk Level", value: "Diversified" },
          ],
        },
      ],
      correctIndex: 1,
      explanation: "With only $400k in super and needing a $250k LRBA, the SMSF is high-risk. Annual costs ($5,000-8,000) eat into returns. Most advisors recommend a minimum $300-500k balance before SMSF property. Dr. Patel is better buying personally where he gets negative gearing benefits and doesn't risk his retirement savings.",
    },
  ],
};
