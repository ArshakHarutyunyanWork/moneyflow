import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface IncomeVsExpensesChartProps {
  income: number
  expenses: number
}

export function IncomeVsExpensesChart({
  income,
  expenses,
}: IncomeVsExpensesChartProps) {
  const data = [{ label: 'This month', income, expenses }]

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-foreground">
        Income vs expenses
      </h2>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="label" tick={{ fill: 'var(--color-muted)' }} />
            <YAxis tick={{ fill: 'var(--color-muted)' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" name="Income" fill="#15803d" radius={[4, 4, 0, 0]} />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#86efac"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
