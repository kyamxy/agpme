'use client'

import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCompanies } from '@/hooks/use-companies'

interface ProjectFiltersProps {
  onFilterChange: (filters: {
    search?: string
    status?: string
    companyId?: string
  }) => void
}

export function ProjectFilters({ onFilterChange }: ProjectFiltersProps) {
  const { data: companies } = useCompanies()

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Rechercher un projet..."
          onChange={(e) => onFilterChange({ search: e.target.value })}
          className="pl-10 bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
      </div>

      <Select onValueChange={(value) => onFilterChange({ status: value })}>
        <SelectTrigger className="w-full sm:w-[180px] bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
          <SelectValue placeholder="Statut" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <SelectItem value="all">Tous les statuts</SelectItem>
          <SelectItem value="PLANNING">Planification</SelectItem>
          <SelectItem value="IN_PROGRESS">En cours</SelectItem>
          <SelectItem value="ON_HOLD">En pause</SelectItem>
          <SelectItem value="COMPLETED">Terminé</SelectItem>
          <SelectItem value="CANCELLED">Annulé</SelectItem>
        </SelectContent>
      </Select>

      <Select onValueChange={(value) => onFilterChange({ companyId: value })}>
        <SelectTrigger className="w-full sm:w-[180px] bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
          <SelectValue placeholder="Entreprise" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <SelectItem value="all">Toutes les entreprises</SelectItem>
          {(companies || []).map((company) => (
            <SelectItem key={company.id} value={company.id}>
              {company.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
