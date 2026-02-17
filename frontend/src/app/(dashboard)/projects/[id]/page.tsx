'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Settings, Users, ListTodo } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectHeader } from '@/components/projects/project-header'
import { ProjectMembers } from '@/components/projects/project-members'
import { AddProjectMemberDialog } from '@/components/projects/add-project-member-dialog'
import { useProject, useProjectMembers, useAddProjectMember, useRemoveProjectMember } from '@/hooks/use-projects'

export default function ProjectDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { data: project, isLoading } = useProject(id)
  const { data: members } = useProjectMembers(id)
  const addMember = useAddProjectMember()
  const removeMember = useRemoveProjectMember()

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  if (!project) return (
    <div className="text-center py-16">
      <p className="text-gray-600 dark:text-gray-400">Projet introuvable</p>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
          <Link href="/projects"><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
        </Button>
      </div>

      <ProjectHeader project={project} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex gap-3">
            <Button asChild variant="outline" className="border-gray-300 dark:border-slate-600">
              <Link href={`/projects/${id}/tasks`}>
                <ListTodo className="mr-2 h-4 w-4" />
                Voir les tâches
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-gray-300 dark:border-slate-600">
              <Link href={`/projects/${id}/edit`}>
                Modifier le projet
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-gray-300 dark:border-slate-600">
              <Link href={`/projects/${id}/settings`}>
                <Settings className="mr-2 h-4 w-4" />
                Paramètres
              </Link>
            </Button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Aperçu</h2>
            {project.description ? (
              <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
            ) : (
              <p className="text-gray-400 dark:text-gray-500 italic">Aucune description</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Users className="h-5 w-5" />
                Équipe
              </h2>
              <AddProjectMemberDialog
                onAdd={async (data) => {
                  await addMember.mutateAsync({ projectId: id, ...data })
                }}
              />
            </div>
            <ProjectMembers
              members={members || []}
              onRemove={async (memberId) => {
                await removeMember.mutateAsync({ projectId: id, memberId })
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
