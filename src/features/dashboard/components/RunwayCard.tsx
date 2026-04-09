import { formatCurrency } from '../../../utils/format'

interface RunwayCardProps {
  burnRate: number
  daysUntilBroke: number | null
}

export function RunwayCard({ burnRate, daysUntilBroke }: RunwayCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <p className="text-sm font-medium text-muted">Daily burn (this month)</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
        {formatCurrency(burnRate)}
      </p>
      <p className="mt-4 text-sm font-medium text-muted">Runway</p>
      <p className="mt-1 text-lg font-semibold text-primary">
        {daysUntilBroke === null
          ? 'Not applicable (no expense burn)'
          : `${Math.max(0, Math.floor(daysUntilBroke))} days at this rate`}
      </p>
    </div>
  )
}
