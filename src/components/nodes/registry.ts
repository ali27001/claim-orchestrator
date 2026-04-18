import type { ComponentType } from 'react'
import type { ProcessDetail } from '@/types/claim'
import { TowingServiceNode } from './TowingServiceNode'
import { ClaimNotificationNode } from './ClaimNotificationNode'
import { AppraisalNode } from './AppraisalNode'
import { SubstituteRentalNode } from './SubstituteRentalNode'
import { FileReviewNode } from './FileReviewNode'
import { DeductionReasonNode } from './DeductionReasonNode'
import { PaymentInformationNode } from './PaymentInformationNode'
import { ClosedNode } from './ClosedNode'
import { DefaultNode } from './DefaultNode'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type NodeComponent = ComponentType<{ data: any }>

const nodeRegistry: Record<string, NodeComponent> = {
  'Towing Service': TowingServiceNode,
  'Claim Notification': ClaimNotificationNode,
  Appraisal: AppraisalNode,
  'Substitute Rental Vehicle': SubstituteRentalNode,
  'File Review': FileReviewNode,
  'Deduction Reason': DeductionReasonNode,
  'Payment Information': PaymentInformationNode,
  Closed: ClosedNode,
}

export function getNodeRenderer(title: string): NodeComponent {
  return nodeRegistry[title] ?? DefaultNode
}

export { nodeRegistry }

export type { ProcessDetail }
