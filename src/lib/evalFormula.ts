/** Safely evaluate a formula string with slider values */
export function evalFormula(formula: string, values: number[]): number {
  try {
    // Build a function with slider values as s0, s1, s2, etc.
    const argNames = values.map((_, i) => `s${i}`);
    const fn = new Function(...argNames, `"use strict"; return (${formula});`);
    const result = fn(...values);
    return typeof result === "number" && isFinite(result) ? result : 0;
  } catch {
    return 0;
  }
}
