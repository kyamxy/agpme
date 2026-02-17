'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface ProjectsChartProps {
  data?: {
    planning: number
    inProgress: number
    onHold: number
    completed: number
    cancelled: number
  }
}

export function ProjectsChart({ data }: ProjectsChartProps) {
  const stats = data || {
    planning: 0,
    inProgress: 0,
    onHold: 0,
    completed: 0,
    cancelled: 0,
  }

  const total = Object.values(stats).reduce((a, b) => a + b, 0)

  const items = [
    { label: 'Planification', value: stats.planning, color: 'bg-blue-500', textColor: 'text-blue-700 dark:text-blue-400' },
    { label: 'En cours', value: stats.inProgress, color: 'bg-green-500', textColor: 'text-green-700 dark:text-green-400' },
    { label: 'En pause', value: stats.onHold, color: 'bg-orange-500', textColor: 'text-orange-700 dark:text-orange-400' },
    { label: 'Terminé', value: stats.completed, color: 'bg-gray-400', textColor: 'text-gray-700 dark:text-gray-400' },
    { label: 'Annulé', value: stats.cancelled, color: 'bg-red-500', textColor: 'text-red-700 dark:text-red-400' },
  ]

  return (
    <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
      <CardHeader className="pb-4 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Répartition des projets
        </h2>
      </CardHeader>

      <CardContent className="p-6">
        {total === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 dark:text-gray-400">
              Aucun projet disponible
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="flex h-4 rounded-full overflow-hidden gap-0.5">
              {items.map((item) => {
                const percentage = total > 0 ? (item.value / total) * 100 : 0
                return percentage > 0 ? (
                  <div
                    key={item.label}
                    className={`${item.color} transition-all`}
                    style={{ width: `${percentage}%` }}
                    title={`${item.label}: ${item.value}`}
                  />
                ) : null
              })}
            </div>

            {/* Legend */}
            <div className="space-y-3">
              {items.map((item) => {
                const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
                return (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold ${item.textColor}`}>
                        {item.value}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 w-10 text-right">
                        {percentage}%
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Total */}
            <div className="pt-3 border-t border-gray-200 dark:border-slate-700 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Total
              </span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                {total} projets
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}