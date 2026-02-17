'use client'

import { useCompanyStore } from '@/store/company-store'
import { apiClient } from '@/lib/api-client'
import { Company } from '@/types'
import { useEffect } from 'react'

export const useCurrentCompany = () => {
  const { currentCompany, companies, setCurrentCompany, setCompanies } = useCompanyStore()

  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const response = await apiClient.get<Company[]>('/companies')
        setCompanies(response.data)
        
        // Sélectionner la première entreprise par défaut
        if (response.data.length > 0 && !currentCompany) {
          setCurrentCompany(response.data[0])
        }
      } catch (error) {
        console.error('Failed to load companies:', error)
      }
    }

    loadCompanies()
  }, [currentCompany, setCurrentCompany, setCompanies])

  return {
    currentCompany,
    companies,
    setCurrentCompany,
  }
}