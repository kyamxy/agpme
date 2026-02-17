'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CompanyForm } from '@/components/companies/company-form'
import { useCompany, useUpdateCompany } from '@/hooks/use-companies'
import type { CompanyFormData } from '@/lib/validations/company'

export default function EditCompanyPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { data: company, isLoading } = useCompany(id)
  const updateCompany = useUpdateCompany()

  const onSubmit = async (data: CompanyFormData) => {
    await updateCompany.mutateAsync({ id, data })
    router.push(`/companies/${id}`)
  }

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
          <Link href={`/companies/${id}`}><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
        </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Modifier l'entreprise</h1>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <CompanyForm company={company} onSubmit={onSubmit} isSubmitting={updateCompany.isPending} />
      </div>
    </div>
  )
}
