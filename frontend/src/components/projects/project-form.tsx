'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import { projectSchema, type ProjectFormData } from '@/lib/validations/project'
import { useCompanies } from '@/hooks/use-companies'
import { Loader2 } from 'lucide-react'
import type { Project } from '@/types'

interface ProjectFormProps {
  project?: Project
  onSubmit: (data: ProjectFormData) => Promise<void>
  isSubmitting?: boolean
}

export function ProjectForm({ project, onSubmit, isSubmitting }: ProjectFormProps) {
  const { data: companies } = useCompanies()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project?.name || '',
      description: project?.description || '',
      status: (project?.status as any) || 'PLANNING',
      color: project?.color || '#3B82F6',
      startDate: project?.startDate?.split('T')[0] || '',
      endDate: project?.endDate?.split('T')[0] || '',
      companyId: project?.companyId || '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

      {/* Nom */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-gray-900 dark:text-gray-100">
          Nom du projet <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          placeholder="Mon super projet"
          {...register('name')}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-900 dark:text-gray-100">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Description du projet..."
          rows={3}
          {...register('description')}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
      </div>

      {/* Entreprise */}
      <div className="space-y-2">
        <Label className="text-gray-900 dark:text-gray-100">
          Entreprise <span className="text-red-500">*</span>
        </Label>
        <Select
          defaultValue={project?.companyId}
          onValueChange={(value) => setValue('companyId', value)}
        >
          <SelectTrigger className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
            <SelectValue placeholder="Sélectionner une entreprise" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            {(companies || []).length === 0 ? (
              <SelectItem value="none" disabled>
                Aucune entreprise disponible
              </SelectItem>
            ) : (
              (companies || []).map((company) => (
                <SelectItem key={company.id} value={company.id}>
                  {company.name}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
        {errors.companyId && <p className="text-sm text-red-600">{errors.companyId.message}</p>}
      </div>

      {/* Statut */}
      <div className="space-y-2">
        <Label className="text-gray-900 dark:text-gray-100">Statut</Label>
        <Select
          defaultValue={project?.status || 'PLANNING'}
          onValueChange={(value) => setValue('status' as any, value)}
        >
          <SelectTrigger className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <SelectItem value="PLANNING">Planification</SelectItem>
            <SelectItem value="IN_PROGRESS">En cours</SelectItem>
            <SelectItem value="ON_HOLD">En pause</SelectItem>
            <SelectItem value="COMPLETED">Terminé</SelectItem>
            <SelectItem value="CANCELLED">Annulé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Couleur */}
      <div className="space-y-2">
        <Label htmlFor="color" className="text-gray-900 dark:text-gray-100">
          Couleur
        </Label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            id="color"
            {...register('color')}
            className="w-12 h-10 rounded-lg border border-gray-300 dark:border-slate-600 cursor-pointer"
          />
          <Input
            placeholder="#3B82F6"
            {...register('color')}
            className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate" className="text-gray-900 dark:text-gray-100">
            Date de début
          </Label>
          <Input
            id="startDate"
            type="date"
            {...register('startDate')}
            className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate" className="text-gray-900 dark:text-gray-100">
            Date de fin
          </Label>
          <Input
            id="endDate"
            type="date"
            {...register('endDate')}
            className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Boutons */}
      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {project ? 'Mettre à jour' : 'Créer le projet'}
        </Button>
      </div>
    </form>
  )
}
