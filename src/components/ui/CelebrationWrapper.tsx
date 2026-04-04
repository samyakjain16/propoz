"use client";

import { CelebrationProvider } from "./Celebration";

export function CelebrationWrapper({ children }: { children: React.ReactNode }) {
  return <CelebrationProvider>{children}</CelebrationProvider>;
}
