'use client'

import Link from 'next/link'
import { CheckSquare, ArrowRight, Flag } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Task } from '@/types'

interface RecentTasksProps {
  tasks: Task[]
}

const priorityColors = {
  LOW: 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400',
  MEDIUM: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  HIGH: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
  URGENT: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
}

const priorityLabels = {
  LOW: 'Basse',
  MEDIUM: 'Moyenne',
  HIGH: 'Haute',
  URGENT: 'Urgente',
}

const statusColors = {
  TODO: 'bg-gray-400',
  IN_PROGRESS: 'bg-blue-500',
  IN_REVIEW: 'bg-orange-500',
  DONE: 'bg-green-500',
}

const statusLabels = {
  TODO: 'À faire',
  IN_PROGRESS: 'En cours',
  IN_REVIEW: 'En révision',
  DONE: 'Terminé',
}

export function RecentTasks({ tasks }: RecentTasksProps) {
  return (
    <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Tâches récentes
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700"
        >
          Voir tout
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <CheckSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-gray-400">
              Aucune tâche récente
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-slate-700">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${statusColors[task.status as keyof typeof statusColors] || 'bg-gray-400'}`}></div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {statusLabels[task.status as keyof typeof statusLabels] || task.status}
                    </p>
                  </div>
                </div>
                <Badge className={`${priorityColors[task.priority]} border-0 text-xs ml-3 flex-shrink-0`}>
                  <Flag className="mr-1 h-3 w-3" />
                  {priorityLabels[task.priority]}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}