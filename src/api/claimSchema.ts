import { z } from 'zod'

const BaseProcessDetailSchema = z.object({
  title: z.string(),
  status: z.enum(['Completed', 'Report Completed', 'In Progress', 'Pending']),
})

export const ProcessDetailSchema = BaseProcessDetailSchema.and(
  z.record(z.string(), z.unknown())
)

export const ClaimDataSchema = z.object({
  title: z.string(),
  fileNo: z.string(),
  estimatedRemainingTime: z.string(),
  currentStatus: z.string(),
  processDetails: z.array(ProcessDetailSchema),
})

export type ClaimDataParsed = z.infer<typeof ClaimDataSchema>
