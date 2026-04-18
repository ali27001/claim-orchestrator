import { useState, useRef } from 'react'
import { Paperclip, Trash2, Upload } from 'lucide-react'
import type { DynamicNode } from '@/types/claim'
import { useClaimStore } from '@/store/claimStore'

interface Props {
  node: DynamicNode
}

export function AttachmentNode({ node }: Props) {
  const [fileName, setFileName] = useState<string | null>(node.fileName ?? null)
  const inputRef = useRef<HTMLInputElement>(null)
  const removeNode = useClaimStore((s) => s.removeNode)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setFileName(file.name)
  }

  return (
    <div className="relative rounded-lg border border-blue-300 bg-blue-50 p-3">
      <div className="flex items-center gap-2 mb-2">
        <Paperclip className="w-4 h-4 text-blue-600" />
        <span className="text-xs font-semibold text-blue-700">Additional Attachment</span>
        <button
          onClick={() => removeNode(node.id)}
          className="ml-auto text-blue-400 hover:text-destructive transition-colors touch-manipulation"
          aria-label="Remove attachment"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {fileName ? (
        <div className="flex items-center gap-2 text-sm">
          <Paperclip className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-blue-800 font-medium truncate">{fileName}</span>
          <button
            onClick={() => { setFileName(null); if (inputRef.current) inputRef.current.value = '' }}
            className="text-xs text-blue-500 underline ml-auto shrink-0"
          >
            Change
          </button>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 transition-colors touch-manipulation"
        >
          <Upload className="w-4 h-4" />
          Click to attach file
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  )
}
