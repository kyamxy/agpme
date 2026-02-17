'use client'

import { useState } from 'react'
import { ListTodo } from 'lucide-react'
import { TaskCard } from '@/components/tasks/task-card'
import { TaskFilters } from '@/components/tasks/task-filters'
import { TaskDetailsDialog } from '@/components/tasks/task-details-dialog'
import { DeleteTaskDialog } from '@/components/tasks/delete-task-dialog'
import { useMyTasks, useDeleteTask } from '@/hooks/use-tasks'
import type { Task } from '@/types'

export default function TasksPage() {
  const { data: tasksData, isLoading } = useMyTasks()
  const deleteTask = useDeleteTask()

  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, taskId: '', taskTitle: '' })
  const [filters, setFilters] = useState({ search: '', priority: 'all', status: 'all' })

  // Sécuriser : s'assurer que c'est toujours un tableau
  const tasks = Array.isArray(tasksData) ? tasksData : []

  const filtered = tasks.filter(task => {
    const matchSearch = !filters.search || task.title.toLowerCase().includes(filters.search.toLowerCase())
    const matchPriority = filters.priority === 'all' || task.priority === filters.priority
    const matchStatus = filters.status === 'all' || task.status === filters.status
    return matchSearch && matchPriority && matchStatus
  })

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mes Tâches</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Toutes vos tâches assignées ({filtered.length})
          </p>
        </div>

        <TaskFilters onFilterChange={f => setFilters({ ...filters, ...f })} />

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <ListTodo className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Aucune tâche
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Vous n'avez pas de tâches assignées pour le moment
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onView={task => { setSelectedTask(task); setDetailsOpen(true) }}
                onEdit={() => {}}
                onDelete={taskId => {
                  const t = tasks.find(t => t.id === taskId)
                  if (t) setDeleteDialog({ open: true, taskId: t.id, taskTitle: t.title })
                }}
              />
            ))}
          </div>
        )}
      </div>

      <TaskDetailsDialog
        task={selectedTask}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />

      <DeleteTaskDialog
        open={deleteDialog.open}
        onOpenChange={open => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={async () => {
          await deleteTask.mutateAsync(deleteDialog.taskId)
          setDeleteDialog({ open: false, taskId: '', taskTitle: '' })
        }}
        taskTitle={deleteDialog.taskTitle}
      />
    </>
  )
}
