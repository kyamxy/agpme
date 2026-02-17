'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Plus, List, Kanban } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskKanban } from '@/components/tasks/task-kanban'
import { TaskList } from '@/components/tasks/task-list'
import { TaskFilters } from '@/components/tasks/task-filters'
import { TaskDetailsDialog } from '@/components/tasks/task-details-dialog'
import { DeleteTaskDialog } from '@/components/tasks/delete-task-dialog'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { TaskForm } from '@/components/tasks/task-form'
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '@/hooks/use-tasks'
import type { Task } from '@/types'
import type { TaskFormData } from '@/lib/validations/task'

export default function TasksPage() {
  const params = useParams()
  const projectId = params.id as string
  const { data: tasks, isLoading } = useTasks(projectId)
  const createTask = useCreateTask()
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()

  const [view, setView] = useState<'kanban' | 'list'>('kanban')
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [defaultStatus, setDefaultStatus] = useState('TODO')
  const [deleteDialog, setDeleteDialog] = useState({ open: false, taskId: '', taskTitle: '' })
  const [filters, setFilters] = useState({ search: '', priority: 'all', status: 'all' })

  const filteredTasks = tasks?.filter(task => {
    const matchSearch = !filters.search ||
      task.title.toLowerCase().includes(filters.search.toLowerCase())
    const matchPriority = filters.priority === 'all' || task.priority === filters.priority
    const matchStatus = filters.status === 'all' || task.status === filters.status
    return matchSearch && matchPriority && matchStatus
  })

  const handleSubmit = async (data: TaskFormData) => {
    try {
      if (editingTask) {
        await updateTask.mutateAsync({ id: editingTask.id, data })
      } else {
        await createTask.mutateAsync({ ...data, status: defaultStatus })
      }
      setFormOpen(false)
      setEditingTask(null)
    } catch (error) { console.error(error) }
  }

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tâches</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Gérez les tâches du projet</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-gray-100 dark:bg-slate-800 rounded-lg p-1">
              <Button
                variant={view === 'kanban' ? 'default' : 'ghost'} size="sm"
                onClick={() => setView('kanban')}
                className={view === 'kanban' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}
              >
                <Kanban className="h-4 w-4 mr-1" />Kanban
              </Button>
              <Button
                variant={view === 'list' ? 'default' : 'ghost'} size="sm"
                onClick={() => setView('list')}
                className={view === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}
              >
                <List className="h-4 w-4 mr-1" />Liste
              </Button>
            </div>
            <Button onClick={() => { setDefaultStatus('TODO'); setEditingTask(null); setFormOpen(true) }}
              className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="mr-2 h-4 w-4" />Nouvelle tâche
            </Button>
          </div>
        </div>

        <TaskFilters onFilterChange={f => setFilters({ ...filters, ...f })} />

        {view === 'kanban' ? (
          <TaskKanban tasks={filteredTasks || []}
            onEdit={task => { setEditingTask(task); setFormOpen(true) }}
            onDelete={taskId => {
              const t = tasks?.find(t => t.id === taskId)
              if (t) setDeleteDialog({ open: true, taskId: t.id, taskTitle: t.title })
            }}
            onView={task => { setSelectedTask(task); setDetailsOpen(true) }}
            onAddTask={status => { setDefaultStatus(status); setEditingTask(null); setFormOpen(true) }}
          />
        ) : (
          <TaskList tasks={filteredTasks || []}
            onEdit={task => { setEditingTask(task); setFormOpen(true) }}
            onDelete={taskId => {
              const t = tasks?.find(t => t.id === taskId)
              if (t) setDeleteDialog({ open: true, taskId: t.id, taskTitle: t.title })
            }}
            onView={task => { setSelectedTask(task); setDetailsOpen(true) }}
          />
        )}
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white">
              {editingTask ? 'Modifier la tâche' : 'Nouvelle tâche'}
            </DialogTitle>
          </DialogHeader>
          <TaskForm
            task={editingTask || undefined}
            projectId={projectId}
            onSubmit={handleSubmit}
            isSubmitting={createTask.isPending || updateTask.isPending}
            onCancel={() => setFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <TaskDetailsDialog task={selectedTask} open={detailsOpen} onOpenChange={setDetailsOpen} />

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
