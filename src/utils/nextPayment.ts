import type { Debt } from '../types'
import { parseLocalDate, startOfLocalToday } from './date'

export interface NextPaymentInfo {
  dueDate: string
  monthlyPayment: number
  name: string
}

/**
 * Earliest due on/after today; if none, earliest overall (spec).
 */
export function getNextPayment(debts: Debt[]): NextPaymentInfo | null {
  if (debts.length === 0) return null
  const today = startOfLocalToday().getTime()
  const sorted = [...debts].sort(
    (a, b) => parseLocalDate(a.dueDate).getTime() - parseLocalDate(b.dueDate).getTime(),
  )
  const upcoming = sorted.filter((d) => parseLocalDate(d.dueDate).getTime() >= today)
  const pick = upcoming[0] ?? sorted[0]
  if (!pick) return null
  return {
    dueDate: pick.dueDate,
    monthlyPayment: pick.monthlyPayment,
    name: pick.name,
  }
}
