'use client'

import { FolderOpen, CheckSquare, Users, TrendingUp } from 'lucide-react'
import { WelcomeBanner } from '@/components/dashboard/welcome-banner'
import { StatsCard } from '@/components/dashboard/stats-card'
import { RecentProjects } from '@/components/dashboard/recent-projects'
import { RecentTasks } from '@/components/dashboard/recent-tasks'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { ProjectsChart } from '@/components/dashboard/projects-chart'
import { useDashboardStats, useRecentActivity } from '@/hooks/use-dashboard'
import { useProjects } from '@/hooks/use-projects'
import { useAuthStore } from '@/store/auth-store'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: activities } = useRecentActivity()
  const { data: projects } = useProjects()

  const statsCards = [
    {
      title: 'Projets actifs',
      value: stats?.activeProjects || 0,
      subtitle: `${stats?.totalProjects || 0} projets au total`,
      icon: FolderOpen,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-100 dark:bg-blue-950',
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Tâches terminées',
      value: stats?.completedTasks || 0,
      subtitle: `${stats?.pendingTasks || 0} en attente`,
      icon: CheckSquare,
      iconColor: 'text-green-600 dark:text-green-400',
      iconBg: 'bg-green-100 dark:bg-green-950',
      trend: { value: 8, isPositive: true },
    },
    {
      title: 'Membres',
      value: stats?.totalMembers || 0,
      subtitle: 'Dans toutes les équipes',
      icon: Users,
      iconColor: 'text-purple-600 dark:text-purple-400',
      iconBg: 'bg-purple-100 dark:bg-purple-950',
    },
    {
      title: 'Taux de complétion',
      value: `${stats?.completionRate || 0}%`,
      subtitle: 'Ce mois-ci',
      icon: TrendingUp,
      iconColor: 'text-orange-600 dark:text-orange-400',
      iconBg: 'bg-orange-100 dark:bg-orange-950',
      trend: { value: 5, isPositive: true },
    },
  ]

  if (statsLoading) {
    return (
      <div className="space-y-6">
        <div className="h-40 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <WelcomeBanner
        firstName={user?.firstName}
        totalProjects={stats?.activeProjects}
        pendingTasks={stats?.pendingTasks}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((card) => (
          <StatsCard key={card.title} {...card} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RecentProjects projects={projects?.slice(0, 5) || []} />
          <RecentTasks tasks={[]} />
        </div>
        <div className="space-y-6">
          <ProjectsChart
            data={{
              planning: projects?.filter(p => p.status === 'PLANNING').length || 0,
              inProgress: projects?.filter(p => p.status === 'IN_PROGRESS').length || 0,
              onHold: projects?.filter(p => p.status === 'ON_HOLD').length || 0,
              completed: projects?.filter(p => p.status === 'COMPLETED').length || 0,
              cancelled: projects?.filter(p => p.status === 'CANCELLED').length || 0,
            }}
          />
          <ActivityFeed activities={activities || []} />
        </div>
      </div>
    </div>
  )
}
