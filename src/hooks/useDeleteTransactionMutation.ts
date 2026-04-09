import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteTransaction } from '../lib/db'
import { transactionsQueryKey } from './queryKeys'

export function useDeleteTransactionMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: transactionsQueryKey })
    },
  })
}
