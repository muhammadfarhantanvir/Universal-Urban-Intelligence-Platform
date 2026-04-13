'use client'

import { AlertTriangle, Info, CheckCircle, XCircle, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAlertStore, type AlertSeverity } from '@/lib/store'
import { cn } from '@/lib/utils'

const ICONS: Record<AlertSeverity, React.ElementType> = {
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
  success: CheckCircle,
}

const COLORS: Record<AlertSeverity, string> = {
  info: 'text-blue-400',
  warning: 'text-amber-400',
  error: 'text-red-400',
  success: 'text-emerald-400',
}

export function AlertPanel() {
  const { alerts, markRead, clearAll } = useAlertStore()
  const unread = alerts.filter((a) => !a.read)

  if (!unread.length) return null

  return (
    <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {unread.slice(0, 3).map((alert) => {
        const Icon = ICONS[alert.severity]
        return (
          <div
            key={alert.id}
            className="pointer-events-auto bg-gray-900/95 backdrop-blur-sm border border-gray-700 rounded-lg p-3 flex gap-3 shadow-xl"
          >
            <Icon className={cn('h-4 w-4 mt-0.5 shrink-0', COLORS[alert.severity])} />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white">{alert.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{alert.message}</p>
            </div>
            <button
              onClick={() => markRead(alert.id)}
              className="text-gray-500 hover:text-white shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
      {unread.length > 3 && (
        <div className="pointer-events-auto flex justify-between items-center px-1">
          <Badge variant="secondary" className="text-xs">+{unread.length - 3} more</Badge>
          <Button variant="ghost" size="sm" className="text-xs h-6" onClick={clearAll}>
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
