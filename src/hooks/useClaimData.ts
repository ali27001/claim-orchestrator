import { useQuery } from '@tanstack/react-query'
import { fetchClaimData } from '@/api/claimApi'

export function useClaimData() {
  return useQuery({
    queryKey: ['claim'],
    queryFn: fetchClaimData,
    staleTime: 30_000,
  })
}
