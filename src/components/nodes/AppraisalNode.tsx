import { Calendar, User, Phone } from 'lucide-react'
import type { AppraisalDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: AppraisalDetail
}

export function AppraisalNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Assignment Date</p>
            <p className="font-medium">{data.expertAssignmentDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Expert</p>
            <p className="font-medium">{data.expertInfo}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:col-span-2">
          <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Contact</p>
            <p className="font-medium">{data.contact}</p>
          </div>
        </div>
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
