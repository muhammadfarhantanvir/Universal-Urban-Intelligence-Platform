'use client'

import { useState, useRef } from 'react'
import { Search, X, MapPin } from 'lucide-react'
import { useLazyQuery } from '@apollo/client'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useUrbanStore } from '@/lib/store'
import { SEARCH_BUILDINGS } from '@/lib/graphql/queries'
import { cn } from '@/lib/utils'

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { setSelectedBuilding } = useUrbanStore()

  const [search, { data, loading }] = useLazyQuery(SEARCH_BUILDINGS)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQuery(val)
    if (val.length > 2) {
      search({ variables: { query: val, limit: 6 } })
      setOpen(true)
    } else {
      setOpen(false)
    }
  }

  const handleSelect = (id: string) => {
    setSelectedBuilding(id)
    setQuery('')
    setOpen(false)
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
        <Input
          ref={inputRef}
          value={query}
          onChange={handleChange}
          placeholder="Search buildings, addresses..."
          className="pl-9 pr-8 h-8 text-xs bg-gray-800 border-gray-600"
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false) }} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute top-full mt-1 w-full bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden z-50">
          {loading ? (
            <div className="p-2 space-y-2">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-8 w-full" />)}
            </div>
          ) : data?.searchBuildings?.length ? (
            data.searchBuildings.map((b: any) => (
              <button
                key={b.id}
                onClick={() => handleSelect(b.id)}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 transition-colors text-left"
              >
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="flex-1 truncate">{b.address}</span>
                <span className="text-gray-500">{b.energyClass}</span>
              </button>
            ))
          ) : (
            <p className="text-xs text-gray-500 p-3">No results found</p>
          )}
        </div>
      )}
    </div>
  )
}
