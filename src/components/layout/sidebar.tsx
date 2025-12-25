'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  BarChart3,
  FileSearch,
  Folder,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Assessments', href: '/assessments', icon: Shield },
  { name: 'Documents', href: '/documents', icon: Folder },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Trace Explorer', href: '/trace', icon: FileSearch },
  { name: 'Team', href: '/team', icon: Users },
]

const secondaryNavigation = [
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div
      className={cn(
        'flex flex-col bg-black text-white transition-all duration-200',
        collapsed ? 'w-12' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-gray-800">
        {!collapsed && (
          <span className="text-[10px] font-light uppercase tracking-widest">
            DG Pulse
          </span>
        )}
        {collapsed && (
          <span className="text-xs font-light">DG</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1">
        {!collapsed && (
          <div className="px-4 mb-2">
            <span className="text-[9px] font-light text-gray-500 uppercase tracking-widest">
              Main
            </span>
          </div>
        )}
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2 text-sm transition-colors duration-150',
                isActive
                  ? 'text-white bg-gray-800 border-l-2 border-accent'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Secondary Navigation */}
      <div className="py-4 border-t border-gray-800">
        {secondaryNavigation.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2 text-sm transition-colors duration-150',
                isActive
                  ? 'text-white bg-gray-800'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="flex items-center justify-center h-10 border-t border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 transition-colors duration-150"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </div>
  )
}
