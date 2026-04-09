# Step 08 — Debts feature

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md) — sections 9.3, domain `Debt`.  
Prerequisites: Step 04 complete (Query hooks).

## Task

1. **Route `/debts`:** Full UI under `src/features/debts/`:

   - **List** from `useDebtsQuery`: show name, `totalAmount`, `monthlyPayment`, `dueDate`, optional `interestRate`.
   - **Add debt form:** TanStack Form + Zod (fields match `Debt`; validate non-empty name, sensible numeric constraints ≥ 0 for amounts).
   - **Total remaining:** Display sum of all debts’ `totalAmount` (MVP definition per spec).

2. **Next payment** (spec section 9.3):

   - Find debts with valid `dueDate`.
   - Prefer earliest `dueDate` **on or after today** (local date); display that date and the corresponding debt’s `monthlyPayment`.
   - If none on/after today, use **earliest `dueDate` overall** and its `monthlyPayment`.
   - If no debts, show empty state.

3. **Styling:** Match app theme (green/white), responsive.

## Files to create or edit

- `src/routes/debts.tsx`
- `src/features/debts/components/*`
- `src/lib/schemas/debtSchema.ts` or under feature folder

## Acceptance criteria

- [ ] Can add a debt and see it listed after mutation success.
- [ ] Total remaining equals sum of `totalAmount`.
- [ ] Next payment block follows the spec’s tie-breaking rules.
- [ ] No debt list duplicated in `@tanstack/store`.

## Do not

- Add debt edit/delete unless you extend the spec — MVP only requires add + list + aggregates.
