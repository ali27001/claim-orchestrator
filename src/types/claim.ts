export type NodeStatus = 'Completed' | 'Report Completed' | 'In Progress' | 'Pending'

export type DynamicNodeType = 'note' | 'attachment'

export interface BaseProcessDetail {
  title: string
  status: NodeStatus
}

export interface TowingServiceDetail extends BaseProcessDetail {
  title: 'Towing Service'
  pickupLocation: string
  towingDate: string
}

export interface ClaimNotificationDetail extends BaseProcessDetail {
  title: 'Claim Notification'
  dateTime: string
  reportType: string
  reasonForDamage: string
  reportingParty: string
  contact: string
}

export interface AppraisalDetail extends BaseProcessDetail {
  title: 'Appraisal'
  expertAssignmentDate: string
  expertInfo: string
  contact: string
}

export interface SubstituteRentalDetail extends BaseProcessDetail {
  title: 'Substitute Rental Vehicle'
  vehicleDuration: string
  vehicleModel: string
  extraDuration: string
}

export interface FileReviewDetail extends BaseProcessDetail {
  title: 'File Review'
  reviewReferralDate: string
  reviewCompletionDate: string
}

export interface DeductionReasonDetail extends BaseProcessDetail {
  title: 'Deduction Reason'
  actionRequired: string
  occupationalDeduction: string
  appreciationDeduction: string
  policyDeductible: string
  nonDamageAmount: string
}

export interface PaymentInformationDetail extends BaseProcessDetail {
  title: 'Payment Information'
  paidTo: string
  iban: string
  paymentAmount: string
  note: string
}

export interface ClosedDetail extends BaseProcessDetail {
  title: 'Closed'
  completionDate: string
}

export type ProcessDetail =
  | TowingServiceDetail
  | ClaimNotificationDetail
  | AppraisalDetail
  | SubstituteRentalDetail
  | FileReviewDetail
  | DeductionReasonDetail
  | PaymentInformationDetail
  | ClosedDetail

export interface ClaimData {
  title: string
  fileNo: string
  estimatedRemainingTime: string
  currentStatus: string
  processDetails: ProcessDetail[]
}

export interface DynamicNode {
  id: string
  type: DynamicNodeType
  insertedAfterIndex: number
  content?: string
  fileName?: string
  analysisResult?: 'valid' | 'invalid' | null
}
