import { useQuery } from '@tanstack/react-query'
import { getTransactions } from '../lib/db'
import { transactionsQueryKey } from './queryKeys'

export function useTransactionsQuery() {
  return useQuery({
    queryKey: transactionsQueryKey,
    queryFn: getTransactions,
  })
}
