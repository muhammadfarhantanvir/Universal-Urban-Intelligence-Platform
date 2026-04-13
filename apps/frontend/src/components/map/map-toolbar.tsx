'use client'

import { Layers, Thermometer, Car, Volume2, Wind } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMapLayersStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const LAYERS = [
  { id: 'buildings', label: '3D Buildings', icon: Layers, color: 'text-blue-400' },
  { id: 'traffic', label: 'Traffic', icon: Car, color: 'text-amber-400' },
  { id: 'airQuality', label: 'Air Quality', icon: Wind, color: 'text-cyan-400' },
  { id: 'noise', label: 'Noise', icon: Volume2, color: 'text-purple-400' },
  { id: 'temperature', label: 'Temperature', icon: Thermometer, color: 'text-red-400' },
] as const

export function MapToolbar() {
  const { activeLayers, toggleLayer } = useMapLayersStore()

  return (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2">
      <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-lg p-2 flex flex-col gap-1">
        <p className="text-xs text-gray-400 px-2 py-1 font-medium uppercase tracking-wider">Layers</p>
        {LAYERS.map(({ id, label, icon: Icon, color }) => {
          const active = activeLayers.includes(id)
          return (
            <Button
              key={id}
              variant="ghost"
              size="sm"
              onClick={() => toggleLayer(id)}
              className={cn('justify-start gap-2 text-xs', active ? 'bg-gray-700 text-white' : 'text-gray-400')}
            >
              <Icon className={cn('h-3.5 w-3.5', active ? color : '')} />
              {label}
              {active && <Badge variant="secondary" className="ml-auto text-[10px] h-4 px-1">ON</Badge>}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
