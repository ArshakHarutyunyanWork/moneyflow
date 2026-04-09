import { formatCurrency } from '../../../utils/format'

interface MetricCardsProps {
  income: number
  expenses: number
  balance: number
}

export function MetricCards({ income, expenses, balance }: MetricCardsProps) {
  const items = [
    { label: 'Income', value: income, tone: 'text-primary' },
    { label: 'Expenses', value: expenses, tone: 'text-foreground' },
    {
      label: 'Balance',
      value: balance,
      tone: balance >= 0 ? 'text-primary' : 'text-destructive',
    },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((m) => (
        <div
          key={m.label}
          className="rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-muted">{m.label}</p>
          <p className={`mt-2 text-2xl font-semibold tabular-nums ${m.tone}`}>
            {formatCurrency(m.value)}
          </p>
        </div>
      ))}
    </div>
  )
}
