import { useState } from 'react'
import { ChevronDown, ChevronUp, StickyNote, Paperclip } from 'lucide-react'
import type { ProcessDetail, NodeStatus } from '@/types/claim'
import { getNodeRenderer } from '@/components/nodes/registry'
import { useClaimStore } from '@/store/claimStore'
import { cn } from '@/lib/utils'

const statusConfig: Record<NodeStatus, { label: string; classes: string; dotClass: string }> = {
  Completed: {
    label: 'Completed',
    classes: 'bg-green-100 text-green-700 border-green-300',
    dotClass: 'bg-green-500',
  },
  'Report Completed': {
    label: 'Report Completed',
    classes: 'bg-green-100 text-green-700 border-green-300',
    dotClass: 'bg-green-500',
  },
  'In Progress': {
    label: 'In Progress',
    classes: 'bg-blue-100 text-blue-700 border-blue-300',
    dotClass: 'bg-blue-500 animate-pulse',
  },
  Pending: {
    label: 'Pending',
    classes: 'bg-amber-100 text-amber-700 border-amber-300',
    dotClass: 'bg-amber-400',
  },
}

const dotBorderConfig: Record<NodeStatus, string> = {
  Completed: 'border-green-400 bg-green-50',
  'Report Completed': 'border-green-400 bg-green-50',
  'In Progress': 'border-blue-400 bg-blue-50 ring-4 ring-blue-100',
  Pending: 'border-border bg-background',
}

interface Props {
  data: ProcessDetail
  index: number
  isLast: boolean
}

export function ProcessNode({ data, index, isLast }: Props) {
  const [expanded, setExpanded] = useState(
    data.status === 'In Progress' || data.status === 'Pending'
  )
  const insertNode = useClaimStore((s) => s.insertNode)

  const NodeRenderer = getNodeRenderer(data.title)
  const status = statusConfig[data.status] ?? statusConfig['Pending']
  const dotBorder = dotBorderConfig[data.status] ?? dotBorderConfig['Pending']
  const isActive = data.status === 'In Progress'
  const isActionRequired =
    data.status === 'Pending' &&
    'actionRequired' in data

  return (
    <div className="relative flex gap-3 sm:gap-4">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 w-0.5 bg-border" style={{ height: 'calc(100% + 0px)' }} />
      )}

      {/* Dot */}
      <div className="relative z-10 shrink-0 mt-1">
        <div
          className={cn(
            'w-10 h-10 rounded-full border-2 flex items-center justify-center',
            dotBorder
          )}
        >
          <div className={cn('w-3 h-3 rounded-full', status.dotClass)} />
        </div>
      </div>

      {/* Card */}
      <div
        className={cn(
          'flex-1 mb-4 rounded-xl border bg-card shadow-sm transition-all',
          isActive && 'border-blue-300 shadow-blue-100',
          isActionRequired && 'border-amber-300'
        )}
      >
        {/* Header */}
        <button
          onClick={() => setExpanded((p) => !p)}
          className="w-full flex items-center justify-between p-3 sm:p-4 text-left touch-manipulation"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-sm sm:text-base truncate">{data.title}</span>
            {isActionRequired && (
              <span className="shrink-0 text-xs font-bold text-destructive border border-destructive/30 bg-destructive/10 rounded px-1.5 py-0.5">
                Action Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-2">
            <span
              className={cn(
                'hidden sm:inline-flex items-center gap-1 text-xs font-medium border rounded-full px-2 py-0.5',
                status.classes
              )}
            >
              <span className={cn('w-1.5 h-1.5 rounded-full', status.dotClass)} />
              {status.label}
            </span>
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
        </button>

        {/* Mobile status */}
        <div className="sm:hidden px-3 pb-1 -mt-1">
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs font-medium border rounded-full px-2 py-0.5',
              status.classes
            )}
          >
            <span className={cn('w-1.5 h-1.5 rounded-full', status.dotClass)} />
            {status.label}
          </span>
        </div>

        {/* Body */}
        {expanded && (
          <div className="px-3 pb-3 sm:px-4 sm:pb-4 border-t border-border/50 pt-3">
            <NodeRenderer data={data} />
          </div>
        )}

        {/* Insert actions */}
        <div className="flex gap-2 px-3 pb-3 sm:px-4">
          <button
            onClick={() => insertNode(index, 'note')}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground border border-dashed rounded-md px-2 py-1 hover:border-border transition-colors touch-manipulation"
          >
            <StickyNote className="w-3 h-3" />
            Add Note
          </button>
          <button
            onClick={() => insertNode(index, 'attachment')}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground border border-dashed rounded-md px-2 py-1 hover:border-border transition-colors touch-manipulation"
          >
            <Paperclip className="w-3 h-3" />
            Add Attachment
          </button>
        </div>
      </div>
    </div>
  )
}
