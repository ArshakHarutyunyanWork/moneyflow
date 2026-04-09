/**
 * UI-only state. Never store transactions[] or debts[] here — use TanStack Query.
 * In React, read with `useUiStore` from `src/hooks/useUiStore.ts` (the `Store` class
 * is not the same as `@tanstack/react-store`’s atom `useStore` API).
 */
import { Store } from '@tanstack/store'

export type TransactionTypeFilter = 'all' | 'income' | 'expense'

export interface UiState {
  selectedMonth: string
  filters: {
    type: TransactionTypeFilter
    category: string
  }
  ui: {
    compactLists: boolean
  }
}

function currentMonthKey(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

export const uiStore = new Store<UiState>({
  selectedMonth: currentMonthKey(),
  filters: {
    type: 'all',
    category: 'all',
  },
  ui: {
    compactLists: false,
  },
})

export function setSelectedMonth(month: string): void {
  uiStore.setState((s) => ({ ...s, selectedMonth: month }))
}

export function setTransactionTypeFilter(type: TransactionTypeFilter): void {
  uiStore.setState((s) => ({
    ...s,
    filters: { ...s.filters, type },
  }))
}

export function setCategoryFilter(category: string): void {
  uiStore.setState((s) => ({
    ...s,
    filters: { ...s.filters, category },
  }))
}

export function setCompactLists(compact: boolean): void {
  uiStore.setState((s) => ({
    ...s,
    ui: { ...s.ui, compactLists: compact },
  }))
}
