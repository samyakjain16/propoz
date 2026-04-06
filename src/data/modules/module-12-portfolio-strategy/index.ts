import { Module } from "@/lib/types";

import { lesson01EquityLeverage } from "./lesson-01-equity-leverage";
import { lesson02BuildingPortfolio } from "./lesson-02-building-portfolio";
import { lesson03TenYearBlueprint } from "./lesson-03-ten-year-blueprint";
import { lesson04RetireAt45 } from "./lesson-04-retire-at-45";

// ════════════════════════════════════════════════════════════
// MODULE 12 — Portfolio Strategy
// ════════════════════════════════════════════════════════════
export const module12: Module = {
  id: "module-12",
  number: 12,
  title: "Portfolio Strategy",
  description: "Build, scale, and optimise a multi-property portfolio over 10+ years",
  icon: "TreeStructure",
  color: "levelup",
  gradient: "linear-gradient(135deg, #6366f1, #0d9488)",
  image: "/module_background_img/portoflio_strategy.png",
  free: true, // TODO: revert to false before launch
  lessons: [
    lesson01EquityLeverage,
    lesson02BuildingPortfolio,
    lesson03TenYearBlueprint,
    lesson04RetireAt45,
  ],
};
