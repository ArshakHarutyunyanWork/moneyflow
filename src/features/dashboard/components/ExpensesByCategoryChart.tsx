import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const COLORS = ['#15803d', '#22c55e', '#4ade80', '#86efac', '#166534', '#14532d']

interface Slice {
  name: string
  value: number
}

interface ExpensesByCategoryChartProps {
  byCategory: Record<string, number>
}

export function ExpensesByCategoryChart({
  byCategory,
}: ExpensesByCategoryChartProps) {
  const data: Slice[] = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value)

  if (data.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-xl border border-dashed border-border bg-card text-sm text-muted">
        No expense categories for this month.
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-foreground">
        Expenses by category
      </h2>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, percent }) =>
                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
              }
            >
              {data.map((_, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={COLORS[i % COLORS.length]}
                  stroke="var(--color-card)"
                />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => v.toFixed(2)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
