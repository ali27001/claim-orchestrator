import { useState, useRef } from 'react'
import { Upload, CheckCircle2, XCircle, Loader2, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

type AnalysisState = 'idle' | 'analyzing' | 'valid' | 'invalid'

export function DocumentAnalyzer() {
  const [state, setState] = useState<AnalysisState>('idle')
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setFileName(file.name)
    setState('analyzing')
    await new Promise((r) => setTimeout(r, 2000))
    // Simulate: pdf/image = valid, others = invalid
    const valid = /\.(pdf|jpg|jpeg|png)$/i.test(file.name)
    setState(valid ? 'valid' : 'invalid')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const reset = () => {
    setState('idle')
    setFileName(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="mt-3">
      <p className="text-xs font-semibold text-destructive mb-2 flex items-center gap-1">
        <span className="inline-block w-2 h-2 rounded-full bg-destructive" />
        Action Required: Upload Occupational Certificate
      </p>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => state === 'idle' && inputRef.current?.click()}
        className={cn(
          'border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors touch-manipulation',
          state === 'idle' && 'border-border hover:border-primary hover:bg-primary/5',
          state === 'analyzing' && 'border-primary/40 bg-primary/5 cursor-default',
          state === 'valid' && 'border-green-400 bg-green-50 cursor-default',
          state === 'invalid' && 'border-destructive/40 bg-destructive/5 cursor-default'
        )}
      >
        {state === 'idle' && (
          <div className="flex flex-col items-center gap-1.5">
            <Upload className="w-6 h-6 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Drop file here or <span className="text-primary font-medium">browse</span>
            </p>
            <p className="text-xs text-muted-foreground/70">PDF, JPG, PNG accepted</p>
          </div>
        )}

        {state === 'analyzing' && (
          <div className="flex flex-col items-center gap-1.5">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
            <p className="text-sm text-primary font-medium">AI analyzing document...</p>
            {fileName && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {fileName}
              </p>
            )}
          </div>
        )}

        {state === 'valid' && (
          <div className="flex flex-col items-center gap-1.5">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            <p className="text-sm font-medium text-green-700">Certificate validated ✓</p>
            {fileName && <p className="text-xs text-muted-foreground">{fileName}</p>}
            <button
              onClick={(e) => { e.stopPropagation(); reset() }}
              className="text-xs text-muted-foreground underline mt-1"
            >
              Upload different file
            </button>
          </div>
        )}

        {state === 'invalid' && (
          <div className="flex flex-col items-center gap-1.5">
            <XCircle className="w-6 h-6 text-destructive" />
            <p className="text-sm font-medium text-destructive">Document not recognized</p>
            <p className="text-xs text-muted-foreground">Please upload a PDF, JPG, or PNG</p>
            <button
              onClick={(e) => { e.stopPropagation(); reset() }}
              className="text-xs text-primary underline mt-1"
            >
              Try again
            </button>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  )
}
