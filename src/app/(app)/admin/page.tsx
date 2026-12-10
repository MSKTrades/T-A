import Link from "next/link";
import { Users, FileCheck2, ShieldCheck, Sparkles, FlaskConical, BarChart3, ScrollText, Workflow, CalendarRange } from "lucide-react";
import { Card, PageHeader, Stat } from "@/components/ui";

const activity = [
  ["Leave policy updated by AI", "2m ago"],
  ["Timesheet rules changed", "15m ago"],
  ["New test run completed (20/20)", "1h ago"],
];

export default function Admin() {
  return (
    <>
      <PageHeader title="Welcome back, Admin!" subtitle="Manage your organisation with the power of AI.">
        <Link href="/ai-command" className="flex items-center gap-1.5 rounded-lg bg-ai px-4 py-2 text-sm font-medium text-white"><Sparkles size={14} /> Open AI Assistant</Link>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Employees" value="1,248" icon={<Users size={20} />} />
        <Stat label="Policies" value="12" icon={<FileCheck2 size={20} />} tone="ai" />
        <Stat label="System health" value="98.5%" icon={<ShieldCheck size={20} />} tone="green" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        {[["Timesheets", "3,560", "this week"], ["Leave requests", "128", "12 pending"], ["Active policies", "24", ""], ["Workflows", "16", ""]].map(([l, v, s]) => (
          <Stat key={l} label={l} value={v} sub={s} />
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Recent activity" action={<span className="text-xs font-medium text-brand">View all</span>}>
          <ul className="space-y-3 text-sm">
            {activity.map(([t, w]) => (
              <li key={t} className="flex items-center justify-between"><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-500" />{t}</span><span className="text-xs text-slate-400">{w}</span></li>
            ))}
          </ul>
        </Card>
        <Card title="Quick actions">
          <div className="space-y-2 text-sm">
            <Link href="/ai-command" className="flex items-center gap-2 rounded-lg bg-ai-50 px-4 py-2.5 font-medium text-ai"><Sparkles size={14} />Configure with AI</Link>
            <Link href="/ai-test-lab" className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-2.5 font-medium text-brand"><FlaskConical size={14} />Run test scenarios</Link>
            <span className="flex items-center gap-2 rounded-lg bg-slate-50 px-4 py-2.5 font-medium text-slate-600"><BarChart3 size={14} />View reports</span>
          </div>
        </Card>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[[ScrollText, "Leave Policies"], [FileCheck2, "Timesheet Rules"], [Workflow, "Workflows"], [CalendarRange, "Holidays"]].map(([I, l]) => {
          const Icon = I as typeof Users;
          return <div key={l as string} className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-navy"><Icon size={20} className="text-brand" />{l as string}</div>;
        })}
      </div>
    </>
  );
}
