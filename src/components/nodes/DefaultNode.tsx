import type { ProcessDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: ProcessDetail
}

export function DefaultNode({ data }: Props) {
  const extra = Object.entries(data).filter(([k]) => k !== 'title' && k !== 'status')

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        {extra.map(([key, value]) => (
          <div key={key}>
            <p className="text-xs text-muted-foreground capitalize">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </p>
            <p className="font-medium">{String(value)}</p>
          </div>
        ))}
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
