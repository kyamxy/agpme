import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export default function ResetPasswordPage() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Réinitialiser le mot de passe
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Entrez votre email pour recevoir un lien
        </p>
      </div>
      <ResetPasswordForm />
    </div>
  )
}