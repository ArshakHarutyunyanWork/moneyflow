# Step 02 — TanStack Router, Query, layout

## Context

Spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md).  
Prerequisites: Step 01 complete.

## Task

1. **TanStack Router (file-based):** Add `@tanstack/router-plugin/vite` to `vite.config.ts`. Configure the router with a **root route** and three child routes:

   - `/` → Dashboard
   - `/transactions` → Transactions
   - `/debts` → Debts

   Use the official TanStack Router + Vite file-routing convention (`src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/transactions.tsx`, `src/routes/debts.tsx`, or equivalent generated structure). Export `Route` types and wire `createRouter` + `RouterProvider`.

2. **React Query:** Wrap the app (inside the router provider or as sibling per docs) with `QueryClientProvider` and a sensible default `QueryClient` (e.g. `staleTime` optional for local-only data).

3. **Layout:** In the root route, add a **minimal shell**:

   - App title or logo area
   - **Nav links** to Dashboard, Transactions, Debts
   - `<Outlet />` for child routes
   - Responsive container (max-width, padding) using Tailwind and your green/white theme

4. **Placeholder pages:** Each route renders a simple heading + one line of placeholder text (real components; no lorem-only dead ends).

## Files to create or edit

- `vite.config.ts` — router plugin
- `src/main.tsx` — mount `RouterProvider` with created router (or pattern from TanStack Router quick start)
- `src/routes/__root.tsx`
- `src/routes/index.tsx` (Dashboard)
- `src/routes/transactions.tsx`
- `src/routes/debts.tsx`
- `src/routeTree.gen.ts` or equivalent if the CLI/plugin generates it
- `src/components/` — optional `AppShell`, `NavBar`, etc.

## Acceptance criteria

- [ ] Navigating to `/`, `/transactions`, and `/debts` works (client-side).
- [ ] Layout wraps all three pages consistently.
- [ ] `QueryClientProvider` wraps the tree that contains route components.
- [ ] No IndexedDB or business logic yet — only shell + placeholders.

## Do not

- Implement `db.ts` or queries yet (step 03–04).
- Store transactions/debts in `@tanstack/store`.
