"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, AlertTriangle, Trash2 } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";

type Row = { day: string; project: string; task: string; start: string; end: string; brk: number };
const projects = ["Project A", "Project B", "Internal"];
const tasks = ["Development", "Support", "Meetings", "Admin"];

const seed: Row[] = [
  { day: "Mon 8 Dec", project: "Project A", task: "Development", start: "09:00", end: "17:30", brk: 0.5 },
  { day: "Tue 9 Dec", project: "Project A", task: "Development", start: "09:00", end: "17:30", brk: 0.5 },
  { day: "Wed 10 Dec", project: "Project B", task: "Support", start: "09:00", end: "17:30", brk: 0.5 },
  { day: "Thu 11 Dec", project: "Project A", task: "Development", start: "09:00", end: "17:30", brk: 0.5 },
  { day: "Fri 12 Dec", project: "Project B", task: "Support", start: "09:00", end: "15:30", brk: 0.5 },
];

const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const hours = (r: Row) => Math.max(0, (mins(r.end) - mins(r.start)) / 60 - r.brk);
const field = "rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm focus:border-brand focus:outline-none";

export default function Timesheets() {
  const [rows, setRows] = useState<Row[]>(seed);
  const [status, setStatus] = useState<"Draft" | "Submitted">("Draft");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const total = rows.reduce((s, r) => s + hours(r), 0);
  const overtime = Math.max(0, total - 40);
  const issues = rows.filter((r) => mins(r.end) <= mins(r.start)).length;
  const valid = issues === 0 && rows.length > 0;
  const locked = status === "Submitted";

  const set = (i: number, patch: Partial<Row>) => { setSaved(false); setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r))); };

  return (
    <>
      <PageHeader title="Weekly Timesheet">
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-1 py-1 text-sm">
          <button className="rounded p-1 hover:bg-slate-100" aria-label="Previous week"><ChevronLeft size={16} /></button>
          <span className="px-2 font-medium">8 – 14 Dec 2025</span>
          <button className="rounded p-1 hover:bg-slate-100" aria-label="Next week"><ChevronRight size={16} /></button>
        </div>
        <Button variant="ghost" onClick={() => { setRows(seed); setCopied(true); setTimeout(() => setCopied(false), 1800); }} disabled={locked}>
          {copied ? "Copied ✓" : "Copy Previous Week"}
        </Button>
        <Badge tone={locked ? "green" : "blue"}>{status}</Badge>
      </PageHeader>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="py-2 pr-3">Day</th><th className="pr-3">Project</th><th className="pr-3">Task</th>
                <th className="pr-3">Start</th><th className="pr-3">End</th><th className="pr-3">Break (h)</th>
                <th className="pr-3 text-right">Hours</th><th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const bad = mins(r.end) <= mins(r.start);
                return (
                  <tr key={i} className="border-b border-slate-50">
                    <td className="py-2 pr-3 font-medium text-navy">{r.day}</td>
                    <td className="pr-3"><select disabled={locked} className={field} value={r.project} onChange={(e) => set(i, { project: e.target.value })}>{projects.map((p) => <option key={p}>{p}</option>)}</select></td>
                    <td className="pr-3"><select disabled={locked} className={field} value={r.task} onChange={(e) => set(i, { task: e.target.value })}>{tasks.map((p) => <option key={p}>{p}</option>)}</select></td>
                    <td className="pr-3"><input disabled={locked} type="time" className={field} value={r.start} onChange={(e) => set(i, { start: e.target.value })} /></td>
                    <td className="pr-3"><input disabled={locked} type="time" className={`${field} ${bad ? "border-red-400" : ""}`} value={r.end} onChange={(e) => set(i, { end: e.target.value })} /></td>
                    <td className="pr-3"><input disabled={locked} type="number" step="0.25" min="0" className={`${field} w-20`} value={r.brk} onChange={(e) => set(i, { brk: Number(e.target.value) })} /></td>
                    <td className="pr-3 text-right font-medium">{hours(r).toFixed(1)}</td>
                    <td><button disabled={locked} aria-label="Remove row" className="p-1 text-slate-300 hover:text-red-500" onClick={() => setRows(rows.filter((_, j) => j !== i))}><Trash2 size={14} /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <button
          disabled={locked}
          onClick={() => setRows([...rows, { day: "Sat 13 Dec", project: "Internal", task: "Admin", start: "09:00", end: "12:00", brk: 0 }])}
          className="mt-3 flex items-center gap-1 text-sm font-medium text-brand disabled:opacity-40"
        ><Plus size={14} /> Add Row</button>

        <div className="mt-4 flex justify-end gap-8 border-t border-slate-100 pt-3 text-sm">
          <span className="text-slate-500">Ordinary: <b className="text-navy">{(total - overtime).toFixed(1)} h</b></span>
          <span className="text-slate-500">Overtime: <b className="text-navy">{overtime.toFixed(1)} h</b></span>
          <span className="text-slate-500">Total Hours: <b className="text-navy">{total.toFixed(1)} h</b> / 40.0 h</span>
        </div>
      </Card>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className={`flex items-center gap-2 text-sm ${valid ? "text-emerald-600" : "text-red-600"}`}>
          {valid ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          {locked ? "Timesheet submitted for approval." : valid ? "Timesheet is valid and ready to submit." : `${issues} row(s) have an end time before the start time.`}
        </div>
        <div className="flex items-center gap-2">
          {saved && <span className="text-xs text-slate-400">Draft saved</span>}
          <Button variant="ghost" disabled={locked} onClick={() => setSaved(true)}>Save Draft</Button>
          {locked
            ? <Button variant="ghost" onClick={() => setStatus("Draft")}>Withdraw</Button>
            : <Button disabled={!valid} onClick={() => setStatus("Submitted")}>Submit Timesheet</Button>}
        </div>
      </div>
    </>
  );
}
