import { apiClient, handleApiError } from '@/lib/api-client'
import type { 
  Project, 
  CreateProjectDto, 
  UpdateProjectDto,
  ProjectMember,
  PaginatedResponse
} from '@/types'

// ============================================================================
// PROJECTS CRUD
// ============================================================================

export const getProjects = async (companyId?: string): Promise<Project[]> => {
  try {
    const url = companyId ? `/projects?companyId=${companyId}` : '/projects'
    const response = await apiClient.get<Project[]>(url)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getProject = async (id: string): Promise<Project> => {
  try {
    const response = await apiClient.get<Project>(`/projects/${id}`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const createProject = async (data: CreateProjectDto): Promise<Project> => {
  try {
    const response = await apiClient.post<Project>('/projects', data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateProject = async (id: string, data: UpdateProjectDto): Promise<Project> => {
  try {
    const response = await apiClient.patch<Project>(`/projects/${id}`, data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const deleteProject = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/projects/${id}`)
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// ============================================================================
// PROJECT MEMBERS
// ============================================================================

export const getProjectMembers = async (projectId: string): Promise<ProjectMember[]> => {
  try {
    const response = await apiClient.get<ProjectMember[]>(`/projects/${projectId}/members`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const addProjectMember = async (
  projectId: string, 
  userId: string, 
  role: string
): Promise<ProjectMember> => {
  try {
    const response = await apiClient.post<ProjectMember>(
      `/projects/${projectId}/members`,
      { userId, role }
    )
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateProjectMemberRole = async (
  projectId: string,
  userId: string,
  role: string
): Promise<ProjectMember> => {
  try {
    const response = await apiClient.patch<ProjectMember>(
      `/projects/${projectId}/members/${userId}/role`,
      { role }
    )
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const removeProjectMember = async (projectId: string, userId: string): Promise<void> => {
  try {
    await apiClient.delete(`/projects/${projectId}/members/${userId}`)
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// ============================================================================
// PROJECT STATS
// ============================================================================

export const getProjectStats = async (projectId: string) => {
  try {
    const response = await apiClient.get(`/projects/${projectId}/stats`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}