# Step 01 — Project setup

## Context

You are implementing the Personal Finance Tracker MVP. Follow the spec: [docs/personal-finance-mvp-spec.md](../docs/personal-finance-mvp-spec.md).

## Task

1. **Scaffold** a new Vite project with the **React + TypeScript** template (or equivalent: `npm create vite@latest` with React and TS).

2. **Install dependencies:**

   - `@tanstack/react-router`
   - `@tanstack/react-query`
   - `@tanstack/store`
   - `@tanstack/react-form`
   - `zod`
   - `idb`
   - `recharts`
   - Tailwind CSS v4 **or** v3 (pick one; configure per official docs for Vite)

3. **Tailwind:** Configure PostCSS / `tailwind.config` (as required by your Tailwind version) so utility classes work app-wide. Add a minimal `src/index.css` (or equivalent) with Tailwind directives.

4. **Green + white theme:** Extend Tailwind with semantic colors (e.g. `primary`, `background`, `card`, `foreground`, `muted`) using **green** as the primary accent and **white/off-white** backgrounds. Prefer CSS variables in `:root` mapped into Tailwind for easy tweaks. Ensure **accessible contrast** for text on colored surfaces.

5. **Folder skeleton** under `src/` (empty or placeholder files OK):

   - `routes/`, `features/transactions/`, `features/debts/`, `features/dashboard/`, `components/`, `store/`, `lib/`, `hooks/`, `utils/`, `types/`

6. **TypeScript:** Enable `strict` in `tsconfig` if not already.

7. **Entry:** Ensure `main.tsx` (or `main.jsx` migrated to TS) renders the app root.

## Files to create or edit

- `package.json` (dependencies, scripts)
- `vite.config.ts` (baseline; router plugin added in step 02 is acceptable)
- Tailwind config / `postcss.config` / `src/index.css` as required
- `tsconfig.json` / `tsconfig.app.json` as applicable
- `src/main.tsx`, `src/App.tsx` (temporary root OK until step 02)
- Placeholder dirs listed above

## Acceptance criteria

- [ ] `npm run dev` starts without errors.
- [ ] Tailwind classes apply (e.g. a test class on root shows styled output).
- [ ] Theme tokens for green/white exist and at least one component uses `primary` / `background` semantics.
- [ ] `src/` contains all directories from the spec.
- [ ] TypeScript strict mode is on.

## Do not

- Add TanStack Router file routes yet (step 02) unless you prefer doing plugin + empty route tree in one go — if so, still complete Tailwind and deps here first.
- Implement `db.ts` or Query hooks in this step.
