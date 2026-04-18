import mockData from '@/data/mockClaim.json'
import { ClaimDataSchema } from './claimSchema'
import type { ClaimData } from '@/types/claim'

export async function fetchClaimData(): Promise<ClaimData> {
  await new Promise((resolve) => setTimeout(resolve, 800))
  const parsed = ClaimDataSchema.parse(mockData)
  return parsed as unknown as ClaimData
}
