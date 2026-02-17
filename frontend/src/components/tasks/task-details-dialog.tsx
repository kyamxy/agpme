'use client'

import { Calendar, User, Flag } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatDate } from '@/lib/date-utils'
import type { Task } from '@/types'

interface TaskDetailsDialogProps {
  task: Task | null
  open: boolean
  onOpenChange: (open: boolean) => void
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

const statusLabels = {
  TODO: 'À faire',
  IN_PROGRESS: 'En cours',
  IN_REVIEW: 'En révision',
  DONE: 'Terminé',
}

export function TaskDetailsDialog({ task, open, onOpenChange }: TaskDetailsDialogProps) {
  if (!task) return null

  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white text-xl">
            {task.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Badge className={`${priorityColors[task.priority]} border-0`}>
              <Flag className="mr-1 h-3 w-3" />
              {priorityLabels[task.priority]}
            </Badge>
            <Badge className="bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300 border-0">
              {statusLabels[task.status as keyof typeof statusLabels] || task.status}
            </Badge>
          </div>

          {task.description && (
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Description
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {task.description}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {task.dueDate && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Date d'échéance
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {formatDate(task.dueDate, 'dd/MM/yyyy')}
                </p>
              </div>
            )}

            {task.assignees && task.assignees.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Assignés
                </h4>
                <div className="flex flex-wrap gap-2">
                  {task.assignees.map((assignee) => (
                    <div key={assignee.id} className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400 text-xs">
                          {getInitials(assignee.user.firstName, assignee.user.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {assignee.user.firstName} {assignee.user.lastName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}