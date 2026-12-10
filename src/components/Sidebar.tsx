"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock, LayoutDashboard, CalendarClock, CalendarDays, ShieldCheck, Sparkles,
  FlaskConical, Settings, Send,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/timesheets", label: "Timesheets", icon: CalendarClock },
  { href: "/leave", label: "Leave Management", icon: CalendarDays },
  { href: "/admin", label: "Admin Workspace", icon: ShieldCheck },
  { href: "/ai-command", label: "AI Command Centre", icon: Sparkles },
  { href: "/ai-test-lab", label: "AI Test Lab", icon: FlaskConical },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-navy p-4 text-white md:flex">
      <div className="mb-6 flex items-center gap-2 px-2 pt-1">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand">
          <Clock size={18} />
        </div>
        <span className="text-xl font-semibold tracking-tight">Chronos</span>
      </div>
      <nav className="space-y-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                active ? "bg-brand text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
        <span className="flex items-center gap-3 px-3 py-2 text-sm text-white/40">
          <Settings size={16} /> Settings
        </span>
      </nav>
      <AskAi />
    </aside>
  );
}

function AskAi() {
  return (
    <Link
      href="/ai-command"
      className="mt-auto rounded-xl bg-ai/40 p-3 text-xs ring-1 ring-white/15 transition hover:bg-ai/60"
    >
      <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold">
        <Sparkles size={14} /> Ask AI
      </div>
      <div className="flex items-center justify-between rounded-md bg-white/10 px-2 py-1.5 text-white/70">
        <span>e.g. “How many leave days do I have?”</span>
        <Send size={12} className="shrink-0" />
      </div>
    </Link>
  );
}
