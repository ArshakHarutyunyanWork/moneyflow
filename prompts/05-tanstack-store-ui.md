# Step 05 — TanStack Store (UI state only)

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — section 7.  
Prerequisites: Step 04 complete.

## Task

1. Create **`src/store/uiStore.ts`** (or split files) using `@tanstack/store` and **`@tanstack/react-store`** `useStore` (or the package’s recommended React integration) for:

   - **`selectedMonth`:** string, format `YYYY-MM`, default = current calendar month in local time.
   - **`filters`:** transaction filters, e.g. `type: 'all' | 'income' | 'expense'` and `category: string` where `'all'` means no category filter.
   - **`ui`:** optional object for UI preferences (e.g. `compactLists: boolean`) — can be minimal for MVP.

2. Expose **small setter actions** (functions) or documented patterns to update the store — avoid scattering raw `store.setState` everywhere if the API allows a cleaner pattern.

3. **Document in a short comment** at top of file: this store must never hold `transactions[]` or `debts[]`.

## Files to create or edit

- `src/store/uiStore.ts` (and optionally `src/store/index.ts` re-exports)

## Acceptance criteria

- [ ] `selectedMonth` and `filters` are readable from React components via hooks.
- [ ] Updating month or filters does not touch React Query cache directly.
- [ ] No transaction/debt list data in the store.

## Do not

- Sync Query data into this store.
- Implement dashboard formulas here (step 10 / 07 as needed).
