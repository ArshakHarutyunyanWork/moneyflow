import { useMemo } from 'react'
import {
  setCategoryFilter,
  setTransactionTypeFilter,
} from '../../../store/uiStore'
import type { TransactionTypeFilter } from '../../../store/uiStore'
import { useTransactionsQuery } from '../../../hooks/useTransactionsQuery'
import { useUiStore } from '../../../hooks/useUiStore'

const selectClass =
  'mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 sm:mt-0 sm:max-w-xs'

export function TransactionFilters() {
  const { data: transactions = [] } = useTransactionsQuery()
  const filters = useUiStore((s) => s.filters)

  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const t of transactions) {
      if (t.category) set.add(t.category)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [transactions])

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-primary-muted/40 p-4 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-[140px] flex-1">
        <label className="block text-sm font-medium text-foreground" htmlFor="filter-type">
          Type
        </label>
        <select
          id="filter-type"
          className={selectClass}
          value={filters.type}
          onChange={(e) =>
            setTransactionTypeFilter(e.target.value as TransactionTypeFilter)
          }
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div className="min-w-[160px] flex-1">
        <label
          className="block text-sm font-medium text-foreground"
          htmlFor="filter-category"
        >
          Category
        </label>
        <select
          id="filter-category"
          className={selectClass}
          value={filters.category}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
