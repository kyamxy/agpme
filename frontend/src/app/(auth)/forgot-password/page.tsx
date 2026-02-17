'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { requestPasswordReset } from '@/lib/api/auth'
import { Loader2, ArrowLeft, CheckCircle } from 'lucide-react'

const schema = z.object({
  email: z.string().email('Email invalide'),
})

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: { email: string }) => {
    try {
      await requestPasswordReset(data.email)
      setSubmitted(true)
    } catch (error) {
      console.error(error)
    }
  }

  if (submitted) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-8 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-950 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Email envoyé !
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Vérifiez votre boîte mail pour réinitialiser votre mot de passe.
        </p>
        <Link href="/login" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
          Retour à la connexion
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Mot de passe oublié
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Entrez votre email pour recevoir un lien de réinitialisation
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-900 dark:text-gray-100">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="ibrahim.kamissoko@example.com"
            {...register('email')}
            className="bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600"
          />
          {errors.email && (
            <p className="text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Envoyer le lien
        </Button>
      </form>
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
        <Link href="/login" className="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center justify-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Retour à la connexion
        </Link>
      </p>
    </div>
  )
}
