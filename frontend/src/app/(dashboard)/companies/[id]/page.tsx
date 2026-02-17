'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Pencil, Users, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCompany } from '@/hooks/use-companies'

export default function CompanyDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { data: company, isLoading } = useCompany(id)

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  if (!company) return (
    <div className="text-center py-16">
      <p className="text-gray-600 dark:text-gray-400">Entreprise introuvable</p>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
            <Link href="/companies"><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
          </Button>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild className="border-gray-300 dark:border-slate-600">
            <Link href={`/companies/${id}/members`}><Users className="mr-2 h-4 w-4" />Membres</Link>
          </Button>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href={`/companies/${id}/edit`}><Pencil className="mr-2 h-4 w-4" />Modifier</Link>
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950 rounded-xl flex items-center justify-center">
            <Building2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{company.name}</h1>
            {company.description && (
              <p className="text-gray-600 dark:text-gray-400 mt-2">{company.description}</p>
            )}
            <div className="mt-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                company.isActive
                  ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400'
                  : 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-400'
              }`}>
                {company.isActive ? 'Actif' : 'Inactif'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
