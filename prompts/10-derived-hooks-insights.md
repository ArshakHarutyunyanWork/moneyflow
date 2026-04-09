# Step 10 — Burn rate, days until broke, insights

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — sections 11, 13.  
Prerequisites: Steps 07–09 complete.

## Task

1. **`useBurnRate`** — `src/hooks/useBurnRate.ts`

   - `totalExpenses` = sum of expenses in `selectedMonth`.
   - `days` = number of days in that calendar month.
   - `burnRate = totalExpenses / days`.
   - If `totalExpenses === 0`, burn rate is `0`. Handle division safely.

2. **`useDaysUntilBroke`** — `src/hooks/useDaysUntilBroke.ts`

   - Use **balance** from the same month as `useBalance` / `useMonthlySummary`.
   - `daysUntilBroke = balance / burnRate` when `burnRate > 0`.
   - If `burnRate === 0`: return `null` (or `Infinity` — **pick one** and document); UI shows a friendly message (e.g. “No daily burn”).
   - If `balance <= 0`: show appropriate warning / 0 days — avoid nonsense positive runway.

3. **`generateInsights`** — `src/utils/generateInsights.ts`

   ```ts
   export function generateInsights(
     transactions: Transaction[],
     context: { selectedMonth: string }
   ): string[];
   ```

   Implement at least:

   - **Overspending vs last month:** Compare total **expenses** in `selectedMonth` vs previous calendar month.
   - **High spending category:** e.g. any category > 40% of that month’s expenses, or top category much larger than second — emit a string.
   - **Expenses > income:** If expenses > income for `selectedMonth`, warn.

   Return `string[]`; deterministic strings only.

4. **Dashboard integration:**

   - Call `generateInsights` with query transaction data + `selectedMonth` from store.
   - Render a simple list or alert-style blocks for each insight.
   - Show **burn rate** and **days until broke** (with edge-case copy) on the dashboard.

## Files to create or edit

- `src/hooks/useBurnRate.ts`
- `src/hooks/useDaysUntilBroke.ts`
- `src/utils/generateInsights.ts`
- `src/routes/index.tsx` or `src/features/dashboard/components/InsightsPanel.tsx`

## Acceptance criteria

- [ ] Burn rate and days-until-broke match spec formulas for typical months.
- [ ] Edge cases (`burnRate === 0`, non-positive balance) do not crash and have sensible UI.
- [ ] `generateInsights` returns correct messages for controllable fixture scenarios (manual test OK).
- [ ] No new persisted fields; all derived from transactions + selected month.

## Do not

- Add machine learning or external APIs.
- Store insight strings in IndexedDB.
