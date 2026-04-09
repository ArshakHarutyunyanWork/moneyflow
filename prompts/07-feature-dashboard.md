# Step 07 — Dashboard feature (metrics + month)

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — sections 9.1, 11 (partial).  
Prerequisites: Steps 04–06 complete.

## Task

1. **`useMonthlySummary` hook** in `src/hooks/useMonthlySummary.ts`:

   - Inputs: use `useTransactionsQuery()` data + `selectedMonth` from UI store.
   - Output: at minimum `{ income: number; expenses: number }` for that month; optionally include `byCategory` for expenses to prepare for charts (step 09).

2. **`useBalance` hook** in `src/hooks/useBalance.ts`:

   - `balance = income - expenses` for the same month scope as `useMonthlySummary`.

3. **Dashboard route** (`/`): Replace placeholder with:

   - **Month selector** bound to `selectedMonth` in the store (input type `month` or custom control).
   - **Cards** (Tailwind): Monthly income, monthly expenses, balance — values from the hooks above.
   - Clean, responsive grid using green/white palette.

4. **Optional this step:** Stub areas with comments for “Pie chart” and “Bar chart” if charts are strictly step 09.

5. Place presentation components under `src/features/dashboard/components/` if they grow beyond the route file.

## Files to create or edit

- `src/hooks/useMonthlySummary.ts`
- `src/hooks/useBalance.ts`
- `src/routes/index.tsx` (Dashboard)
- `src/features/dashboard/components/*` (optional)

## Acceptance criteria

- [ ] Changing `selectedMonth` updates the three headline numbers correctly from transaction data.
- [ ] Income = sum of `type === 'income'` in month; expenses = sum of `type === 'expense'` in month.
- [ ] No computed totals persisted in IndexedDB or UI store.
- [ ] `useBalance` derives from the same rules as summary.

## Do not

- Add Recharts yet if you are following strict step order (step 09).
- Implement `useBurnRate` / `useDaysUntilBroke` / insights here (step 10).
