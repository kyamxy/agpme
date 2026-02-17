'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatRelativeTime } from '@/lib/date-utils'
import type { RecentActivity } from '@/lib/api/dashboard'
import {
  FolderOpen,
  CheckSquare,
  UserPlus,
  RefreshCw,
} from 'lucide-react'

interface ActivityFeedProps {
  activities: RecentActivity[]
}

const activityIcons = {
  PROJECT_CREATED: FolderOpen,
  TASK_COMPLETED: CheckSquare,
  MEMBER_ADDED: UserPlus,
  PROJECT_UPDATED: RefreshCw,
}

const activityColors = {
  PROJECT_CREATED: 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  TASK_COMPLETED: 'bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400',
  MEMBER_ADDED: 'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400',
  PROJECT_UPDATED: 'bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400',
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
  }

  return (
    <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
      <CardHeader className="pb-4 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Activité récente
        </h2>
      </CardHeader>

      <CardContent className="p-0">
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              Aucune activité récente
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-slate-700">
            {activities.map((activity) => {
              const Icon = activityIcons[activity.type] || RefreshCw
              const colorClass = activityColors[activity.type] || activityColors.PROJECT_UPDATED

              return (
                <div key={activity.id} className="flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 dark:text-white">
                      {activity.message}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Avatar className="w-5 h-5">
                        <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400 text-xs">
                          {getInitials(activity.user.firstName, activity.user.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.user.firstName} {activity.user.lastName}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        · {formatRelativeTime(activity.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}