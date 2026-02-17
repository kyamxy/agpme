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

interface TaskFiltersProps {
  onFilterChange: (filters: { 
    search?: string
    priority?: string
    status?: string 
  }) => void
}

export function TaskFilters({ onFilterChange }: TaskFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Rechercher une tâche..."
          onChange={(e) => onFilterChange({ search: e.target.value })}
          className="pl-10 bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
        />
      </div>

      <Select onValueChange={(value) => onFilterChange({ priority: value })}>
        <SelectTrigger className="w-full sm:w-[180px] bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
          <SelectValue placeholder="Priorité" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <SelectItem value="all">Toutes les priorités</SelectItem>
          <SelectItem value="LOW">Basse</SelectItem>
          <SelectItem value="MEDIUM">Moyenne</SelectItem>
          <SelectItem value="HIGH">Haute</SelectItem>
          <SelectItem value="URGENT">Urgente</SelectItem>
        </SelectContent>
      </Select>

      <Select onValueChange={(value) => onFilterChange({ status: value })}>
        <SelectTrigger className="w-full sm:w-[180px] bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white">
          <SelectValue placeholder="Statut" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <SelectItem value="all">Tous les statuts</SelectItem>
          <SelectItem value="TODO">À faire</SelectItem>
          <SelectItem value="IN_PROGRESS">En cours</SelectItem>
          <SelectItem value="IN_REVIEW">En révision</SelectItem>
          <SelectItem value="DONE">Terminé</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}