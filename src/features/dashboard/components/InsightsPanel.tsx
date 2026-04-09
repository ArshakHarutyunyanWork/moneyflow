interface InsightsPanelProps {
  insights: string[]
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  if (insights.length === 0) return null
  return (
    <section className="rounded-xl border border-border bg-primary-muted/50 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-primary">Insights</h2>
      <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-foreground">
        {insights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  )
}
