import { LoginForm } from '@/components/auth/login-form'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-8">
      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Connexion
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Bienvenue ! Connectez-vous à votre compte
        </p>
      </div>
      <LoginForm />
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
        Pas encore de compte ?{' '}
        <Link href="/register" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
          S'inscrire
        </Link>
      </p>
    </div>
  )
}
