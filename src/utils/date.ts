/** `YYYY-MM` → number of days in that calendar month */
export function daysInMonthKey(monthKey: string): number {
  const [y, m] = monthKey.split('-').map(Number)
  if (!y || !m || m < 1 || m > 12) return 30
  return new Date(y, m, 0).getDate()
}

export function parseLocalDate(isoDate: string): Date {
  const [y, mo, d] = isoDate.split('-').map(Number)
  return new Date(y, mo - 1, d)
}

export function startOfLocalToday(): Date {
  const t = new Date()
  return new Date(t.getFullYear(), t.getMonth(), t.getDate())
}

/** Previous calendar month as `YYYY-MM` */
export function previousMonthKey(monthKey: string): string {
  const [y, m] = monthKey.split('-').map(Number)
  const d = new Date(y, m - 2, 1)
  const yy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${yy}-${mm}`
}
