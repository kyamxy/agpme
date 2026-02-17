'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/projects/project-card'
import { ProjectFilters } from '@/components/projects/project-filters'
import { DeleteProjectDialog } from '@/components/projects/delete-project-dialog'
import { useProjects, useDeleteProject } from '@/hooks/use-projects'

export default function ProjectsPage() {
  const { data: projects, isLoading } = useProjects()
  const deleteProject = useDeleteProject()
  const [filters, setFilters] = useState({ search: '', status: 'all', companyId: 'all' })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, projectId: '', projectName: '' })

  const filtered = projects?.filter(p => {
    const matchSearch = !filters.search || p.name.toLowerCase().includes(filters.search.toLowerCase())
    const matchStatus = filters.status === 'all' || p.status === filters.status
    const matchCompany = filters.companyId === 'all' || p.companyId === filters.companyId
    return matchSearch && matchStatus && matchCompany
  })

  const confirmDelete = async () => {
    try {
      await deleteProject.mutateAsync(deleteDialog.projectId)
      setDeleteDialog({ open: false, projectId: '', projectName: '' })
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projets</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Gérez tous vos projets</p>
          </div>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/projects/new"><Plus className="mr-2 h-4 w-4" />Nouveau projet</Link>
          </Button>
        </div>
        <ProjectFilters onFilterChange={f => setFilters({ ...filters, ...f })} />
        {filtered?.length === 0 ? (
          <div className="text-center py-16">
            <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Aucun projet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Créez votre premier projet</p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/projects/new"><Plus className="mr-2 h-4 w-4" />Créer un projet</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered?.map(project => (
              <ProjectCard key={project.id} project={project}
                onDelete={(id) => {
                  const p = projects?.find(p => p.id === id)
                  if (p) setDeleteDialog({ open: true, projectId: id, projectName: p.name })
                }}
              />
            ))}
          </div>
        )}
      </div>
      <DeleteProjectDialog
        open={deleteDialog.open}
        onOpenChange={open => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={confirmDelete}
        projectName={deleteDialog.projectName}
      />
    </>
  )
}
