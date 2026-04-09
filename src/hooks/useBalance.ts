import { useMonthlySummary } from './useMonthlySummary'

/** balance = income - expenses for selected month */
export function useBalance(): number {
  const { income, expenses } = useMonthlySummary()
  return income - expenses
}
