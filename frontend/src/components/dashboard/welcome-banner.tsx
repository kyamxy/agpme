'use client'

import Link from 'next/link'
import { Plus, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface WelcomeBannerProps {
  firstName?: string
  totalProjects?: number
  pendingTasks?: number
}

export function WelcomeBanner({ firstName, totalProjects, pendingTasks }: WelcomeBannerProps) {
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bonjour'
    if (hour < 18) return 'Bon après-midi'
    return 'Bonsoir'
  }

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 rounded-xl p-8 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 right-20 w-32 h-32 bg-white/5 rounded-full translate-y-1/2"></div>

      <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {getGreeting()}, {firstName || 'Ibrahim'} ! 
          </h1>
          <p className="text-blue-100 text-lg">
            Vous avez{' '}
            <span className="font-semibold text-white">
              {pendingTasks || 0} tâches
            </span>{' '}
            en attente dans{' '}
            <span className="font-semibold text-white">
              {totalProjects || 0} projets
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            asChild
            className="bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow-lg"
          >
            <Link href="/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau projet
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 font-semibold"
          >
            <Link href="/projects">
              Voir les projets
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}