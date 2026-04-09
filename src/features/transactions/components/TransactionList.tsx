import { useMemo } from 'react'
import { useTransactionsQuery } from '../../../hooks/useTransactionsQuery'
import { useDeleteTransactionMutation } from '../../../hooks/useDeleteTransactionMutation'
import { useUiStore } from '../../../hooks/useUiStore'
import { formatCurrency } from '../../../utils/format'

export function TransactionList() {
  const { data: transactions = [], isLoading } = useTransactionsQuery()
  const selectedMonth = useUiStore((s) => s.selectedMonth)
  const filters = useUiStore((s) => s.filters)
  const deleteMutation = useDeleteTransactionMutation()

  const rows = useMemo(() => {
    return transactions
      .filter((t) => t.date.startsWith(selectedMonth))
      .filter((t) => filters.type === 'all' || t.type === filters.type)
      .filter(
        (t) => filters.category === 'all' || t.category === filters.category,
      )
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  }, [transactions, selectedMonth, filters])

  if (isLoading) {
    return (
      <p className="text-muted" role="status">
        Loading transactions…
      </p>
    )
  }

  if (rows.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-muted">
        No transactions for this month with the current filters.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="border-b border-border bg-primary-muted/50 text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="px-4 py-3 font-medium">Note</th>
            <th className="px-4 py-3 font-medium" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((t) => (
            <tr key={t.id} className="hover:bg-primary-muted/20">
              <td className="px-4 py-3 whitespace-nowrap">{t.date}</td>
              <td className="px-4 py-3 capitalize">{t.type}</td>
              <td className="px-4 py-3">{t.category}</td>
              <td
                className={`px-4 py-3 text-right font-medium tabular-nums ${
                  t.type === 'income' ? 'text-primary' : 'text-foreground'
                }`}
              >
                {t.type === 'expense' ? '−' : '+'}
                {formatCurrency(t.amount)}
              </td>
              <td className="max-w-[200px] truncate px-4 py-3 text-muted">
                {t.note ?? '—'}
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  className="rounded-md border border-destructive/40 px-2 py-1 text-xs font-medium text-destructive transition hover:bg-destructive hover:text-destructive-foreground disabled:opacity-50"
                  disabled={deleteMutation.isPending}
                  onClick={() => deleteMutation.mutate(t.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
