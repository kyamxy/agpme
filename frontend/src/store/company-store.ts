import { create } from 'zustand'
import { Company } from '@/types'

interface CompanyState {
  currentCompany: Company | null
  companies: Company[]
  
  // Actions
  setCurrentCompany: (company: Company | null) => void
  setCompanies: (companies: Company[]) => void
}

export const useCompanyStore = create<CompanyState>((set) => ({
  currentCompany: null,
  companies: [],

  setCurrentCompany: (company) => set({ currentCompany: company }),
  setCompanies: (companies) => set({ companies }),
}))