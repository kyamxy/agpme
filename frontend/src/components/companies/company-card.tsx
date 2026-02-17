'use client'

import Link from 'next/link'
import { Building2, Users, MoreVertical, Pencil, Trash2, Eye } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import type { Company } from '@/types'

interface CompanyCardProps {
  company: Company
  onDelete?: (id: string) => void
}

export function CompanyCard({ company, onDelete }: CompanyCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
              {company.name}
            </h3>
            {company.isActive ? (
              <Badge className="mt-1 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 border-0">
                Actif
              </Badge>
            ) : (
              <Badge className="mt-1 bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400 border-0">
                Inactif
              </Badge>
            )}
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href={`/companies/${company.id}`}>
                <Eye className="mr-2 h-4 w-4" />
                Voir détails
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href={`/companies/${company.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                Modifier
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete?.(company.id)}
              className="text-red-600 dark:text-red-400 cursor-pointer"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {company.description || 'Aucune description'}
        </p>
      </CardContent>

      <CardFooter className="flex justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
        <Button variant="outline" size="sm" asChild className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300">
          <Link href={`/companies/${company.id}`}>
            Voir détails
          </Link>
        </Button>
        <Button variant="outline" size="sm" asChild className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300">
          <Link href={`/companies/${company.id}/members`}>
            <Users className="mr-2 h-4 w-4" />
            Membres
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}