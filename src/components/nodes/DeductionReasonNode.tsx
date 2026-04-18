import type { DeductionReasonDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'
import { DocumentAnalyzer } from '@/components/ai/DocumentAnalyzer'

interface Props {
  data: DeductionReasonDetail
}

export function DeductionReasonNode({ data }: Props) {
  const deductions = [
    { label: 'Occupational Deduction', value: data.occupationalDeduction },
    { label: 'Appreciation Deduction', value: data.appreciationDeduction },
    { label: 'Policy Deductible', value: data.policyDeductible },
    { label: 'Non-Damage Amount', value: data.nonDamageAmount },
  ]

  return (
    <div className="space-y-3">
      <div className="rounded-md bg-muted/50 divide-y divide-border">
        {deductions.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between px-3 py-2 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-semibold tabular-nums">{value}</span>
          </div>
        ))}
      </div>
      <DocumentAnalyzer />
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
