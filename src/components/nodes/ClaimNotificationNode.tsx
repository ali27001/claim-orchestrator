import { Calendar, AlertTriangle, Building2, Phone } from 'lucide-react'
import type { ClaimNotificationDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: ClaimNotificationDetail
}

export function ClaimNotificationNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Date & Time</p>
            <p className="font-medium">{data.dateTime}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Reason for Damage</p>
            <p className="font-medium">{data.reasonForDamage}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Reporting Party</p>
            <p className="font-medium">{data.reportingParty}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Contact</p>
            <p className="font-medium">{data.contact}</p>
          </div>
        </div>
      </div>
      <div className="text-sm">
        <span className="text-xs text-muted-foreground">Report Type: </span>
        <span className="font-medium">{data.reportType}</span>
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
