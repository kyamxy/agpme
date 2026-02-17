'use client'

import Link from 'next/link'
import { Users, Mail, Building2, Plus, ArrowRight } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useCompanies, useCompanyMembers } from '@/hooks/use-companies'

function getInitials(firstName?: string, lastName?: string) {
  return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
}

function getRoleBadgeColor(role: string) {
  switch (role) {
    case 'SUPER_ADMIN': return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400'
    case 'COMPANY_ADMIN': return 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400'
    case 'MANAGER': return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400'
    default: return 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400'
  }
}

function getRoleLabel(role: string) {
  switch (role) {
    case 'SUPER_ADMIN': return 'Super Admin'
    case 'COMPANY_ADMIN': return 'Admin'
    case 'MANAGER': return 'Manager'
    default: return 'Membre'
  }
}

function CompanyTeam({ companyId, companyName }: { companyId: string, companyName: string }) {
  const { data: members, isLoading } = useCompanyMembers(companyId)

  if (isLoading) return (
    <div className="flex items-center justify-center py-8">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
      <div className="p-5 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{companyName}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{members?.length || 0} membres</p>
          </div>
        </div>
        <Button asChild variant="outline" size="sm"
          className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300">
          <Link href={`/companies/${companyId}/members`}>
            <Plus className="mr-1 h-4 w-4" />
            Ajouter
          </Link>
        </Button>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-slate-700">
        {(members || []).length === 0 ? (
          <div className="p-8 text-center">
            <Users className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400 mb-3">Aucun membre dans cette entreprise</p>
            <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href={`/companies/${companyId}/members`}>
                <Plus className="mr-1 h-4 w-4" />
                Ajouter des membres
              </Link>
            </Button>
          </div>
        ) : (
          (members || []).map((member) => (
            <div key={member.id}
              className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-blue-600 text-white font-semibold text-sm">
                  {getInitials(member.user?.firstName, member.user?.lastName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white truncate">
                  {member.user?.firstName} {member.user?.lastName}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 truncate">
                  <Mail className="w-3 h-3 flex-shrink-0" />
                  {member.user?.email}
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(member.role)}`}>
                {getRoleLabel(member.role)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default function TeamPage() {
  const { data: companies, isLoading } = useCompanies()

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Équipe</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Membres de toutes vos entreprises
          </p>
        </div>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
          <Link href="/companies">
            <Building2 className="mr-2 h-4 w-4" />
            Gérer les entreprises
          </Link>
        </Button>
      </div>

      {(companies || []).length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
          <div className="w-20 h-20 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Aucune équipe
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Créez d'abord une entreprise puis ajoutez des membres
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/companies/new">
                <Plus className="mr-2 h-4 w-4" />
                Créer une entreprise
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-gray-300 dark:border-slate-600">
              <Link href="/companies">
                <ArrowRight className="mr-2 h-4 w-4" />
                Voir les entreprises
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {(companies || []).map(company => (
            <CompanyTeam
              key={company.id}
              companyId={company.id}
              companyName={company.name}
            />
          ))}
        </div>
      )}
    </div>
  )
}
