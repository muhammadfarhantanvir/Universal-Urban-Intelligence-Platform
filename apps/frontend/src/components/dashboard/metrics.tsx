'use client'

import { useQuery } from '@apollo/client'
import { Building2, AlertTriangle, Activity, Database } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { GET_DASHBOARD_METRICS } from '@/lib/graphql/queries'

const METRIC_CARDS = [
  { key: 'totalBuildings', label: 'Total Buildings', icon: Building2, color: 'text-blue-400', fallback: '—' },
  { key: 'sensorCount', label: 'Active Sensors', icon: Activity, color: 'text-emerald-400', fallback: '—' },
  { key: 'activeAlerts', label: 'Active Alerts', icon: AlertTriangle, color: 'text-amber-400', fallback: '0' },
  { key: 'processingJobs', label: 'Processing Jobs', icon: Database, color: 'text-purple-400', fallback: '0' },
]

export function DashboardMetrics() {
  const { data, loading, error } = useQuery(GET_DASHBOARD_METRICS)

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}
      </div>
    )
  }

  const metrics = data?.dashboardMetrics ?? {}

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {error && (
        <p className="col-span-4 text-xs text-amber-400">
          Backend offline — showing placeholder data
        </p>
      )}
      {METRIC_CARDS.map(({ key, label, icon: Icon, color, fallback }) => (
        <Card key={key}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">{label}</p>
              <Icon className={`h-4 w-4 ${color}`} />
            </div>
            <p className="text-2xl font-bold text-white">
              {metrics[key] ?? fallback}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
