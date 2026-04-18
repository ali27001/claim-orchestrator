import { Car, Clock } from 'lucide-react'
import type { SubstituteRentalDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: SubstituteRentalDetail
}

export function SubstituteRentalNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <Car className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Vehicle Model</p>
            <p className="font-medium">{data.vehicleModel}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="font-medium">{data.vehicleDuration}</p>
          </div>
        </div>
      </div>
      {data.extraDuration !== '0 days' && (
        <p className="text-xs text-muted-foreground">Extra Duration: {data.extraDuration}</p>
      )}
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
