'use client'

import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, handleApiError } from '@/lib/api-client'
import type { Notification } from '@/types'

const getNotifications = async (): Promise<Notification[]> => {
  const response = await apiClient.get('/notifications')
  const data = response.data
  return Array.isArray(data) ? data : data?.data || []
}

const markAsRead = async (id: string) => {
  await apiClient.patch(`/notifications/${id}/read`)
}

const markAllAsRead = async () => {
  await apiClient.patch('/notifications/read-all')
}

const deleteNotification = async (id: string) => {
  await apiClient.delete(`/notifications/${id}`)
}

function getTimeAgo(date: string) {
  const now = new Date()
  const then = new Date(date)
  const diff = Math.floor((now.getTime() - then.getTime()) / 1000)
  if (diff < 60) return 'À l\'instant'
  if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`
  if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)}h`
  return `Il y a ${Math.floor(diff / 86400)}j`
}

export default function NotificationsPage() {
  const queryClient = useQueryClient()
  const { data: notifications, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
  })

  const markRead = useMutation({
    mutationFn: markAsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })

  const markAll = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })

  const deleteNotif = useMutation({
    mutationFn: deleteNotification,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })

  const unreadCount = (notifications || []).filter(n => !n.isRead).length

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {unreadCount} non lue(s)
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            onClick={() => markAll.mutate()}
            variant="outline"
            className="border-gray-300 dark:border-slate-600"
          >
            <CheckCheck className="mr-2 h-4 w-4" />
            Tout marquer lu
          </Button>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
        {(notifications || []).length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Aucune notification
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Vous êtes à jour !
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-slate-700">
            {(notifications || []).map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-4 p-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors ${
                  !notif.isRead ? 'bg-blue-50 dark:bg-blue-950/30' : ''
                }`}
              >
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  !notif.isRead ? 'bg-blue-600' : 'bg-transparent'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {notif.title}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                    {notif.message}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    {getTimeAgo(notif.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!notif.isRead && (
                    <button
                      onClick={() => markRead.mutate(notif.id)}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                      title="Marquer comme lu"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotif.mutate(notif.id)}
                    className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
