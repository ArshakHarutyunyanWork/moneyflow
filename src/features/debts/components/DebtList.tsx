import { useDebtsQuery } from '../../../hooks/useDebtsQuery'
import { formatCurrency } from '../../../utils/format'

export function DebtList() {
  const { data: debts = [], isLoading } = useDebtsQuery()

  if (isLoading) {
    return (
      <p className="text-muted" role="status">
        Loading debts…
      </p>
    )
  }

  if (debts.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-card p-6 text-center text-muted">
        No debts yet.
      </p>
    )
  }

  const sorted = [...debts].sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="border-b border-border bg-primary-muted/50 text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium text-right">Total</th>
            <th className="px-4 py-3 font-medium text-right">Monthly</th>
            <th className="px-4 py-3 font-medium">Due</th>
            <th className="px-4 py-3 font-medium text-right">APR %</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {sorted.map((d) => (
            <tr key={d.id} className="hover:bg-primary-muted/20">
              <td className="px-4 py-3 font-medium">{d.name}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatCurrency(d.totalAmount)}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {formatCurrency(d.monthlyPayment)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{d.dueDate}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {d.interestRate != null ? `${d.interestRate}%` : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
