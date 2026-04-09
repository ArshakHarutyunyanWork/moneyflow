import { useMemo } from 'react'
import type { Transaction } from '../types'
import { useTransactionsQuery } from './useTransactionsQuery'
import { useUiStore } from './useUiStore'

export interface MonthlySummary {
  income: number
  expenses: number
  byCategory: Record<string, number>
  transactionsInMonth: Transaction[]
}

export function useMonthlySummary(): MonthlySummary {
  const { data: transactions = [] } = useTransactionsQuery()
  const selectedMonth = useUiStore((s) => s.selectedMonth)

  return useMemo(() => {
    const transactionsInMonth = transactions.filter((t) =>
      t.date.startsWith(selectedMonth),
    )
    let income = 0
    let expenses = 0
    const byCategory: Record<string, number> = {}
    for (const t of transactionsInMonth) {
      if (t.type === 'income') income += t.amount
      else {
        expenses += t.amount
        byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount
      }
    }
    return { income, expenses, byCategory, transactionsInMonth }
  }, [transactions, selectedMonth])
}
