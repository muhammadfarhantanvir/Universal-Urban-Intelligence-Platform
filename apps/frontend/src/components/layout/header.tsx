'use client'

import { Bell, Settings, LogOut, User, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useAuthStore, useAlertStore } from '@/lib/store'
import { SearchBar } from '@/components/search/search-bar'
import Link from 'next/link'

export function Header() {
  const { user, role, logout } = useAuthStore()
  const { alerts } = useAlertStore()
  const unread = alerts.filter((a) => !a.read).length

  return (
    <header className="fixed top-0 left-0 right-0 z-20 h-14 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 flex items-center px-4 gap-4">
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
          <span className="text-primary text-xs font-bold">UU</span>
        </div>
        <span className="text-sm font-semibold text-white hidden sm:block">Urban Intel</span>
      </Link>

      <nav className="hidden md:flex items-center gap-1 ml-2">
        <Link href="/" className="text-xs text-gray-400 hover:text-white px-3 py-1.5 rounded-md hover:bg-gray-800 transition-colors">Map</Link>
        <Link href="/dashboard" className="text-xs text-gray-400 hover:text-white px-3 py-1.5 rounded-md hover:bg-gray-800 transition-colors">Dashboard</Link>
      </nav>

      <div className="flex-1 max-w-md mx-auto">
        <SearchBar />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-white" asChild>
          <Link href="/alerts">
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                {unread}
              </Badge>
            )}
          </Link>
        </Button>

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 text-gray-300">
                <User className="h-4 w-4" />
                <span className="hidden sm:block text-xs">{user.name}</span>
                <Badge variant="outline" className="text-[10px] hidden sm:flex">{role}</Badge>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem><Settings className="h-4 w-4 mr-2" />Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive">
                <LogOut className="h-4 w-4 mr-2" />Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button size="sm" asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        )}
      </div>
    </header>
  )
}
