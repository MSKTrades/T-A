"use client";

import { useState } from "react";
import { CalendarPlus, Palmtree, HeartPulse, UserRound } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";

type Req = { dates: string; type: string; status: "Approved" | "Pending" };
const balances = [
  { name: "Annual Leave", days: 18.5, icon: Palmtree, dot: "bg-emerald-500" },
  { name: "Sick Leave", days: 8.0, icon: HeartPulse, dot: "bg-brand" },
  { name: "Personal Leave", days: 4.0, icon: UserRound, dot: "bg-ai" },
];
const tabs = ["My Leave", "Team Calendar", "Leave Requests"] as const;
const team = [
  { n: "Priya S.", days: [22, 23, 24, 25, 26] },
  { n: "Tom W.", days: [15, 16] },
  { n: "Aisha K.", days: [29, 30, 31] },
];

export default function Leave() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("My Leave");
  const [open, setOpen] = useState(false);
  const [reqs, setReqs] = useState<Req[]>([
    { dates: "22 – 26 Dec 2025", type: "Annual Leave", status: "Approved" },
    { dates: "10 Nov 2025", type: "Personal Leave", status: "Approved" },
  ]);
  const [form, setForm] = useState({ type: "Annual Leave", from: "", to: "" });
  const bal = balances.find((b) => b.name === form.type)!;
  const span = form.from && form.to ? Math.max(0, (+new Date(form.to) - +new Date(form.from)) / 864e5 + 1) : 0;
  const err = !form.from || !form.to ? "Choose a date range." : span <= 0 ? "End date must be on or after the start date." : span > bal.days ? `Exceeds your ${bal.days} day balance.` : "";

  return (
    <>
      <PageHeader title="Leave Management">
        <Button onClick={() => setOpen(true)}><CalendarPlus size={14} className="mr-1.5 inline" />Request Leave</Button>
      </PageHeader>

      <div className="mb-4 flex gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-1.5 text-sm font-medium ${tab === t ? "bg-brand-50 text-brand" : "text-slate-500 hover:bg-white"}`}>{t}</button>
        ))}
      </div>

      {tab === "My Leave" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Leave balances" action={<span className="text-xs text-slate-400">As of 14 Dec 2025</span>}>
            <ul className="space-y-4">
              {balances.map((b) => (
                <li key={b.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-3"><span className={`h-2.5 w-2.5 rounded-full ${b.dot}`} />{b.name}</span>
                  <b className="text-navy">{b.days.toFixed(1)} days</b>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Leave history">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs uppercase text-slate-400"><th className="pb-2">Dates</th><th>Type</th><th>Status</th></tr></thead>
              <tbody>
                {reqs.map((r, i) => (
                  <tr key={i} className="border-t border-slate-50">
                    <td className="py-2">{r.dates}</td><td>{r.type}</td>
                    <td><Badge tone={r.status === "Approved" ? "green" : "amber"}>{r.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {tab === "Team Calendar" && (
        <Card title="December 2025 — team availability">
          <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i}>{d}</div>)}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1 text-center text-sm">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const away = team.filter((t) => t.days.includes(d));
              const mine = d >= 22 && d <= 26;
              return (
                <div key={d} title={away.map((a) => a.n).join(", ")}
                  className={`rounded-lg py-2 ${mine ? "bg-brand text-white" : away.length ? "bg-amber-100 text-amber-800" : "bg-slate-50"}`}>
                  {d}
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex gap-4 text-xs text-slate-500">
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-brand" />You (approved)</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-400" />Teammates away</span>
          </div>
        </Card>
      )}

      {tab === "Leave Requests" && (
        <Card title="Your requests">
          <ul className="divide-y divide-slate-50 text-sm">
            {reqs.map((r, i) => (
              <li key={i} className="flex items-center justify-between py-3">
                <div><div className="font-medium text-navy">{r.type}</div><div className="text-xs text-slate-500">{r.dates}</div></div>
                <Badge tone={r.status === "Approved" ? "green" : "amber"}>{r.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {open && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-navy/40 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-4 text-lg font-semibold text-navy">Request leave</h3>
            <div className="space-y-3 text-sm">
              <select className="w-full rounded-lg border border-slate-200 p-2" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {balances.map((b) => <option key={b.name}>{b.name}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input type="date" className="rounded-lg border border-slate-200 p-2" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} />
                <input type="date" className="rounded-lg border border-slate-200 p-2" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} />
              </div>
              <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                Balance preview: {bal.days} → <b>{(bal.days - span).toFixed(1)}</b> days after this request
              </div>
              {err && <p className="text-xs text-red-600">{err}</p>}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button disabled={!!err} onClick={() => {
                setReqs([{ dates: `${form.from} → ${form.to}`, type: form.type, status: "Pending" }, ...reqs]);
                setOpen(false); setTab("Leave Requests");
              }}>Submit</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
