# Step 09 — Charts (Recharts)

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — section 12.  
Prerequisites: Steps 07–08 complete (dashboard has month + summary data path).

## Task

1. **Pie chart — expenses by category**

   - Data: transactions in `selectedMonth` with `type === 'expense'`.
   - Aggregate amounts by `category`.
   - Use Recharts `PieChart` / `Pie` / `Cell` (or equivalent) with a **responsive** container.
   - Colors: use theme greens / neutrals; ensure legend or labels readable.

2. **Bar chart — income vs expenses**

   - For `selectedMonth`, two values: total income, total expenses.
   - Use Recharts `BarChart` — simple comparison.

3. **Integration:** Mount charts on the **Dashboard** (`/`), reusing data from `useMonthlySummary` or a small dedicated selector hook in `src/hooks/` to avoid duplication logic (single place for month-scoped aggregation if not already).

4. **Edge cases:** Empty month → show empty state or “No data” message, not broken charts.

## Files to create or edit

- `src/features/dashboard/components/ExpensesByCategoryChart.tsx` (name flexible)
- `src/features/dashboard/components/IncomeVsExpensesChart.tsx`
- `src/routes/index.tsx` — import and place charts

## Acceptance criteria

- [ ] Pie reflects category totals for expenses in `selectedMonth` only.
- [ ] Bar reflects income vs expenses for `selectedMonth`.
- [ ] Changing month updates both charts.
- [ ] Layout remains responsive.

## Do not

- Fetch from network.
- Store chart series in global store — derive from query + month.
