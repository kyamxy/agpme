'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { taskSchema, type TaskFormData } from '@/lib/validations/task'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Loader2 } from 'lucide-react'
import type { Task } from '@/types'

interface TaskFormProps {
  task?: Task
  projectId: string
  onSubmit: (data: TaskFormData) => Promise<void>
  isSubmitting?: boolean
  onCancel?: () => void
}

export function TaskForm({ task, projectId, onSubmit, isSubmitting, onCancel }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: task ? {
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate || '',
      projectId: task.projectId,
    } : {
      projectId,
      priority: 'MEDIUM',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title" className="text-gray-900 dark:text-gray-100 font-medium">
          Titre *
        </Label>
        <Input
          id="title"
          placeholder="Titre de la tâche"
          {...register('title')}
          disabled={isSubmitting}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.title && (
          <p className="text-sm text-red-600 dark:text-red-400">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-900 dark:text-gray-100 font-medium">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Description de la tâche..."
          rows={3}
          {...register('description')}
          disabled={isSubmitting}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.description && (
          <p className="text-sm text-red-600 dark:text-red-400">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-gray-900 dark:text-gray-100 font-medium">
            Priorité *
          </Label>
          <Select
            defaultValue={task?.priority || 'MEDIUM'}
            onValueChange={(value) => setValue('priority', value as any)}
          >
            <SelectTrigger className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
              <SelectValue placeholder="Priorité" />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
              <SelectItem value="LOW">Basse</SelectItem>
              <SelectItem value="MEDIUM">Moyenne</SelectItem>
              <SelectItem value="HIGH">Haute</SelectItem>
              <SelectItem value="URGENT">Urgente</SelectItem>
            </SelectContent>
          </Select>
          {errors.priority && (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.priority.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate" className="text-gray-900 dark:text-gray-100 font-medium">
            Date d'échéance
          </Label>
          <Input
            id="dueDate"
            type="date"
            {...register('dueDate')}
            disabled={isSubmitting}
            className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
            className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300"
          >
            Annuler
          </Button>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enregistrement...
            </>
          ) : task ? 'Mettre à jour' : 'Créer la tâche'}
        </Button>
      </div>
    </form>
  )
}