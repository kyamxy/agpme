'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CompanyForm } from '@/components/companies/company-form'
import { useCreateCompany } from '@/hooks/use-companies'
import type { CompanyFormData } from '@/lib/validations/company'

export default function NewCompanyPage() {
  const router = useRouter()
  const createCompany = useCreateCompany()

  const onSubmit = async (data: CompanyFormData) => {
    await createCompany.mutateAsync(data)
    router.push('/companies')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
          <Link href="/companies"><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
        </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Nouvelle entreprise</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Créez une nouvelle entreprise</p>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
        <CompanyForm onSubmit={onSubmit} isSubmitting={createCompany.isPending} />
      </div>
    </div>
  )
}
