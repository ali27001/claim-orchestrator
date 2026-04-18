import { MapPin, Calendar } from 'lucide-react'
import type { TowingServiceDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: TowingServiceDetail
}

export function TowingServiceNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Pickup Location</p>
            <p className="font-medium">{data.pickupLocation}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Towing Date</p>
            <p className="font-medium">{data.towingDate}</p>
          </div>
        </div>
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
