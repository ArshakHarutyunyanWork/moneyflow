import { setSelectedMonth } from '../../../store/uiStore'
import { useUiStore } from '../../../hooks/useUiStore'

const inputClass =
  'rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

export function MonthSelector({ id = 'month-select' }: { id?: string }) {
  const selectedMonth = useUiStore((s) => s.selectedMonth)
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
      <label className="text-sm font-medium text-foreground" htmlFor={id}>
        Month
      </label>
      <input
        id={id}
        type="month"
        className={inputClass}
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
      />
    </div>
  )
}
