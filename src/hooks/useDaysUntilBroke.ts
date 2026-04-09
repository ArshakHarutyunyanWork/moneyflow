import { useBalance } from './useBalance'
import { useBurnRate } from './useBurnRate'

/**
 * daysUntilBroke = balance / burnRate when burnRate > 0; otherwise null (UI: "Not applicable").
 */
export function useDaysUntilBroke(): number | null {
  const balance = useBalance()
  const burnRate = useBurnRate()
  if (burnRate === 0) return null
  return balance / burnRate
}
