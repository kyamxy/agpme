'use client'

import { TaskColumn } from './task-column'
import type { Task } from '@/types'

interface TaskKanbanProps {
  tasks: Task[]
  onEdit?: (task: Task) => void
  onDelete?: (id: string) => void
  onView?: (task: Task) => void
  onAddTask?: (status: string) => void
}

const columns = [
  { 
    id: 'TODO', 
    title: 'À faire', 
    color: 'bg-gray-400'
  },
  { 
    id: 'IN_PROGRESS', 
    title: 'En cours', 
    color: 'bg-blue-500'
  },
  { 
    id: 'IN_REVIEW', 
    title: 'En révision', 
    color: 'bg-orange-500'
  },
  { 
    id: 'DONE', 
    title: 'Terminé', 
    color: 'bg-green-500'
  },
]

export function TaskKanban({ tasks, onEdit, onDelete, onView, onAddTask }: TaskKanbanProps) {
  const getTasksByStatus = (status: string) => {
    return tasks.filter((task) => task.status === status)
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((column) => (
        <TaskColumn
          key={column.id}
          title={column.title}
          status={column.id}
          tasks={getTasksByStatus(column.id)}
          color={column.color}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
          onAddTask={onAddTask}
        />
      ))}
    </div>
  )
}