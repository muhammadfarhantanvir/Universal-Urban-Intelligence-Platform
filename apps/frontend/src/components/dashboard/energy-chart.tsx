'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Lightweight SVG bar chart — no extra chart library needed
const ENERGY_DATA = [
  { class: 'A+', count: 120, color: '#10b981' },
  { class: 'A', count: 340, color: '#34d399' },
  { class: 'B', count: 580, color: '#6ee7b7' },
  { class: 'C', count: 920, color: '#f59e0b' },
  { class: 'D', count: 760, color: '#fb923c' },
  { class: 'E', count: 430, color: '#f87171' },
  { class: 'F', count: 210, color: '#ef4444' },
  { class: 'G', count: 90, color: '#b91c1c' },
]

const MAX = Math.max(...ENERGY_DATA.map((d) => d.count))

export function EnergyChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Buildings by Energy Class</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2 h-40">
          {ENERGY_DATA.map(({ class: cls, count, color }) => (
            <div key={cls} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] text-muted-foreground">{count}</span>
              <div
                className="w-full rounded-t-sm transition-all"
                style={{ height: `${(count / MAX) * 100}%`, backgroundColor: color }}
              />
              <span className="text-xs font-medium" style={{ color }}>{cls}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
