'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Building2,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  Users,
  BarChart3,
} from 'lucide-react'

const routes = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Entreprises', icon: Building2, href: '/companies' },
  { label: 'Projets', icon: FolderKanban, href: '/projects' },
  { label: 'Tâches', icon: ListTodo, href: '/tasks' },
  { label: 'Équipe', icon: Users, href: '/team' },
  { label: 'Rapports', icon: BarChart3, href: '/reports' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="flex-1 overflow-y-auto py-6">
        <nav className="space-y-1 px-3">
          {routes.map((route) => {
            const isActive = pathname === route.href || pathname.startsWith(route.href + '/')
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  'group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                <route.icon className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                )} />
                {route.label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                )}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Tous les services actifs</span>
        </div>
      </div>
    </div>
  )
}
