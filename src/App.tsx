import { useClaimData } from '@/hooks/useClaimData'
import { useClaimStore } from '@/store/claimStore'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ClaimSkeleton } from '@/components/claim/ClaimSkeleton'

function App() {
  const { data, isLoading, isError } = useClaimData()
  const dynamicNodes = useClaimStore((s) => s.dynamicNodes)

  if (isLoading) return <ClaimSkeleton />

  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive font-semibold">Failed to load claim data.</p>
          <p className="text-sm text-muted-foreground mt-1">Please try again later.</p>
        </div>
      </div>
    )
  }

  return <DashboardLayout data={data} dynamicNodes={dynamicNodes} />
}

export default App
