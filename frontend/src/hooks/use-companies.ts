'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  getCompanies, 
  getCompany, 
  createCompany, 
  updateCompany, 
  deleteCompany,
  getCompanyMembers,
  addCompanyMember,
  updateMemberRole,
  removeMember
} from '@/lib/api/companies'
import type { 
  CreateCompanyDto, 
  UpdateCompanyDto,
  Role
} from '@/types'

export const useCompanies = () => {
  return useQuery({
    queryKey: ['companies'],
    queryFn: getCompanies,
  })
}

export const useCompany = (id: string) => {
  return useQuery({
    queryKey: ['companies', id],
    queryFn: () => getCompany(id),
    enabled: !!id,
  })
}

export const useCompanyMembers = (companyId: string) => {
  return useQuery({
    queryKey: ['companies', companyId, 'members'],
    queryFn: () => getCompanyMembers(companyId),
    enabled: !!companyId,
  })
}

export const useCreateCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateCompanyDto) => createCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] })
    },
  })
}

export const useUpdateCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCompanyDto }) =>
      updateCompany(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['companies'] })
      queryClient.invalidateQueries({ queryKey: ['companies', variables.id] })
    },
  })
}

export const useDeleteCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] })
    },
  })
}

export const useAddMember = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      companyId, 
      userId, 
      role 
    }: { 
      companyId: string
      userId: string
      role: Role 
    }) => addCompanyMember(companyId, userId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['companies', variables.companyId, 'members'] 
      })
    },
  })
}

export const useUpdateMemberRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      companyId, 
      userId, 
      role 
    }: { 
      companyId: string
      userId: string
      role: Role 
    }) => updateMemberRole(companyId, userId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['companies', variables.companyId, 'members'] 
      })
    },
  })
}

export const useRemoveMember = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ 
      companyId, 
      userId 
    }: { 
      companyId: string
      userId: string 
    }) => removeMember(companyId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['companies', variables.companyId, 'members'] 
      })
    },
  })
}