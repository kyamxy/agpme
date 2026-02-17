import { apiClient, handleApiError } from '@/lib/api-client'
import type { 
  Task, 
  CreateTaskDto, 
  UpdateTaskDto,
  TaskStatus
} from '@/types'

export const getTasks = async (projectId: string): Promise<Task[]> => {
  try {
    const response = await apiClient.get<Task[]>(`/tasks?projectId=${projectId}`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getTask = async (id: string): Promise<Task> => {
  try {
    const response = await apiClient.get<Task>(`/tasks/${id}`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const createTask = async (data: CreateTaskDto): Promise<Task> => {
  try {
    const response = await apiClient.post<Task>('/tasks', data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateTask = async (id: string, data: UpdateTaskDto): Promise<Task> => {
  try {
    const response = await apiClient.patch<Task>(`/tasks/${id}`, data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const deleteTask = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/tasks/${id}`)
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateTaskStatus = async (id: string, status: TaskStatus): Promise<Task> => {
  try {
    const response = await apiClient.patch<Task>(`/tasks/${id}/status`, { status })
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const assignTask = async (taskId: string, userId: string): Promise<Task> => {
  try {
    const response = await apiClient.post<Task>(`/tasks/${taskId}/assign`, { userId })
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const unassignTask = async (taskId: string, userId: string): Promise<Task> => {
  try {
    const response = await apiClient.delete<Task>(`/tasks/${taskId}/assign/${userId}`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}
export const getMyTasks_OLD = async () => {
  const response = await apiClient.get<Task[]>('/tasks/me')
  return response.data
}

export const getMyTasks = async (): Promise<Task[]> => {
  const response = await apiClient.get('/tasks/me')
  const data = response.data
  if (Array.isArray(data)) return data
  if (data?.data && Array.isArray(data.data)) return data.data
  if (data?.tasks && Array.isArray(data.tasks)) return data.tasks
  return []
}
