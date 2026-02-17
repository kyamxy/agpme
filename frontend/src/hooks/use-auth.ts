'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'
import * as authApi from '@/lib/api/auth'
import type { LoginCredentials, RegisterData } from '@/types'

export function useAuth() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading, setUser, setLoading, logout: logoutStore } = useAuthStore()

  const login = async (credentials: LoginCredentials) => {
    try {
      setLoading(true)
      const { user } = await authApi.login(credentials)
      setUser(user)
      router.push('/dashboard')
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (data: RegisterData) => {
    try {
      setLoading(true)
      const { user } = await authApi.register(data)
      setUser(user)
      router.push('/dashboard')
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
      logoutStore()
      router.push('/login')
    } catch (error) {
      logoutStore()
      router.push('/login')
    }
  }

  const checkAuth = async () => {
    try {
      setLoading(true)
      const user = await authApi.getCurrentUser()
      setUser(user)
    } catch (error) {
      logoutStore()
    } finally {
      setLoading(false)
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    checkAuth,
  }
}
