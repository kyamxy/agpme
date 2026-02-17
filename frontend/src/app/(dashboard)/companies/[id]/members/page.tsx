'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MembersTable } from '@/components/companies/members-table'
import { AddMemberDialog } from '@/components/companies/add-member-dialog'
import { useCompany, useCompanyMembers, useAddCompanyMember, useRemoveCompanyMember, useUpdateMemberRole } from '@/hooks/use-companies'

export default function CompanyMembersPage() {
  const params = useParams()
  const id = params.id as string
  const { data: company } = useCompany(id)
  const { data: members, isLoading } = useCompanyMembers(id)
  const addMember = useAddCompanyMember()
  const removeMember = useRemoveCompanyMember()
  const updateRole = useUpdateMemberRole()

  if (isLoading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="text-gray-600 dark:text-gray-400">
            <Link href={`/companies/${id}`}><ArrowLeft className="mr-2 h-4 w-4" />Retour</Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Membres</h1>
            <p className="text-gray-600 dark:text-gray-400">{company?.name}</p>
          </div>
        </div>
        <AddMemberDialog
          onAdd={async (data) => {
            await addMember.mutateAsync({ companyId: id, ...data })
          }}
        />
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
        <MembersTable
          members={members || []}
          onRoleChange={async (userId, role) => {
            await updateRole.mutateAsync({ companyId: id, userId, role })
          }}
          onRemove={async (userId) => {
            await removeMember.mutateAsync({ companyId: id, userId })
          }}
        />
      </div>
    </div>
  )
}
