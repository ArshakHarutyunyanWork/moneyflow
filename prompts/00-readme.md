# Implementation prompts — Personal Finance Tracker MVP

Use these prompts **in order** (`01` → `10`). Each file is a self-contained instruction set for an AI or developer.

**Before starting:** Read the full specification: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md).

**Rules for every step:**

- Write **real, working TypeScript/React** code — no pseudo-code.
- TanStack Query is the **single source of truth** for transactions and debts; do not duplicate those lists in `@tanstack/store`.
- Match the folder structure and file locations named in each prompt.
- After each step, verify the acceptance checklist before moving on.

| Step | File | Topic |
|------|------|--------|
| 1 | [01-project-setup.md](./01-project-setup.md) | Vite, React, TS, Tailwind, dependencies, green/white theme |
| 2 | [02-router-query-layout.md](./02-router-query-layout.md) | TanStack Router, QueryClientProvider, app shell |
| 3 | [03-database-idb.md](./03-database-idb.md) | IndexedDB via `idb`, `src/lib/db.ts` |
| 4 | [04-query-hooks.md](./04-query-hooks.md) | Query and mutation hooks |
| 5 | [05-tanstack-store-ui.md](./05-tanstack-store-ui.md) | UI-only global store |
| 6 | [06-feature-transactions.md](./06-feature-transactions.md) | Transactions page |
| 7 | [07-feature-dashboard.md](./07-feature-dashboard.md) | Dashboard metrics |
| 8 | [08-feature-debts.md](./08-feature-debts.md) | Debts page |
| 9 | [09-charts-recharts.md](./09-charts-recharts.md) | Recharts pie + bar |
| 10 | [10-derived-hooks-insights.md](./10-derived-hooks-insights.md) | Burn rate, days until broke, insights |
