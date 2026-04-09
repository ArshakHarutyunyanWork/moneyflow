# Personal Finance Tracker — MVP Technical Specification

Authoritative spec for a production-ready MVP. Implementers should follow this document together with the step prompts in [`../prompts/`](../prompts/).

---

## 1. Tech stack (strict)

| Layer | Choice |
|--------|--------|
| UI | React (latest), TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Routing | `@tanstack/react-router` |
| Server state | `@tanstack/react-query` (single source of truth for persisted data) |
| UI / global prefs | `@tanstack/store` (UI state only) |
| Forms | `@tanstack/react-form` |
| Validation | Zod |
| Local persistence | IndexedDB via `idb` |
| Charts | Recharts |

**Privacy:** No backend, no API calls for application data. All data stays in the browser (IndexedDB).

---

## 2. Architecture rules (critical)

1. **TanStack Query** is the only holder of transaction and debt **lists** in the React tree. Fetch via query functions that call `src/lib/db.ts`.
2. **Do not** copy transaction/debt arrays into `@tanstack/store` or other global state.
3. **`@tanstack/store`** holds only: `selectedMonth`, transaction **filters** (type / category), and **UI preferences** (e.g. compact lists, theme toggles if added).
4. **Derived values** (totals, balance, burn rate, days until broke, chart data) are computed in **hooks** or pure functions from Query data + store slice (month/filters). **Do not** persist computed values in IndexedDB or store.
5. **Mutations** call `db.ts`, then **invalidate** the relevant query keys so the UI refetches.
6. TypeScript: strict mode; no `any` for domain models.

### Data flow

```mermaid
flowchart LR
  subgraph persist [IndexedDB]
    idb[(idb)]
  end
  subgraph data [TanStackQuery]
    Q[Queries Mutations]
  end
  subgraph ui [UI]
    Pages[Route Pages]
    Store[TanStackStore]
  end
  idb <--> Q
  Q --> Pages
  Store --> Pages
  Pages --> Q
```

---

## 3. Folder structure

```
src/
  routes/
  features/
    transactions/
    debts/
    dashboard/
  components/
  store/
  lib/
  hooks/
  utils/
  types/
```

**Conventions:**

- **Routes:** TanStack Router **file-based** routing under `src/routes/` (Vite plugin `@tanstack/router-plugin/vite`). Route files own the page composition; feature UI lives under `features/`.
- **Query hooks:** `src/hooks/` — e.g. `useTransactionsQuery.ts`, `useAddTransactionMutation.ts`, etc.
- **Derived hooks:** `src/hooks/` — e.g. `useMonthlySummary.ts`, `useBalance.ts`.
- **DB:** `src/lib/db.ts`.
- **Types:** `src/types/index.ts` (or split files re-exported).
- **Zod:** Shared schemas in `src/lib/schemas/` or next to forms under `features/*/`.

---

## 4. Core domain models

### Transaction

```ts
type TransactionType = "income" | "expense";

interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // ISO date string (YYYY-MM-DD) recommended
  note?: string;
}
```

### Debt

```ts
interface Debt {
  id: string;
  name: string;
  totalAmount: number;
  monthlyPayment: number;
  dueDate: string; // ISO date string (YYYY-MM-DD) recommended
  interestRate?: number;
}
```

---

## 5. Data layer — `src/lib/db.ts`

Use `idb` to open a database (name/version chosen by implementer). Expose **async** functions:

| Function | Behavior |
|----------|----------|
| `getTransactions()` | Returns all transactions (order: implementer choice; UI may sort). |
| `addTransaction(transaction)` | Persists one transaction (caller or DB assigns `id` if missing — pick one approach and document in code). |
| `deleteTransaction(id)` | Removes by id. |
| `getDebts()` | Returns all debts. |
| `addDebt(debt)` | Persists one debt. |

**Note:** The MVP spec does not require `update` or `delete` for debts; add only if product needs it later.

---

## 6. TanStack Query — hooks and keys

Implement in `src/hooks/`:

**Queries**

- `useTransactionsQuery()` — `queryKey: ['transactions']`, `queryFn` → `getTransactions()`.
- `useDebtsQuery()` — `queryKey: ['debts']`, `queryFn` → `getDebts()`.

**Mutations** (invalidate after success)

- `useAddTransactionMutation()` — calls `addTransaction`; on success invalidate `['transactions']`.
- `useDeleteTransactionMutation()` — calls `deleteTransaction`; on success invalidate `['transactions']`.
- `useAddDebtMutation()` — calls `addDebt`; on success invalidate `['debts']`.

Do not store mutation payloads in global store except transient form state handled by TanStack Form.

---

## 7. TanStack Store — UI state only

Store shape (conceptual):

- `selectedMonth`: `string` — ISO month key, e.g. `YYYY-MM`, aligned with dashboard/charts/filters.
- `filters`: `{ type?: 'income' | 'expense' | 'all'; category?: string | 'all' }` (exact union is implementer choice; document in code).
- `ui`: e.g. preferences object (optional fields for MVP).

**Forbidden:** Storing `transactions[]` or `debts[]` in this store.

---

## 8. Routing

| Path | Page |
|------|------|
| `/` | Dashboard |
| `/transactions` | Transactions |
| `/debts` | Debts |

Root layout: navigation (links to the three routes), responsive container, consistent header/footer as needed.

---

## 9. Features

### 9.1 Dashboard (`/`)

- Monthly **income** total (for `selectedMonth`).
- Monthly **expenses** total.
- **Balance** for the month: income − expenses (see derived hooks).
- **Charts** (Recharts): see section 11.
- Optional: show **insights** (section 12) and **days until broke** / burn rate where it fits the layout.

### 9.2 Transactions (`/transactions`)

- List all transactions (respect filters from store: type / category).
- **Add** transaction form (TanStack Form + Zod).
- **Delete** transaction per row or action menu.
- Filters bound to store; list derived from query data + client-side filter.

### 9.3 Debts (`/debts`)

- **Add debt** form (validation with Zod; fields match `Debt` where applicable).
- **List** all debts with name, total, monthly payment, due date, optional interest rate.
- **Total remaining:** sum of `totalAmount` across debts (or document if “remaining” means something else — MVP: sum of `totalAmount`).
- **Next payment:** Among debts with a valid `dueDate`, the **earliest due date on or after today** (in local timezone). Display that date and the **monthlyPayment** of that debt. If none on/after today, fall back to **earliest due date overall** and its `monthlyPayment`. If no debts, show empty state.

---

## 10. Forms — TanStack Form + Zod

### Transaction form fields

- `type` — required: `income` | `expense`
- `amount` — required, **positive** number (> 0)
- `category` — required, non-empty string
- `date` — required
- `note` — optional

Wire validators with Zod; surface errors in the UI.

### Debt form

Fields aligned with `Debt` (required: name, totalAmount, monthlyPayment, dueDate; optional interestRate). Use Zod (e.g. non-negative amounts where business rules require; `monthlyPayment` and `totalAmount` ≥ 0 for MVP unless product says otherwise).

---

## 11. Derived calculations — hooks only

**Do not** store these in DB or global store.

### `useMonthlySummary()`

Input: transactions from query, filtered to `selectedMonth` (by transaction `date`).  
Output (example shape): `{ income: number; expenses: number; byCategory: Record<string, number> }` — adjust as needed for charts, but **income** and **expenses** must be computable.

### `useBalance()`

For the selected month:

`balance = income - expenses`  
(using the same month scope as `useMonthlySummary`.)

### `useBurnRate()`

Let `totalExpenses` = sum of **expense** amounts in `selectedMonth`.  
Let `days` = number of **days in that calendar month** (e.g. 28–31).

`burnRate = totalExpenses / days`

Edge cases:

- If `days === 0` (should not happen): return `0` or `null` and document.
- If `totalExpenses === 0`: `burnRate === 0`.

### `useDaysUntilBroke()`

Uses **balance** from the same month context as above (income − expenses for selected month).

`daysUntilBroke = balance / burnRate`

Edge cases:

- If `burnRate === 0`: return `null` or `Infinity` — **pick one** and render a friendly message in UI (e.g. “Not applicable” when there are no expenses).
- If `balance <= 0`: show 0 days or a warning state; avoid misleading large positive numbers.

### Net cashflow (optional hook)

If the UI needs “net after debt payments” for the month:

`net = income - expenses - debtPayments`

where `debtPayments` = sum of `monthlyPayment` for all debts (MVP: all debts, not prorated by due date unless specified later).

---

## 12. Charts — Recharts

For **selectedMonth**:

1. **Pie chart:** Expenses aggregated **by category** (only `type === 'expense'`).
2. **Bar chart:** **Income vs expenses** (two bars or grouped) for that month.

Use responsive containers where appropriate. Colors should use the **green and white** palette (section 14).

---

## 13. Smart insights — rule-based

**File:** e.g. `src/utils/generateInsights.ts`

```ts
function generateInsights(
  transactions: Transaction[],
  context: { selectedMonth: string }
): string[];
```

`selectedMonth` is `YYYY-MM` and must be used for month-scoped rules (current vs previous month, expenses vs income for that month).

**Rules (minimum):**

1. **Overspending vs last month:** Compare total expenses in `selectedMonth` to total expenses in the **previous calendar month**; if current > previous, emit a string explaining overspending (include rough delta if useful).
2. **High spending categories:** If any single category exceeds a threshold (e.g. > 40% of monthly expenses, or top category notably higher than second), emit a string.
3. **Expenses > income:** If monthly expenses > monthly income for `selectedMonth`, emit a warning string.

Return an **array of strings** (empty if no rules fire). No ML; deterministic rules only.

---

## 14. UI — minimal, responsive, green + white palette

### Principles

- Clean layout, plenty of whitespace, readable typography.
- **Responsive:** mobile-first; tables or lists stack on small screens.
- **Dashboard cards** for key metrics (income, expenses, balance, optional net/burn/days).

### Theme tokens (Tailwind)

Extend Tailwind with a **green + white** theme. Suggested semantic names (hex values are examples — adjust for contrast):

| Token | Usage |
|-------|--------|
| `primary` / `primary-foreground` | Main actions, active nav, positive accents |
| `primary-muted` | Subtle green backgrounds |
| `background` | Page background (white or off-white) |
| `card` | Card surfaces |
| `foreground` | Primary text (dark green or near-black on light bg) |
| `muted` | Secondary text, borders |
| `destructive` | Delete actions (need not be green; keep accessible) |

**Accessibility:** Text on green backgrounds must meet WCAG contrast; prefer dark text on light green panels or white text on **dark** green buttons, not low-contrast green-on-green.

Use CSS variables in `:root` mapped into `tailwind.config` if preferred.

---

## 15. Development order

1. Project setup (Vite, TS, Tailwind, deps, theme).
2. Router + Query provider + basic layout.
3. Database module (`db.ts`).
4. Query hooks.
5. TanStack Store (UI state).
6. Transactions feature.
7. Dashboard (cards + month selector).
8. Debts feature.
9. Charts (Recharts).
10. Derived hooks (`useBurnRate`, `useDaysUntilBroke`), `generateInsights`, dashboard integration.

---

## 16. Output quality

- Real, working code — no pseudo-code in the shipped app.
- Small, reusable components under `components/` and `features/*/`.
- No duplicate state for persisted entities; hooks for all derived metrics.

---

## 17. Reference links

- Step-by-step implementation prompts: [`prompts/`](../prompts/)
