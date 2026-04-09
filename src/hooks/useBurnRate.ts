import { daysInMonthKey } from '../utils/date'
import { useMonthlySummary } from './useMonthlySummary'
import { useUiStore } from './useUiStore'

/** burnRate = totalExpenses / days in selected month */
export function useBurnRate(): number {
  const { expenses } = useMonthlySummary()
  const selectedMonth = useUiStore((s) => s.selectedMonth)
  const days = daysInMonthKey(selectedMonth)
  if (days <= 0) return 0
  if (expenses === 0) return 0
  return expenses / days
}
