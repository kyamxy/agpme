'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectForm } from '@/components/projects/project-form'
import { useCreateProject } from '@/hooks/use-projects'
import type { ProjectFormData } from '@/lib/validations/project'

export default function NewProjectPage() {
  const router = useRouter()
  const createProject = useCreateProject()

  const onSubmit = async (data: ProjectFormData) => {
    await createProject.mutateAsync(data)
    router.push('/projects')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
          <Link href="/projects"><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
        </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Nouveau projet</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Créez un nouveau projet</p>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <ProjectForm onSubmit={onSubmit} isSubmitting={createProject.isPending} />
      </div>
    </div>
  )
}
