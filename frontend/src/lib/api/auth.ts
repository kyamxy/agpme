import { apiClient, handleApiError, tokenManager } from '@/lib/api-client'
import type { AuthResponse, LoginCredentials, RegisterData } from '@/types'

// Login
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials)
    tokenManager.setTokens({
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
    })
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// Register
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>('/auth/register', data)
    tokenManager.setTokens({
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
    })
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// Request Password Reset
export const requestPasswordReset = async (email: string): Promise<void> => {
  try {
    await apiClient.post('/auth/request-password-reset', { email })
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// Reset Password
export const resetPassword = async (token: string, password: string): Promise<void> => {
  try {
    await apiClient.post('/auth/reset-password', { token, password })
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}

// Logout
export const logout = async (): Promise<void> => {
  try {
    await apiClient.post('/auth/logout')
    tokenManager.clearTokens()
  } catch (error) {
    tokenManager.clearTokens()
  }
}

// Get Current User
export const getCurrentUser = async () => {
  try {
    const response = await apiClient.get('/auth/me')
    return response.data
  } catch (error) {
    throw new Error(handleApiError(error))
  }
}
