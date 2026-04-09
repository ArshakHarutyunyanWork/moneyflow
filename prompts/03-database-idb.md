# Step 03 — Database layer (IndexedDB + idb)

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — sections 4–5.  
Prerequisites: Steps 01–02 complete.

## Task

1. **Types:** Define `Transaction`, `Debt`, and related unions in `src/types/` (e.g. `src/types/index.ts`) exactly as the spec describes.

2. **`src/lib/db.ts`:** Use `idb` to:

   - Open a versioned database with object stores for transactions and debts.
   - Implement **async** functions:
     - `getTransactions(): Promise<Transaction[]>`
     - `addTransaction(transaction: Transaction): Promise<void>` (or return id if you generate inside DB — be consistent)
     - `deleteTransaction(id: string): Promise<void>`
     - `getDebts(): Promise<Debt[]>`
     - `addDebt(debt: Debt): Promise<void>`

3. **IDs:** Generate `id` with `crypto.randomUUID()` (or equivalent) when adding if the caller omits id — document in a one-line comment.

4. **No React** inside `db.ts` — pure module.

## Files to create or edit

- `src/types/index.ts` (or `transaction.ts`, `debt.ts` + barrel export)
- `src/lib/db.ts`

## Acceptance criteria

- [ ] All five functions exist and are `async`.
- [ ] Data persists across reloads in the same browser origin.
- [ ] TypeScript types match the spec for `Transaction` and `Debt`.
- [ ] No TanStack Query in this file.

## Do not

- Add Query hooks here (step 04).
- Duplicate types in multiple conflicting shapes.
