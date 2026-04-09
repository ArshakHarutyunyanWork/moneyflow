import { useDebtsQuery } from '../../hooks/useDebtsQuery'
import { DebtForm } from './components/DebtForm'
import { DebtList } from './components/DebtList'
import { DebtSummary } from './components/DebtSummary'

export function DebtsPage() {
  const { data: debts = [] } = useDebtsQuery()

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-foreground">Debts</h1>
      <DebtSummary debts={debts} />
      <DebtForm />
      <DebtList />
    </div>
  )
}
