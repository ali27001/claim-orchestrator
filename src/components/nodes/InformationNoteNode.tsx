import { useState } from 'react'
import { StickyNote, Trash2 } from 'lucide-react'
import type { DynamicNode } from '@/types/claim'
import { useClaimStore } from '@/store/claimStore'

interface Props {
  node: DynamicNode
}

export function InformationNoteNode({ node }: Props) {
  const [text, setText] = useState(node.content ?? '')
  const removeNode = useClaimStore((s) => s.removeNode)

  return (
    <div className="relative rounded-lg border border-amber-300 bg-amber-50 p-3">
      <div className="flex items-center gap-2 mb-2">
        <StickyNote className="w-4 h-4 text-amber-600" />
        <span className="text-xs font-semibold text-amber-700">Information Note</span>
        <button
          onClick={() => removeNode(node.id)}
          className="ml-auto text-amber-500 hover:text-destructive transition-colors touch-manipulation"
          aria-label="Remove note"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add your note here..."
        rows={2}
        className="w-full text-sm bg-transparent border-none outline-none resize-none text-amber-900 placeholder:text-amber-400"
      />
    </div>
  )
}
