'use client'

import { MoreVertical, Crown, Shield, User, Trash2 } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import type { CompanyUser } from '@/types'
import { Role } from '@/types'
import { formatRelativeTime } from '@/lib/date-utils'

interface MembersTableProps {
  members: CompanyUser[]
  onUpdateRole?: (userId: string, role: Role) => void
  onRemove?: (userId: string) => void
}

const roleIcons = {
  SUPER_ADMIN: Crown,
  COMPANY_ADMIN: Shield,
  MANAGER: User,
  MEMBER: User,
}

const roleLabels = {
  SUPER_ADMIN: 'Super Admin',
  COMPANY_ADMIN: 'Admin',
  MANAGER: 'Manager',
  MEMBER: 'Membre',
}

const roleColors = {
  SUPER_ADMIN: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400',
  COMPANY_ADMIN: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  MANAGER: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
  MEMBER: 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400',
}

export function MembersTable({ members, onUpdateRole, onRemove }: MembersTableProps) {
  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
  }

  return (
    <div className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
            <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Membre</TableHead>
            <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Email</TableHead>
            <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Rôle</TableHead>
            <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Rejoint le</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-gray-500 dark:text-gray-400 py-8">
                Aucun membre
              </TableCell>
            </TableRow>
          ) : (
            members.map((member) => {
              const RoleIcon = roleIcons[member.role]
              return (
                <TableRow key={member.id} className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50">
                  <TableCell>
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
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">
                    {member.user.email}
                  </TableCell>
                  <TableCell>
                    <Badge className={`${roleColors[member.role]} border-0`}>
                      <RoleIcon className="mr-1 h-3 w-3" />
                      {roleLabels[member.role]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600 dark:text-gray-400">
                    {formatRelativeTime(member.joinedAt)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
                        <DropdownMenuLabel className="text-gray-900 dark:text-gray-100">
                          Changer le rôle
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-gray-200 dark:bg-slate-700" />
                        <DropdownMenuItem
                          onClick={() => onUpdateRole?.(member.user.id, Role.COMPANY_ADMIN)}
                          className="cursor-pointer"
                        >
                          <Shield className="mr-2 h-4 w-4" />
                          Admin
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onUpdateRole?.(member.user.id, Role.MANAGER)}
                          className="cursor-pointer"
                        >
                          <User className="mr-2 h-4 w-4" />
                          Manager
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onUpdateRole?.(member.user.id, Role.MEMBER)}
                          className="cursor-pointer"
                        >
                          <User className="mr-2 h-4 w-4" />
                          Membre
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-gray-200 dark:bg-slate-700" />
                        <DropdownMenuItem
                          onClick={() => onRemove?.(member.user.id)}
                          className="text-red-600 dark:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Retirer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}