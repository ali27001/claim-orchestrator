import { CheckCircle2, Calendar } from 'lucide-react'
import type { ClosedDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: ClosedDetail
}

export function ClosedNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm">
        <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
        <div>
          <p className="text-xs text-muted-foreground">Expected Completion</p>
          <p className="font-medium">{data.completionDate}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>Claim will be formally closed after payment is processed.</span>
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
