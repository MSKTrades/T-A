import Link from "next/link";
import { Clock, CheckCircle2, Palmtree, HeartPulse, UserRound, CalendarDays } from "lucide-react";
import { Badge, Card, PageHeader, Progress, Stat } from "@/components/ui";

const week = [
  { d: "Mon", h: 8 }, { d: "Tue", h: 8 }, { d: "Wed", h: 8 }, { d: "Thu", h: 8 }, { d: "Fri", h: 6 },
];
const balances = [
  { name: "Annual Leave", icon: Palmtree, v: 84, max: 120, color: "bg-emerald-500" },
  { name: "Sick Leave", icon: HeartPulse, v: 48, max: 80, color: "bg-brand" },
  { name: "Personal Leave", icon: UserRound, v: 16, max: 40, color: "bg-ai" },
];

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Good morning, Manjyot! 👋" subtitle="Here’s what’s happening with your timesheets and leave." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="This week’s hours" value="40.0 h" sub="Target: 40 h" icon={<Clock size={20} />} />
        <Stat label="Timesheet status" value="Submitted" sub="For approval" icon={<CheckCircle2 size={20} />} tone="green" />
        <Stat label="Annual leave" value="84.0 h" sub="of 120 h available" icon={<Palmtree size={20} />} tone="ai" />
        <Stat label="Pending approvals" value="5" sub="Requests" icon={<CalendarDays size={20} />} tone="amber" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Timesheet – this week" action={<Link href="/timesheets" className="text-xs font-medium text-brand">View all</Link>}>
          <div className="flex h-44 items-end gap-4 border-b border-slate-100 pb-2">
            {week.map((w) => (
              <div key={w.d} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs text-slate-500">{w.h.toFixed(1)}</span>
                <div className="w-full rounded-t-md bg-brand" style={{ height: `${w.h * 13}px` }} />
                <span className="text-xs text-slate-400">{w.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-slate-500">Total: <b className="text-navy">38.0 h</b> / 40.0 h</span>
            <Link href="/timesheets" className="rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white">Submit Timesheet</Link>
          </div>
        </Card>

        <Card title="Leave balances" action={<Link href="/leave" className="text-xs font-medium text-brand">View all</Link>}>
          <div className="space-y-5">
            {balances.map(({ name, icon: Icon, v, max, color }) => (
              <div key={name} className="flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-50 text-navy"><Icon size={18} /></div>
                <div className="flex-1">
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium text-navy">{name}</span>
                    <span className="text-slate-500"><b className="text-navy">{v.toFixed(1)} h</b> / {max.toFixed(1)} h</span>
                  </div>
                  <Progress value={v} max={max} color={color} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Upcoming leave">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
            <div className="flex items-center gap-3"><CalendarDays size={18} className="text-brand" />
              <div><div className="font-medium text-navy">22 – 26 Dec 2025</div><div className="text-xs text-slate-500">Annual Leave</div></div>
            </div>
            <Badge tone="green">Approved</Badge>
          </div>
          <Link href="/leave" className="mt-3 block text-center text-sm font-medium text-brand">View calendar →</Link>
        </Card>

        <Card title="Quick actions">
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[["Add time", "/timesheets"], ["Copy previous week", "/timesheets"], ["Request leave", "/leave"], ["View balances", "/leave"]].map(([l, h]) => (
              <Link key={l} href={h} className="rounded-xl border border-slate-200 px-4 py-3 font-medium text-navy hover:border-brand hover:bg-brand-50">{l}</Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
