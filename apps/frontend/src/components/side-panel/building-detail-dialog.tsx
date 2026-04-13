'use client'

import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'

interface Building {
  id: string
  address: string
  height: number
  yearBuilt: number
  energyClass: string
  owner: string
}

export function BuildingDetailDialog({ building }: { building: Building }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-6 text-xs gap-1 text-gray-400">
          <ExternalLink className="h-3 w-3" />Full details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base">{building.address}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Field label="Building ID" value={building.id} />
            <Field label="Height" value={`${building.height}m`} />
            <Field label="Year Built" value={building.yearBuilt} />
            <Field label="Owner" value={building.owner} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Energy Class</span>
            <Badge>{building.energyClass}</Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Field({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-muted rounded-md p-2.5">
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="text-sm font-medium mt-0.5 truncate">{value}</p>
    </div>
  )
}
