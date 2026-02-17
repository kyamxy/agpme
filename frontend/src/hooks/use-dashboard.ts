'use client'

import { useQuery } from '@tanstack/react-query'
import {
  getDashboardStats,
  getRecentActivity,
  getProjectsOverview,
  getTasksOverview,
} from '@/lib/api/dashboard'

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: getDashboardStats,
    refetchInterval: 30000,
  })
}

export const useRecentActivity = () => {
  return useQuery({
    queryKey: ['dashboard', 'activity'],
    queryFn: getRecentActivity,
    refetchInterval: 60000,
  })
}

export const useProjectsOverview = () => {
  return useQuery({
    queryKey: ['dashboard', 'projects-overview'],
    queryFn: getProjectsOverview,
  })
}

export const useTasksOverview = () => {
  return useQuery({
    queryKey: ['dashboard', 'tasks-overview'],
    queryFn: getTasksOverview,
  })
}