export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  category: string
  date: string
  note?: string
}

export interface Debt {
  id: string
  name: string
  totalAmount: number
  monthlyPayment: number
  dueDate: string
  interestRate?: number
}
