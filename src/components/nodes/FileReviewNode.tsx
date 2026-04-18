import { Calendar, Clock } from 'lucide-react'
import type { FileReviewDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: FileReviewDetail
}

export function FileReviewNode({ data }: Props) {
  const completionPending = data.reviewCompletionDate.startsWith('dd/')

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Referral Date</p>
            <p className="font-medium">{data.reviewReferralDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Completion Date</p>
            <p className={completionPending ? 'font-medium text-muted-foreground italic' : 'font-medium'}>
              {completionPending ? 'Pending' : data.reviewCompletionDate}
            </p>
          </div>
        </div>
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
