# Step 04 — TanStack Query hooks

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — section 6.  
Prerequisites: Step 03 complete (`db.ts` + types).

## Task

Create hooks in **`src/hooks/`** (one file per hook or grouped — stay consistent):

1. **`useTransactionsQuery`**

   - `queryKey: ['transactions']`
   - `queryFn`: call `getTransactions()` from `src/lib/db.ts`

2. **`useAddTransactionMutation`**

   - Mutation fn: `addTransaction`
   - On success: invalidate `['transactions']`

3. **`useDeleteTransactionMutation`**

   - Mutation fn: `deleteTransaction`
   - On success: invalidate `['transactions']`

4. **`useDebtsQuery`**

   - `queryKey: ['debts']`
   - `queryFn`: `getDebts()`

5. **`useAddDebtMutation`**

   - Mutation fn: `addDebt`
   - On success: invalidate `['debts']`

Use `useQuery` / `useMutation` from `@tanstack/react-query`. Export stable `queryKey` constants if helpful (e.g. `export const transactionsQueryKey = ['transactions'] as const`).

## Files to create or edit

- `src/hooks/useTransactionsQuery.ts`
- `src/hooks/useAddTransactionMutation.ts`
- `src/hooks/useDeleteTransactionMutation.ts`
- `src/hooks/useDebtsQuery.ts`
- `src/hooks/useAddDebtMutation.ts`
- Optional: `src/hooks/queryKeys.ts`

## Acceptance criteria

- [ ] All five hooks exist and call into `db.ts` only (not inline IndexedDB).
- [ ] Mutations invalidate the correct keys after success.
- [ ] No domain arrays stored in `@tanstack/store`.

## Do not

- Build full UI pages here (steps 06–08).
- Put business formulas in mutation files — keep mutations thin.
