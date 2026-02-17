'use client'

import Link from 'next/link'
import { ArrowLeft, Calendar, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/date-utils'
import type { Project } from '@/types'

interface ProjectHeaderProps {
  project: Project
}

const statusColors = {
  'PLANNING': 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  'IN_PROGRESS': 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
  'ON_HOLD': 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
  'COMPLETED': 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400',
  'CANCELLED': 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
}

const statusLabels = {
  'PLANNING': 'Planification',
  'IN_PROGRESS': 'En cours',
  'ON_HOLD': 'En pause',
  'COMPLETED': 'Terminé',
  'CANCELLED': 'Annulé',
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-8 py-6">
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux projets
          </Link>
        </Button>

        <Button
          variant="outline"
          size="sm"
          asChild
          className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300"
        >
          <Link href={`/projects/${project.id}/settings`}>
            <Settings className="mr-2 h-4 w-4" />
            Paramètres
          </Link>
        </Button>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: project.color || '#3b82f6' }}
          >
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {project.name}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              {project.startDate && project.endDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDate(project.startDate, 'dd/MM/yyyy')} - {formatDate(project.endDate, 'dd/MM/yyyy')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <Badge className={`${statusColors[project.status as keyof typeof statusColors] || statusColors.PLANNING} border-0`}>
          {statusLabels[project.status as keyof typeof statusLabels] || project.status}
        </Badge>
      </div>

      {project.description && (
        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-3xl">
          {project.description}
        </p>
      )}
    </div>
  )
}