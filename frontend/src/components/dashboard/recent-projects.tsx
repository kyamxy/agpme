'use client'

import Link from 'next/link'
import { FolderOpen, ArrowRight, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/date-utils'
import type { Project } from '@/types'

interface RecentProjectsProps {
  projects: Project[]
}

const statusColors = {
  PLANNING: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  IN_PROGRESS: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
  ON_HOLD: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
  COMPLETED: 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400',
  CANCELLED: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
}

const statusLabels = {
  PLANNING: 'Planification',
  IN_PROGRESS: 'En cours',
  ON_HOLD: 'En pause',
  COMPLETED: 'Terminé',
  CANCELLED: 'Annulé',
}

export function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Projets récents
        </h2>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700"
        >
          <Link href="/projects">
            Voir tout
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-gray-400">
              Aucun projet récent
            </p>
            <Button asChild size="sm" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/projects/new">Créer un projet</Link>
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-slate-700">
            {projects.slice(0, 5).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: project.color || '#3b82f6' }}
                  >
                    <FolderOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {project.name}
                    </p>
                    {project.endDate && (
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(project.endDate, 'dd/MM/yyyy')}</span>
                      </div>
                    )}
                  </div>
                </div>
                <Badge className={`${statusColors[project.status as keyof typeof statusColors] || statusColors.PLANNING} border-0 text-xs`}>
                  {statusLabels[project.status as keyof typeof statusLabels] || project.status}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}