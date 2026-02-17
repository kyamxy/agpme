'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DeleteProjectDialog } from '@/components/projects/delete-project-dialog'
import { useProject, useUpdateProject, useDeleteProject } from '@/hooks/use-projects'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'

export default function ProjectSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { data: project, isLoading } = useProject(id)
  const updateProject = useUpdateProject()
  const deleteProject = useDeleteProject()
  const [deleteOpen, setDeleteOpen] = useState(false)

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
            <Link href={`/projects/${id}`}><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Paramètres</h1>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Statut du projet</h2>
          <Select
            defaultValue={project?.status}
            onValueChange={async (value) => {
              await updateProject.mutateAsync({ id, data: { status: value } })
            }}
          >
            <SelectTrigger className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600">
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

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-red-200 dark:border-red-900 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">Zone de danger</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            La suppression du projet est irréversible.
          </p>
          <Button
            variant="outline"
            onClick={() => setDeleteOpen(true)}
            className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer le projet
          </Button>
        </div>
      </div>

      <DeleteProjectDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={async () => {
          await deleteProject.mutateAsync(id)
          router.push('/projects')
        }}
        projectName={project?.name || ''}
      />
    </>
  )
}
