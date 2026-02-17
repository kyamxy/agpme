'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Search, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CompanyCard } from '@/components/companies/company-card'
import { DeleteCompanyDialog } from '@/components/companies/delete-company-dialog'
import { useCompanies, useDeleteCompany } from '@/hooks/use-companies'

export default function CompaniesPage() {
  const { data: companies, isLoading } = useCompanies()
  const deleteCompany = useDeleteCompany()
  const [search, setSearch] = useState('')
  const [deleteDialog, setDeleteDialog] = useState({ open: false, companyId: '', companyName: '' })

  const filtered = companies?.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))

  const confirmDelete = async () => {
    try {
      await deleteCompany.mutateAsync(deleteDialog.companyId)
      setDeleteDialog({ open: false, companyId: '', companyName: '' })
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Entreprises</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Gérez vos entreprises et leurs membres</p>
          </div>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/companies/new"><Plus className="mr-2 h-4 w-4" />Nouvelle entreprise</Link>
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600" />
        </div>
        {filtered?.length === 0 ? (
          <div className="text-center py-16">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Aucune entreprise</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Créez votre première entreprise</p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/companies/new"><Plus className="mr-2 h-4 w-4" />Créer une entreprise</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered?.map(company => (
              <CompanyCard key={company.id} company={company}
                onDelete={(id) => {
                  const c = companies?.find(c => c.id === id)
                  if (c) setDeleteDialog({ open: true, companyId: id, companyName: c.name })
                }}
              />
            ))}
          </div>
        )}
      </div>
      <DeleteCompanyDialog
        open={deleteDialog.open}
        onOpenChange={open => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={confirmDelete}
        companyName={deleteDialog.companyName}
      />
    </>
  )
}
