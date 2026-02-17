'use client'

import { BarChart3, TrendingUp, CheckSquare, FolderOpen, Users, Clock } from 'lucide-react'
import { useCompanies } from '@/hooks/use-companies'
import { useProjects } from '@/hooks/use-projects'
import { useDashboardStats } from '@/hooks/use-dashboard'

function StatBlock({ label, value, icon: Icon, color }: {
  label: string
  value: string | number
  icon: any
  color: string
}) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      </div>
    </div>
  )
}

export default function ReportsPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: projects } = useProjects()
  const { data: companies } = useCompanies()

  const statusCounts = {
    PLANNING: projects?.filter(p => p.status === 'PLANNING').length || 0,
    IN_PROGRESS: projects?.filter(p => p.status === 'IN_PROGRESS').length || 0,
    ON_HOLD: projects?.filter(p => p.status === 'ON_HOLD').length || 0,
    COMPLETED: projects?.filter(p => p.status === 'COMPLETED').length || 0,
    CANCELLED: projects?.filter(p => p.status === 'CANCELLED').length || 0,
  }

  const total = projects?.length || 1

  const statusConfig = [
    { key: 'PLANNING', label: 'Planification', color: 'bg-blue-500', textColor: 'text-blue-600 dark:text-blue-400' },
    { key: 'IN_PROGRESS', label: 'En cours', color: 'bg-green-500', textColor: 'text-green-600 dark:text-green-400' },
    { key: 'ON_HOLD', label: 'En pause', color: 'bg-orange-500', textColor: 'text-orange-600 dark:text-orange-400' },
    { key: 'COMPLETED', label: 'Terminés', color: 'bg-gray-400', textColor: 'text-gray-600 dark:text-gray-400' },
    { key: 'CANCELLED', label: 'Annulés', color: 'bg-red-400', textColor: 'text-red-600 dark:text-red-400' },
  ]

  if (statsLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Rapports</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Vue d'ensemble de votre activité</p>
      </div>

      {/* Stats globales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatBlock label="Total Projets" value={stats?.totalProjects || 0}
          icon={FolderOpen} color="bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400" />
        <StatBlock label="Projets Actifs" value={stats?.activeProjects || 0}
          icon={TrendingUp} color="bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400" />
        <StatBlock label="Tâches Terminées" value={stats?.completedTasks || 0}
          icon={CheckSquare} color="bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400" />
        <StatBlock label="Tâches en Attente" value={stats?.pendingTasks || 0}
          icon={Clock} color="bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400" />
        <StatBlock label="Membres" value={stats?.totalMembers || 0}
          icon={Users} color="bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400" />
        <StatBlock label="Taux de Complétion" value={`${stats?.completionRate || 0}%`}
          icon={BarChart3} color="bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400" />
      </div>

      {/* Répartition projets */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Répartition des Projets par Statut
        </h2>
        <div className="space-y-4">
          {statusConfig.map(({ key, label, color, textColor }) => {
            const count = statusCounts[key as keyof typeof statusCounts]
            const pct = Math.round((count / total) * 100)
            return (
              <div key={key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
                  <span className={`text-sm font-semibold ${textColor}`}>{count} ({pct}%)</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full ${color} transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Entreprises */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Entreprises ({companies?.length || 0})
        </h2>
        {(companies || []).length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">Aucune entreprise</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(companies || []).map(company => {
              const companyProjects = projects?.filter(p => p.companyId === company.id) || []
              return (
                <div key={company.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{company.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {companyProjects.length} projet(s)
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    company.isActive
                      ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400'
                      : 'bg-gray-100 text-gray-600 dark:bg-slate-600 dark:text-gray-400'
                  }`}>
                    {company.isActive ? 'Actif' : 'Inactif'}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
