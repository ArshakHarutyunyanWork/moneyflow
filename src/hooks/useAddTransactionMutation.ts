import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Transaction } from '../types'
import { addTransaction } from '../lib/db'
import { transactionsQueryKey } from './queryKeys'

export function useAddTransactionMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: Omit<Transaction, 'id'> & { id?: string }) =>
      addTransaction(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: transactionsQueryKey })
    },
  })
}
