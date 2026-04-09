import { useTransactionsQuery } from '../../hooks/useTransactionsQuery'
import { useMonthlySummary } from '../../hooks/useMonthlySummary'
import { useBalance } from '../../hooks/useBalance'
import { useBurnRate } from '../../hooks/useBurnRate'
import { useDaysUntilBroke } from '../../hooks/useDaysUntilBroke'
import { useUiStore } from '../../hooks/useUiStore'
import { generateInsights } from '../../utils/generateInsights'
import { MonthSelector } from '../transactions/components/MonthSelector'
import { ExpensesByCategoryChart } from './components/ExpensesByCategoryChart'
import { IncomeVsExpensesChart } from './components/IncomeVsExpensesChart'
import { InsightsPanel } from './components/InsightsPanel'
import { MetricCards } from './components/MetricCards'
import { RunwayCard } from './components/RunwayCard'

export function DashboardPage() {
  const { data: transactions = [] } = useTransactionsQuery()
  const selectedMonth = useUiStore((s) => s.selectedMonth)
  const { income, expenses, byCategory } = useMonthlySummary()
  const balance = useBalance()
  const burnRate = useBurnRate()
  const daysUntilBroke = useDaysUntilBroke()

  const insights = generateInsights(transactions, { selectedMonth })

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <MonthSelector id="dashboard-month" />
      </div>

      <MetricCards income={income} expenses={expenses} balance={balance} />

      <div className="grid gap-4 lg:grid-cols-2">
        <RunwayCard burnRate={burnRate} daysUntilBroke={daysUntilBroke} />
        <InsightsPanel insights={insights} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ExpensesByCategoryChart byCategory={byCategory} />
        <IncomeVsExpensesChart income={income} expenses={expenses} />
      </div>
    </div>
  )
}
