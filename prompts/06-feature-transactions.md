# Step 06 — Transactions feature

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — sections 9.2, 10.  
Prerequisites: Steps 04–05 complete.

## Task

1. **Route UI:** Replace the placeholder on `/transactions` with the real page composed from `src/features/transactions/`:

   - List **all** transactions from `useTransactionsQuery`, filtered client-side by `filters` and `selectedMonth` **as specified below**:
     - **Month:** Show transactions whose `date` falls inside `selectedMonth` (`YYYY-MM`), OR if you prefer “all time” list with month filter optional — the spec’s dashboard uses selected month; **align** the transactions list with the same `selectedMonth` from the store for consistency.
   - **Delete:** Button per row calling `useDeleteTransactionMutation` with optimistic UX optional (not required); must invalidate via hook.

2. **Add form:** TanStack Form + **Zod** schema for:

   - `type` (income | expense), `amount` (> 0), `category` (required), `date` (required), `note` (optional)

   On submit: call `useAddTransactionMutation`. Reset form on success. Show field errors.

3. **Filters UI:** Controls bound to **store** `filters` (type and category). Category filter can be a dropdown populated from **distinct categories** in the current query data (derived in component — not copied to global store as source of truth).

4. **Components:** Split into small pieces under `features/transactions/components/` (e.g. `TransactionList`, `TransactionForm`, `TransactionFilters`).

5. **Styling:** Tailwind, green/white theme, responsive list (stack on mobile).

## Files to create or edit

- `src/routes/transactions.tsx` — compose feature
- `src/features/transactions/components/*`
- `src/lib/schemas/transactionSchema.ts` or `features/transactions/transactionSchema.ts`

## Acceptance criteria

- [ ] Can add a transaction and see it in the list after success.
- [ ] Can delete a transaction and it disappears after success.
- [ ] Filters change which rows are visible (type and/or category).
- [ ] Validation blocks non-positive amount and missing required fields.
- [ ] Query remains the source of truth for the list; store holds only filters + month.

## Do not

- Persist filters to IndexedDB unless explicitly added as a later enhancement.
- Store the transactions array in `@tanstack/store`.
