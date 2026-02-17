'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { companySchema, type CompanyFormData } from '@/lib/validations/company'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2 } from 'lucide-react'
import type { Company } from '@/types'

interface CompanyFormProps {
  company?: Company
  onSubmit: (data: CompanyFormData) => Promise<void>
  isSubmitting?: boolean
}

export function CompanyForm({ company, onSubmit, isSubmitting }: CompanyFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: company ? {
      name: company.name,
      description: company.description || '',
      logo: company.logo || '',
    } : undefined,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-gray-900 dark:text-gray-100 font-medium">
          Nom de l'entreprise *
        </Label>
        <Input
          id="name"
          placeholder="Acme Corporation"
          {...register('name')}
          disabled={isSubmitting}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.name && (
          <p className="text-sm text-red-600 dark:text-red-400">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-900 dark:text-gray-100 font-medium">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Description de votre entreprise..."
          rows={4}
          {...register('description')}
          disabled={isSubmitting}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.description && (
          <p className="text-sm text-red-600 dark:text-red-400">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="logo" className="text-gray-900 dark:text-gray-100 font-medium">
          URL du logo
        </Label>
        <Input
          id="logo"
          type="url"
          placeholder="https://exemple.com/logo.png"
          {...register('logo')}
          disabled={isSubmitting}
          className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
        {errors.logo && (
          <p className="text-sm text-red-600 dark:text-red-400">{errors.logo.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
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
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enregistrement...
            </>
          ) : company ? (
            'Mettre à jour'
          ) : (
            'Créer l\'entreprise'
          )}
        </Button>
      </div>
    </form>
  )
}