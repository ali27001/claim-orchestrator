import { Clock, Hash, Activity } from 'lucide-react'
import type { ClaimData } from '@/types/claim'
import { cn } from '@/lib/utils'

interface Props {
  data: ClaimData
  className?: string
}

export function ClaimHeader({ data, className }: Props) {
  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
          {data.title}
        </p>
        <h1 className="text-2xl font-bold text-foreground">{data.currentStatus}</h1>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
            <Hash className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">File Number</p>
            <p className="font-bold text-lg font-mono tracking-wider">{data.fileNo}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-100">
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Estimated Remaining</p>
            <p className="font-bold text-amber-700">{data.estimatedRemainingTime}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-200">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-100">
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Current Status</p>
            <p className="font-semibold text-blue-700">{data.currentStatus}</p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block">
        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          Track your claim progress below. Steps marked{' '}
          <span className="font-semibold text-amber-600">In Progress</span> show the current
          stage. Steps marked{' '}
          <span className="font-semibold text-destructive">Pending</span> require your attention.
        </p>
      </div>
    </div>
  )
}
