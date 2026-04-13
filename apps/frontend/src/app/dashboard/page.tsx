import { Suspense } from 'react'
import { DashboardMetrics } from '@/components/dashboard/metrics'
import { EnergyChart } from '@/components/dashboard/energy-chart'
import { SensorChart } from '@/components/dashboard/sensor-chart'
import { Skeleton } from '@/components/ui/skeleton'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background pt-14 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-white">City Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time urban intelligence overview</p>
        </div>

        <Suspense fallback={<div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[1,2,3,4].map(i => <Skeleton key={i} className="h-24" />)}</div>}>
          <DashboardMetrics />
        </Suspense>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Suspense fallback={<Skeleton className="h-64" />}>
            <EnergyChart />
          </Suspense>
          <Suspense fallback={<Skeleton className="h-64" />}>
            <SensorChart />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
