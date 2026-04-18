import type { ProcessDetail } from '@/types/claim'
import type { DynamicNode } from '@/types/claim'
import { ProcessNode } from './ProcessNode'
import { InformationNoteNode } from '@/components/nodes/InformationNoteNode'
import { AttachmentNode } from '@/components/nodes/AttachmentNode'

interface Props {
  processDetails: ProcessDetail[]
  dynamicNodes: DynamicNode[]
}

export function ProcessTimeline({ processDetails, dynamicNodes }: Props) {
  const nodesAfterIndex = (index: number) =>
    dynamicNodes.filter((n) => n.insertedAfterIndex === index)

  return (
    <div className="py-2">
      {processDetails.map((detail, index) => (
        <div key={detail.title}>
          <ProcessNode
            data={detail}
            index={index}
            isLast={index === processDetails.length - 1 && nodesAfterIndex(index).length === 0}
          />
          {nodesAfterIndex(index).map((dynNode) => (
            <div key={dynNode.id} className="flex gap-3 sm:gap-4 mb-4 ml-[52px] sm:ml-[56px]">
              <div className="flex-1">
                {dynNode.type === 'note' ? (
                  <InformationNoteNode node={dynNode} />
                ) : (
                  <AttachmentNode node={dynNode} />
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
