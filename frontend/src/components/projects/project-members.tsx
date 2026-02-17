'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MoreVertical, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { ProjectMember } from '@/types'

interface ProjectMembersProps {
  members: ProjectMember[]
  onRemove?: (userId: string) => void
}

export function ProjectMembers({ members, onRemove }: ProjectMembersProps) {
  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Membres de l'équipe
      </h3>

      {members.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400 text-center py-8">
          Aucun membre dans ce projet
        </p>
      ) : (
        <div className="space-y-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-slate-900 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar className="bg-blue-100 dark:bg-blue-950">
                  <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400 font-semibold">
                    {getInitials(member.user.firstName, member.user.lastName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {member.user.firstName} {member.user.lastName}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {member.user.email}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className="bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300 border-0">
                  {member.role}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
                    <DropdownMenuItem
                      onClick={() => onRemove?.(member.user.id)}
                      className="text-red-600 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Retirer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}