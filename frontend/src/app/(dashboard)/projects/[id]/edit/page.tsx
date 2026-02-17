'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectForm } from '@/components/projects/project-form'
import { useProject, useUpdateProject } from '@/hooks/use-projects'
import type { ProjectFormData } from '@/lib/validations/project'

export default function EditProjectPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { data: project, isLoading } = useProject(id)
  const updateProject = useUpdateProject()

  const onSubmit = async (data: ProjectFormData) => {
    await updateProject.mutateAsync({ id, data })
    router.push(`/projects/${id}`)
  }

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
          <Link href={`/projects/${id}`}><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
        </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Modifier le projet</h1>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <ProjectForm project={project} onSubmit={onSubmit} isSubmitting={updateProject.isPending} />
      </div>
    </div>
  )
}
