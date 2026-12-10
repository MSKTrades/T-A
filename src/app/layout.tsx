import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chronos — Smarter Timesheets. Simpler Leave.",
  description: "AI-powered timesheet & leave management platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
