import { useState } from 'react'
import { Sparkles, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useClaimStore } from '@/store/claimStore'

const explanations: Record<string, string> = {
  'Towing Service':
    'Your vehicle was towed from the reported location to our partner service station. This is the first step in the claim process and ensures your vehicle is secured and assessed safely.',
  'Claim Notification':
    'A formal claim report was submitted on your behalf. The "Agreed Minutes" report type means both parties agreed on the circumstances of the incident, which typically speeds up the process.',
  Appraisal:
    'An independent expert has inspected your vehicle and prepared a detailed damage report. This report determines the repair scope and estimated costs covered by your policy.',
  'Substitute Rental Vehicle':
    'As part of your policy benefits, a substitute vehicle was provided for the duration of repairs. The 15-day rental period covers the estimated repair time.',
  'File Review':
    'Your claim file is currently being reviewed by our claims team. They are verifying all documents, the expert report, and policy details to calculate your final settlement.',
  'Deduction Reason':
    'Certain amounts are deducted from your settlement as per your policy terms: occupational deduction (vehicle age depreciation), appreciation deduction, and your policy deductible. You must upload your Occupational Certificate to proceed.',
  'Payment Information':
    'Once all deductions are applied, the net settlement amount will be transferred to the IBAN on file. "Payment Refunded" indicates the payment is pending final approval.',
  Closed:
    'This step marks the formal closure of your claim file after the payment is processed and all conditions are met.',
}

interface ExplainWithAIProps {
  nodeTitle: string
  className?: string
}

export function ExplainWithAI({ nodeTitle, className }: ExplainWithAIProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { aiExplanations, setAIExplanation } = useClaimStore()

  const explanation = aiExplanations[nodeTitle]

  const handleOpen = async () => {
    if (open) {
      setOpen(false)
      return
    }
    setOpen(true)
    if (!explanation) {
      setLoading(true)
      await new Promise((r) => setTimeout(r, 1200))
      setAIExplanation(nodeTitle, explanations[nodeTitle] ?? 'No explanation available for this step.')
      setLoading(false)
    }
  }

  return (
    <div className={cn('mt-2', className)}>
      <button
        onClick={handleOpen}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors touch-manipulation min-h-[32px] px-2 py-1 rounded-md hover:bg-primary/10"
      >
        <Sparkles className="w-3.5 h-3.5" />
        Explain with AI
      </button>

      {open && (
        <div className="mt-2 p-3 rounded-lg bg-primary/5 border border-primary/20 relative">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analyzing step...</span>
            </div>
          ) : (
            <p className="text-sm text-foreground/80 pr-4 leading-relaxed">{explanation}</p>
          )}
        </div>
      )}
    </div>
  )
}
