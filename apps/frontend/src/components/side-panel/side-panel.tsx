'use client'

import { useQuery } from '@apollo/client'
import { X, Building2, Zap, Calendar, User } from 'lucide-react'
import { useUrbanStore } from '@/lib/store'
import { GET_BUILDING_DETAILS } from '@/lib/graphql/queries'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BuildingDetailDialog } from './building-detail-dialog'

const ENERGY_COLORS: Record<string, string> = {
  'A+': 'success', 'A': 'success', 'B': 'secondary', 'C': 'secondary',
  'D': 'warning', 'E': 'warning', 'F': 'destructive', 'G': 'destructive',
}

export function SidePanel() {
  const { selectedBuildingId, setSelectedBuilding } = useUrbanStore()

  const { data, loading } = useQuery(GET_BUILDING_DETAILS, {
    variables: { id: selectedBuildingId },
    skip: !selectedBuildingId,
  })

  if (!selectedBuildingId) return null

  return (
    <aside className="absolute right-0 top-14 h-[calc(100%-3.5rem)] w-80 lg:w-96 bg-gray-900/95 backdrop-blur-sm border-l border-gray-700 flex flex-col overflow-hidden z-10">
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-white">Building Details</span>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400" onClick={() => setSelectedBuilding(null)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {loading ? <SidePanelSkeleton /> : data?.building ? <BuildingInfo building={data.building} /> : null}
      </div>
    </aside>
  )
}

function BuildingInfo({ building }: { building: any }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-white leading-tight">{building.address}</h2>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant={ENERGY_COLORS[building.energyClass] as any ?? 'secondary'}>
            Energy {building.energyClass}
          </Badge>
          <BuildingDetailDialog building={building} />
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="w-full">
          <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
          <TabsTrigger value="history" className="flex-1 text-xs">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-2 gap-2 mt-2">
            <StatCard icon={Building2} label="Height" value={`${building.height}m`} />
            <StatCard icon={Calendar} label="Year Built" value={building.yearBuilt} />
            <StatCard icon={Zap} label="Energy Class" value={building.energyClass} />
            <StatCard icon={User} label="Owner" value={building.owner} />
          </div>
        </TabsContent>

        <TabsContent value="history">
          <p className="text-xs text-gray-500 mt-4 text-center">Historical data coming soon</p>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number }) {
  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <Icon className="h-3 w-3 text-primary" />
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</p>
        </div>
        <p className="text-sm font-semibold text-white truncate">{value}</p>
      </CardContent>
    </Card>
  )
}

function SidePanelSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/3" />
      <div className="grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-16 w-full" />)}
      </div>
    </div>
  )
}
