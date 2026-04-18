import { User, CreditCard, Banknote, StickyNote } from 'lucide-react'
import type { PaymentInformationDetail } from '@/types/claim'
import { ExplainWithAI } from '@/components/ai/ExplainWithAI'

interface Props {
  data: PaymentInformationDetail
}

export function PaymentInformationNode({ data }: Props) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Paid To</p>
            <p className="font-medium">{data.paidTo}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Banknote className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Payment Amount</p>
            <p className="font-semibold text-green-700">{data.paymentAmount}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:col-span-2">
          <CreditCard className="w-4 h-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">IBAN</p>
            <p className="font-mono font-medium text-xs tracking-wider">{data.iban}</p>
          </div>
        </div>
        {data.note && (
          <div className="flex items-center gap-2 sm:col-span-2">
            <StickyNote className="w-4 h-4 text-muted-foreground shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Note</p>
              <p className="font-medium">{data.note}</p>
            </div>
          </div>
        )}
      </div>
      <ExplainWithAI nodeTitle={data.title} />
    </div>
  )
}
