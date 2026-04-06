import { Module } from "@/lib/types";
import { lesson01SmsfBasics } from "./lesson-01-smsf-basics";
import { lesson02BorrowingSmsf } from "./lesson-02-borrowing-smsf";
import { lesson03TaxAdvantages } from "./lesson-03-tax-advantages";
import { lesson04CgtAdvantage } from "./lesson-04-cgt-advantage";
import { lesson05SmsfJourney } from "./lesson-05-smsf-journey";
import { lesson06BusinessOwnerSmsf } from "./lesson-06-business-owner-smsf";

// ════════════════════════════════════════════════════════════
// MODULE 11 — SMSF Property
// ════════════════════════════════════════════════════════════
export const module11: Module = {
  id: "module-11",
  number: 11,
  title: "SMSF Property",
  description: "Use your super to invest in property — the rules, risks, and rewards",
  icon: "Vault",
  color: "gold",
  gradient: "linear-gradient(135deg, #9333ea, #4f46e5)",
  image: "/module_background_img/smsf_property.png",
  free: true, // TODO: revert to false before launch
  lessons: [
    lesson01SmsfBasics,
    lesson02BorrowingSmsf,
    lesson03TaxAdvantages,
    lesson04CgtAdvantage,
    lesson05SmsfJourney,
    lesson06BusinessOwnerSmsf,
  ],
};
