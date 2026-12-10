'use client'

import { useState } from 'react'
import { useSession } from '@/lib/auth-client'
import { useRouter, usePathname } from 'next/navigation'
import { toggleSaveItem } from '@/lib/actions/saved'

export function SaveButton({ itemType, itemId, initialSaved = false }: { itemType: 'job' | 'freelancer', itemId: string, initialSaved?: boolean }) {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [saved, setSaved] = useState(initialSaved)
  const [loading, setLoading] = useState(false)

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!session) {
      router.push(`/login?redirect=${pathname}`)
      return
    }

    setLoading(true)
    try {
      const result = await toggleSaveItem(itemType, itemId)
      setSaved(result.saved)
    } catch (error) {
      console.error('Failed to save', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      aria-label={saved ? 'Remove from saved' : 'Save item'}
      className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-white active:scale-95 dark:border-white/10 dark:bg-black/50 dark:hover:bg-black ${
        saved ? 'text-brand' : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
      </svg>
    </button>
  )
}
