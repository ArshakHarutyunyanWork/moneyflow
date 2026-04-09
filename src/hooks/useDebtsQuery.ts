import { useQuery } from '@tanstack/react-query'
import { getDebts } from '../lib/db'
import { debtsQueryKey } from './queryKeys'

export function useDebtsQuery() {
  return useQuery({
    queryKey: debtsQueryKey,
    queryFn: getDebts,
  })
}
