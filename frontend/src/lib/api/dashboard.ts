import { apiClient, handleApiError } from '@/lib/api-client'

export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  totalMembers: number
  totalCompanies: number
  completionRate: number
}

export interface RecentActivity {
  id: string
  type: 'PROJECT_CREATED' | 'TASK_COMPLETED' | 'MEMBER_ADDED' | 'PROJECT_UPDATED'
  message: string
  createdAt: string
  user: {
    firstName: string
    lastName: string
  }
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  try {
    const response = await apiClient.get<DashboardStats>('/dashboard/stats')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getRecentActivity = async (): Promise<RecentActivity[]> => {
  try {
    const response = await apiClient.get<RecentActivity[]>('/dashboard/activity')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getProjectsOverview = async () => {
  try {
    const response = await apiClient.get('/dashboard/projects-overview')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getTasksOverview = async () => {
  try {
    const response = await apiClient.get('/dashboard/tasks-overview')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}