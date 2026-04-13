'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const SENSOR_TYPES = ['air_quality', 'traffic', 'noise', 'temperature'] as const
type SensorType = typeof SENSOR_TYPES[number]

const LABELS: Record<SensorType, string> = {
  air_quality: 'Air Quality',
  traffic: 'Traffic Flow',
  noise: 'Noise Level',
  temperature: 'Temperature',
}

const UNITS: Record<SensorType, string> = {
  air_quality: 'AQI',
  traffic: 'veh/h',
  noise: 'dB',
  temperature: '°C',
}

const MAX_VALUES: Record<SensorType, number> = {
  air_quality: 150,
  traffic: 2000,
  noise: 100,
  temperature: 40,
}

const COLORS: Record<SensorType, string> = {
  air_quality: 'bg-cyan-500',
  traffic: 'bg-amber-500',
  noise: 'bg-purple-500',
  temperature: 'bg-red-500',
}

export function SensorChart() {
  const [readings, setReadings] = useState<Record<SensorType, number>>({
    air_quality: 42,
    traffic: 1240,
    noise: 58,
    temperature: 18,
  })

  // Simulate live updates locally — no backend required
  useEffect(() => {
    const interval = setInterval(() => {
      setReadings((prev) => ({
        air_quality: Math.max(10, Math.min(150, prev.air_quality + (Math.random() - 0.5) * 8)),
        traffic: Math.max(100, Math.min(2000, prev.traffic + (Math.random() - 0.5) * 100)),
        noise: Math.max(30, Math.min(100, prev.noise + (Math.random() - 0.5) * 5)),
        temperature: Math.max(5, Math.min(40, prev.temperature + (Math.random() - 0.5) * 1)),
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Live Sensor Readings</CardTitle>
          <Badge variant="success" className="text-[10px]">Simulated</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {SENSOR_TYPES.map((type) => {
            const pct = Math.round((readings[type] / MAX_VALUES[type]) * 100)
            return (
              <div key={type} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{LABELS[type]}</span>
                  <span className="font-mono text-white">
                    {Math.round(readings[type])} {UNITS[type]}
                  </span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${COLORS[type]}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
