# Chronos — AI-Powered Timesheet & Leave Management

Fresh build from the Chronos product design concept board (replaces the earlier T&A prototype).

Next.js 16 (App Router) · Tailwind 4 · TypeScript. UI-first: all data is mock, no database yet.

## Screens
Dashboard (employee) · Timesheets (editable weekly grid, validation, submit) · Leave Management
(balances, team calendar, request dialog with balance preview) · Admin Workspace · AI Command Centre
(prompt → structured policy preview → approve) · AI Test Lab (scenarios run by a deterministic engine
in `src/lib/accrual.ts`; the "AI" only produces typed config, it never does the maths).

## Run
```bash
npm install
npm run dev
```
