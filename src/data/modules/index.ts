import { Module } from "@/lib/types";

import { module1 } from "./module-01-property-101";
import { module2 } from "./module-02-mortgages";
import { module3 } from "./module-03-state-rules";
import { module4 } from "./module-04-rental-yield";
import { module5 } from "./module-05-negative-gearing";
import { module6 } from "./module-06-capital-gains-tax";
import { module7 } from "./module-07-depreciation";
import { module8 } from "./module-08-due-diligence";
import { module9 } from "./module-09-ownership-structures";
import { module10 } from "./module-10-land-tax";
import { module11 } from "./module-11-smsf";
import { module12 } from "./module-12-portfolio-strategy";
import { module13 } from "./module-13-broker-exclusive";

export const modules: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
];

export function getModule(moduleId: string): Module | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getLesson(moduleId: string, lessonId: string) {
  const mod = getModule(moduleId);
  if (!mod) return undefined;
  const lesson = mod.lessons.find((l) => l.id === lessonId);
  if (!lesson) return undefined;
  return { module: mod, lesson };
}
