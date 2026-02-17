'use client'

import Link from 'next/link'
import { Calendar, Users, MoreVertical, Pencil, Trash2, FolderOpen } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/date-utils'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  onDelete?: (id: string) => void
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

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: project.color || '#3b82f6' }}
          >
            <FolderOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
              {project.name}
            </h3>
            <Badge className={`mt-1 ${statusColors[project.status as keyof typeof statusColors] || statusColors.PLANNING} border-0`}>
              {statusLabels[project.status as keyof typeof statusLabels] || project.status}
            </Badge>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href={`/projects/${project.id}`}>
                <FolderOpen className="mr-2 h-4 w-4" />
                Voir le projet
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href={`/projects/${project.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                Modifier
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete?.(project.id)}
              className="text-red-600 dark:text-red-400 cursor-pointer"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
          {project.description || 'Aucune description'}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          {project.startDate && (
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(project.startDate, 'dd/MM/yyyy')}</span>
            </div>
          )}
          {project.endDate && (
            <>
              <span>→</span>
              <span>{formatDate(project.endDate, 'dd/MM/yyyy')}</span>
            </>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-gray-200 dark:border-slate-700">
        <Button variant="outline" size="sm" asChild className="w-full border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300">
          <Link href={`/projects/${project.id}`}>
            Voir le projet
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}