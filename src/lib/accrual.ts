// Deterministic rules engine for the personal-leave accrual policy.
// The AI layer only produces a Policy; all arithmetic happens here.
export type Policy = { name: string; group: string; accrueHours: number; perHours: number; cap: number; effective: string };

export const defaultPolicy: Policy = {
  name: "Casual Personal Leave", group: "Casual employees", accrueHours: 2, perHours: 38, cap: 76, effective: "2026-01-01",
};

export function accrue(p: Policy, worked: number, balance: number, eligible = true) {
  if (!eligible || worked <= 0) return balance;
  return Math.min(p.cap, balance + (worked / p.perHours) * p.accrueHours);
}

// Naive intent interpreter (stand-in for the LLM): extracts numbers into a typed Policy.
export function interpret(prompt: string): Policy | null {
  const m = prompt.match(/(\d+(?:\.\d+)?)\s*hours?.*?(?:every|per|for)\s*(\d+(?:\.\d+)?)\s*hours?/i);
  if (!m) return null;
  const cap = prompt.match(/(?:cap|max(?:imum)?)[^\d]*(\d+(?:\.\d+)?)/i);
  return {
    ...defaultPolicy,
    accrueHours: Number(m[1]),
    perHours: Number(m[2]),
    cap: cap ? Number(cap[1]) : defaultPolicy.cap,
  };
}

export type Scenario = { name: string; category: string; expected: number; actual: number };
export function runScenarios(p: Policy): Scenario[] {
  const full = (p.accrueHours / p.perHours) * p.perHours;
  const mk = (name: string, category: string, expected: number, actual: number): Scenario => ({ name, category, expected, actual });
  return [
    mk(`Accrual for ${p.perHours} hours worked`, "Positive", Math.min(p.cap, full), accrue(p, p.perHours, 0)),
    mk(`Accrual for ${p.perHours * 2} hours worked`, "Positive", Math.min(p.cap, full * 2), accrue(p, p.perHours * 2, 0)),
    mk("Employee marked ineligible", "Negative", 0, accrue(p, p.perHours, 0, false)),
    mk("Maximum balance validation", "Boundary", p.cap, accrue(p, p.perHours, p.cap)),
    mk("Zero hours worked", "Boundary", 0, accrue(p, 0, 0)),
  ];
}
