"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, Send, AlertTriangle } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { defaultPolicy, interpret, type Policy } from "@/lib/accrual";

const tabs = ["Configuration", "Testing", "Deployment"] as const;
const example = "Create a leave policy for casual employees. They should accrue 2 hours of personal leave for every 38 hours worked. Cap the balance at 76 hours.";

export default function AiCommand() {
  const [prompt, setPrompt] = useState(example);
  const [sent, setSent] = useState<string | null>(example);
  const [policy, setPolicy] = useState<Policy | null>(defaultPolicy);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Configuration");
  const [approved, setApproved] = useState(false);

  const submit = () => {
    if (!prompt.trim()) return;
    setSent(prompt);
    setPolicy(interpret(prompt));
    setApproved(false);
    setTab("Configuration");
  };
  const q = policy ? `?a=${policy.accrueHours}&p=${policy.perHours}&c=${policy.cap}` : "";

  return (
    <>
      <PageHeader title="AI Command Centre" subtitle="Describe a change. AI proposes it, tests it, and you approve before anything goes live." />
      <div className="mb-4 flex gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-1.5 text-sm font-medium ${tab === t ? "bg-brand-50 text-brand" : "text-slate-500 hover:bg-white"}`}>{t}</button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="space-y-3">
            {sent && (
              <div className="flex gap-3 rounded-xl bg-ai-50 p-3 text-sm">
                <Sparkles size={16} className="mt-0.5 shrink-0 text-ai" /><p>{sent}</p>
              </div>
            )}
            {sent && policy && (
              <div className="rounded-xl bg-emerald-50 p-3 text-sm">
                <div className="mb-2 flex items-center gap-2 font-semibold text-emerald-800"><CheckCircle2 size={16} />I’ve prepared your configuration.</div>
                <ul className="list-disc space-y-0.5 pl-6 text-emerald-900">
                  <li>Employee group: {policy.group}</li>
                  <li>Leave type: Personal Leave</li>
                  <li>Accrual: {policy.accrueHours} hours per {policy.perHours} hours worked</li>
                  <li>Maximum balance: {policy.cap} hours</li>
                </ul>
              </div>
            )}
            {sent && !policy && (
              <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                I couldn’t find an accrual rate. Try: “accrue 2 hours for every 38 hours worked, cap at 76 hours.”
              </div>
            )}
          </div>
          <div className="mt-4 flex items-end gap-2">
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
              className="flex-1 resize-none rounded-xl border border-slate-200 p-3 text-sm focus:border-ai focus:outline-none" placeholder="Describe a policy or workflow change…" />
            <Button variant="ai" onClick={submit} aria-label="Send"><Send size={16} /></Button>
          </div>
        </Card>

        <Card title="Leave Policy Details">
          {tab === "Configuration" && policy && (
            <>
              <dl className="space-y-3 text-sm">
                {[["Policy Name", policy.name], ["Accrual Rule", `${policy.accrueHours} hours per ${policy.perHours} hours worked`], ["Max Balance", `${policy.cap} hours`], ["Effective From", "01 Jan 2026"]].map(([k, v]) => (
                  <div key={k}><dt className="text-xs text-slate-400">{k}</dt><dd className="font-medium text-navy">{v}</dd></div>
                ))}
              </dl>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-ai-50 p-3 text-sm">
                <span className="text-ai">Configuration preview · 1 new policy · 4 rules</span>
                <Badge tone={approved ? "green" : "ai"}>{approved ? "Approved" : "Ready for testing"}</Badge>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="ghost" onClick={() => setPrompt(sent ?? "")}>Edit</Button>
                <Link href={`/ai-test-lab${q}`} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white">Run Tests →</Link>
              </div>
            </>
          )}
          {tab === "Configuration" && !policy && <p className="text-sm text-slate-400">No configuration yet.</p>}
          {tab === "Testing" && (
            <div className="text-sm text-slate-600">
              Every change generates positive, negative, boundary and regression scenarios.
              <div className="mt-3"><Link href={`/ai-test-lab${q}`} className="font-medium text-brand">Open AI Test Lab →</Link></div>
            </div>
          )}
          {tab === "Deployment" && (
            <div className="text-sm text-slate-600">
              <p className="mb-3">Human approval is required before any AI-proposed change is published. Publishing creates a new version with a rollback path.</p>
              <Button disabled={!policy || approved} onClick={() => setApproved(true)}>{approved ? "Published (v2)" : "Approve & Publish"}</Button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
