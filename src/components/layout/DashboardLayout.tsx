import { Shield } from 'lucide-react'
import type { ClaimData } from '@/types/claim'
import type { DynamicNode } from '@/types/claim'
import { ClaimHeader } from '@/components/claim/ClaimHeader'
import { ProcessTimeline } from '@/components/claim/ProcessTimeline'

interface Props {
  data: ClaimData
  dynamicNodes: DynamicNode[]
}

export function DashboardLayout({ data, dynamicNodes }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-background to-blue-50/30">
      {/* Top nav bar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-semibold text-sm">Claim Orchestrator</span>
          <span className="ml-auto text-xs text-muted-foreground font-mono">
            #{data.fileNo}
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Mobile: ClaimHeader stacked on top */}
        <div className="lg:hidden mb-6">
          <ClaimHeader data={data} />
        </div>

        {/* Desktop: grid with sticky sidebar */}
        <div className="lg:grid lg:grid-cols-[320px_1fr] lg:gap-8 lg:items-start">
          {/* Sticky sidebar (desktop only) */}
          <aside className="hidden lg:block lg:sticky lg:top-20">
            <div className="rounded-2xl border border-border bg-card shadow-sm p-5">
              <ClaimHeader data={data} />
            </div>
          </aside>

          {/* Timeline */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Process Steps</h2>
              <span className="text-xs text-muted-foreground">
                {data.processDetails.length} steps
              </span>
            </div>
            <ProcessTimeline
              processDetails={data.processDetails}
              dynamicNodes={dynamicNodes}
            />
          </section>
        </div>
      </main>
    </div>
  )
}
