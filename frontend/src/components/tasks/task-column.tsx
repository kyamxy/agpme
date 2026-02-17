'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskCard } from './task-card'
import type { Task } from '@/types'

interface TaskColumnProps {
  title: string
  status: string
  tasks: Task[]
  color: string
  onEdit?: (task: Task) => void
  onDelete?: (id: string) => void
  onView?: (task: Task) => void
  onAddTask?: (status: string) => void
}

export function TaskColumn({
  title,
  status,
  tasks,
  color,
  onEdit,
  onDelete,
  onView,
  onAddTask,
}: TaskColumnProps) {
  return (
    <div className="flex flex-col w-80 min-w-[320px] bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700">
      {/* Column Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <span className="px-2 py-0.5 bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs rounded-full font-medium">
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onAddTask?.(status)}
          className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Tasks List */}
      <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-250px)]">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
            Aucune tâche
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onView={onView}
            />
          ))
        )}
      </div>

      {/* Add Task Button */}
      <div className="p-3 border-t border-gray-200 dark:border-slate-700">
        <Button
          variant="ghost"
          className="w-full text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800"
          onClick={() => onAddTask?.(status)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une tâche
        </Button>
      </div>
    </div>
  )
}