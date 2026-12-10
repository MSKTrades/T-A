"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, XCircle, ListChecks, Play, AlertTriangle } from "lucide-react";
import { Badge, Button, Card, PageHeader, Stat } from "@/components/ui";
import { defaultPolicy, runScenarios } from "@/lib/accrual";

function Lab() {
  const sp = useSearchParams();
  const policy = useMemo(() => {
    const n = (k: string, d: number) => (Number.isFinite(Number(sp.get(k))) && sp.get(k) ? Number(sp.get(k)) : d);
    return { ...defaultPolicy, accrueHours: n("a", defaultPolicy.accrueHours), perHours: n("p", defaultPolicy.perHours), cap: n("c", defaultPolicy.cap) };
  }, [sp]);
  const [results, setResults] = useState(() => runScenarios(policy));
  const [running, setRunning] = useState(false);

  const run = () => {
    setRunning(true);
    setTimeout(() => { setResults(runScenarios(policy)); setRunning(false); }, 700);
  };
  const ok = (s: { expected: number; actual: number }) => Math.abs(s.expected - s.actual) < 1e-9;
  const passed = results.filter(ok).length;
  const failed = results.length - passed;

  return (
    <>
      <PageHeader title="AI Test Lab" subtitle={`Policy under test: ${policy.accrueHours} h per ${policy.perHours} h worked, cap ${policy.cap} h`}>
        {failed === 0 && !running && <Badge tone="green">All tests passed ✓</Badge>}
        <Button onClick={run} disabled={running}><Play size={14} className="mr-1.5 inline" />{running ? "Running…" : "Run Tests"}</Button>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Passed" value={passed} icon={<CheckCircle2 size={20} />} tone="green" />
        <Stat label="Failed" value={failed} icon={<XCircle size={20} />} tone="red" />
        <Stat label="Total" value={results.length} icon={<ListChecks size={20} />} />
      </div>
      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="bg-emerald-500" style={{ width: `${(passed / results.length) * 100}%` }} />
        <div className="bg-red-500" style={{ width: `${(failed / results.length) * 100}%` }} />
      </div>
      <Card title="Test scenarios" className="mt-4">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs uppercase text-slate-400"><th className="pb-2">Scenario</th><th>Category</th><th>Expected</th><th>Actual</th><th className="text-right">Result</th></tr></thead>
          <tbody>
            {results.map((s) => (
              <tr key={s.name} className="border-t border-slate-50">
                <td className="py-2.5 font-medium text-navy">{s.name}</td>
                <td className="text-slate-500">{s.category}</td>
                <td>{s.expected.toFixed(1)} h</td><td>{s.actual.toFixed(1)} h</td>
                <td className="text-right"><Badge tone={ok(s) ? "green" : "red"}>{ok(s) ? "Passed" : "Failed"}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {failed > 0 && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700">
          <AlertTriangle size={18} /> {failed} issue(s) require attention before this change can be published.
        </div>
      )}
      <p className="mt-4 text-xs text-slate-400">Results are computed by the deterministic rules engine, not the language model.</p>
    </>
  );
}

export default function AiTestLab() {
  return <Suspense><Lab /></Suspense>;
}
