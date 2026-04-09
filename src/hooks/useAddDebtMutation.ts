import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Debt } from '../types'
import { addDebt } from '../lib/db'
import { debtsQueryKey } from './queryKeys'

export function useAddDebtMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: Omit<Debt, 'id'> & { id?: string }) => addDebt(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: debtsQueryKey })
    },
  })
}
