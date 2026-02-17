import { apiClient, handleApiError } from '@/lib/api-client'
import type { 
  Company, 
  CreateCompanyDto, 
  UpdateCompanyDto,
  CompanyUser,
  Role
} from '@/types'

// ============================================================================
// COMPANIES CRUD
// ============================================================================

export const getCompanies = async (): Promise<Company[]> => {
  try {
    const response = await apiClient.get<Company[]>('/companies')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const getCompany = async (id: string): Promise<Company> => {
  try {
    const response = await apiClient.get<Company>(`/companies/${id}`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const createCompany = async (data: CreateCompanyDto): Promise<Company> => {
  try {
    const response = await apiClient.post<Company>('/companies', data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateCompany = async (id: string, data: UpdateCompanyDto): Promise<Company> => {
  try {
    const response = await apiClient.patch<Company>(`/companies/${id}`, data)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const deleteCompany = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/companies/${id}`)
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// ============================================================================
// MEMBERS MANAGEMENT
// ============================================================================

export const getCompanyMembers = async (companyId: string): Promise<CompanyUser[]> => {
  try {
    const response = await apiClient.get<CompanyUser[]>(`/companies/${companyId}/members`)
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const addCompanyMember = async (
  companyId: string, 
  userId: string, 
  role: Role
): Promise<CompanyUser> => {
  try {
    const response = await apiClient.post<CompanyUser>(
      `/companies/${companyId}/members`,
      { userId, role }
    )
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const updateMemberRole = async (
  companyId: string,
  userId: string,
  role: Role
): Promise<CompanyUser> => {
  try {
    const response = await apiClient.patch<CompanyUser>(
      `/companies/${companyId}/members/${userId}/role`,
      { role }
    )
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

export const removeMember = async (companyId: string, userId: string): Promise<void> => {
  try {
    await apiClient.delete(`/companies/${companyId}/members/${userId}`)
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}