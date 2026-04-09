import type { Transaction } from '../types'
import { previousMonthKey } from './date'

export interface InsightsContext {
  selectedMonth: string
}

function monthExpenses(transactions: Transaction[], monthKey: string): number {
  return transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(monthKey))
    .reduce((s, t) => s + t.amount, 0)
}

function monthIncome(transactions: Transaction[], monthKey: string): number {
  return transactions
    .filter((t) => t.type === 'income' && t.date.startsWith(monthKey))
    .reduce((s, t) => s + t.amount, 0)
}

/**
 * Rule-based insights for the selected month. Deterministic strings only.
 */
export function generateInsights(
  transactions: Transaction[],
  context: InsightsContext,
): string[] {
  const { selectedMonth } = context
  const insights: string[] = []

  const curExp = monthExpenses(transactions, selectedMonth)
  const prevKey = previousMonthKey(selectedMonth)
  const prevExp = monthExpenses(transactions, prevKey)

  if (prevExp > 0 && curExp > prevExp) {
    const delta = curExp - prevExp
    insights.push(
      `You spent ${formatUsd(delta)} more this month than last month (${formatUsd(curExp)} vs ${formatUsd(prevExp)}).`,
    )
  }

  const byCat: Record<string, number> = {}
  for (const t of transactions) {
    if (t.type === 'expense' && t.date.startsWith(selectedMonth)) {
      byCat[t.category] = (byCat[t.category] ?? 0) + t.amount
    }
  }
  const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1])
  if (curExp > 0 && entries.length > 0) {
    const [top, amount] = entries[0]!
    const ratio = amount / curExp
    if (ratio >= 0.4) {
      insights.push(
        `"${top}" is a large share of spending this month (${Math.round(ratio * 100)}% of expenses).`,
      )
    } else if (entries.length >= 2) {
      const second = entries[1]![1]
      if (second > 0 && amount / second >= 1.75) {
        insights.push(
          `Spending in "${top}" is much higher than your next category — consider reviewing it.`,
        )
      }
    }
  }

  const inc = monthIncome(transactions, selectedMonth)
  if (curExp > inc && inc >= 0) {
    insights.push(
      `Expenses (${formatUsd(curExp)}) exceed income (${formatUsd(inc)}) for this month.`,
    )
  }

  return insights
}

function formatUsd(n: number): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}
