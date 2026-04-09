import { MonthSelector } from './components/MonthSelector'
import { TransactionFilters } from './components/TransactionFilters'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'

export function TransactionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Transactions</h1>
        <MonthSelector id="transactions-month" />
      </div>
      <TransactionForm />
      <TransactionFilters />
      <TransactionList />
    </div>
  )
}
