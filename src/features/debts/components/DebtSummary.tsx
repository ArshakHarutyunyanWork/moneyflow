import { formatCurrency } from '../../../utils/format'
import { getNextPayment } from '../../../utils/nextPayment'
import type { Debt } from '../../../types'

interface DebtSummaryProps {
  debts: Debt[]
}

export function DebtSummary({ debts }: DebtSummaryProps) {
  const totalRemaining = debts.reduce((s, d) => s + d.totalAmount, 0)
  const next = getNextPayment(debts)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Total remaining</p>
        <p className="mt-2 text-2xl font-semibold tabular-nums text-primary">
          {formatCurrency(totalRemaining)}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Next payment</p>
        {next ? (
          <>
            <p className="mt-2 text-lg font-semibold text-foreground">
              {formatCurrency(next.monthlyPayment)}
            </p>
            <p className="mt-1 text-sm text-muted">
              Due {next.dueDate} · {next.name}
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">Add a debt to see schedule.</p>
        )}
      </div>
    </div>
  )
}
