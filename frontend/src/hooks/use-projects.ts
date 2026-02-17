'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  getProjects, 
  getProject, 
  createProject, 
  updateProject, 
  deleteProject,
  getProjectMembers,
  addProjectMember,
  updateProjectMemberRole,
  removeProjectMember,
  getProjectStats
} from '@/lib/api/projects'
import type { 
  CreateProjectDto, 
  UpdateProjectDto
} from '@/types'

export const useProjects = (companyId?: string) => {
  return useQuery({
    queryKey: companyId ? ['projects', { companyId }] : ['projects'],
    queryFn: () => getProjects(companyId),
  })
}

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => getProject(id),
    enabled: !!id,
  })
}

export const useProjectMembers = (projectId: string) => {
  return useQuery({
    queryKey: ['projects', projectId, 'members'],
    queryFn: () => getProjectMembers(projectId),
    enabled: !!projectId,
  })
}

export const useProjectStats = (projectId: string) => {
  return useQuery({
    queryKey: ['projects', projectId, 'stats'],
    queryFn: () => getProjectStats(projectId),
    enabled: !!projectId,
  })
}

export const useCreateProject = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateProjectDto) => createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
    },
  })
}

export const useUpdateProject = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProjectDto }) =>
      updateProject(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['projects', variables.id] })
    },
  })
}

export const useDeleteProject = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
    },
  })
}

export const useAddProjectMember = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      projectId, 
      userId, 
      role 
    }: { 
      projectId: string
      userId: string
      role: string
    }) => addProjectMember(projectId, userId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['projects', variables.projectId, 'members'] 
      })
    },
  })
}

export const useUpdateProjectMemberRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      projectId, 
      userId, 
      role 
    }: { 
      projectId: string
      userId: string
      role: string
    }) => updateProjectMemberRole(projectId, userId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['projects', variables.projectId, 'members'] 
      })
    },
  })
}

export const useRemoveProjectMember = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      projectId, 
      userId 
    }: { 
      projectId: string
      userId: string 
    }) => removeProjectMember(projectId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['projects', variables.projectId, 'members'] 
      })
    },
  })
}