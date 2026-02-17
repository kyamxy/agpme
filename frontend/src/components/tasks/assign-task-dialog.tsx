'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { assignTaskSchema, type AssignTaskFormData } from '@/lib/validations/task'

interface AssignTaskDialogProps {
  onAssign: (data: AssignTaskFormData) => Promise<void>
}

export function AssignTaskDialog({ onAssign }: AssignTaskDialogProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AssignTaskFormData>({
    resolver: zodResolver(assignTaskSchema),
  })

  const onSubmit = async (data: AssignTaskFormData) => {
    try {
      setIsSubmitting(true)
      await onAssign(data)
      setOpen(false)
      reset()
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300">
          <UserPlus className="mr-2 h-4 w-4" />
          Assigner
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Assigner la tâche
          </DialogTitle>
          <DialogDescription className="text-gray-600 dark:text-gray-400">
            Entrez l'email de l'utilisateur à assigner
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-900 dark:text-gray-100">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="utilisateur@example.com"
              {...register('email')}
              disabled={isSubmitting}
              className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
            />
            {errors.email && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
              className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Assigner
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}