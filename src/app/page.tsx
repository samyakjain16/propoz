"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { hasCompletedOnboarding } from "@/lib/progress";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (hasCompletedOnboarding()) {
      router.replace("/learn");
    } else {
      router.replace("/onboarding");
    }
  }, [router]);

  return null;
}
