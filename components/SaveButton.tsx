'use client'

import { useState } from 'react'
import { useSession } from '@/lib/auth-client'
import { useRouter, usePathname } from 'next/navigation'
import { toggleSaveItem } from '@/lib/actions/saved'
import { useToast } from './ui/Toaster'
import { Icon } from './icons'

export function SaveButton({ itemType, itemId, initialSaved = false }: { itemType: 'job' | 'freelancer', itemId: string, initialSaved?: boolean }) {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()
  
  const [saved, setSaved] = useState(initialSaved)
  const [loading, setLoading] = useState(false)
  const [showReasons, setShowReasons] = useState(false)

  const handleToggle = async (e: React.MouseEvent, reason?: string) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!session) {
      router.push(`/login?redirect=${pathname}`)
      return
    }

    setLoading(true)
    setShowReasons(false)
    
    try {
      const result = await toggleSaveItem(itemType, itemId, reason)
      setSaved(result.saved)
      if (result.saved) toast('Saved to your list', 'success')
    } catch (error) {
      toast('Failed to save', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="absolute right-4 top-4 z-20">
      <button
        onClick={(e) => {
          if (saved) {
            handleToggle(e)
          } else {
            e.preventDefault()
            e.stopPropagation()
            setShowReasons(!showReasons)
          }
        }}
        disabled={loading}
        aria-label={saved ? 'Remove from saved' : 'Save item'}
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-white active:scale-95 dark:border-white/10 dark:bg-black/50 dark:hover:bg-black ${
          saved ? 'text-brand' : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
        </svg>
      </button>

      {showReasons && (
        <div className="absolute right-0 top-14 w-48 rounded-2xl border border-white/40 bg-white/90 p-2 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#121212]/90 animate-in fade-in zoom-in-95 duration-200">
          <p className="mb-2 px-2 text-xs font-semibold text-gray-500 dark:text-gray-400">Save for...</p>
          <div className="flex flex-col gap-1">
            <button onClick={(e) => handleToggle(e, 'Shortlist')} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5">
              <Icon name="check-badge" size={14} className="text-brand" /> Shortlist
            </button>
            <button onClick={(e) => handleToggle(e, 'Later')} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5">
              <Icon name="grid" size={14} className="text-brand" /> Save for later
            </button>
            <button onClick={(e) => handleToggle(e, 'Inspiring')} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5">
              <Icon name="sparkles" size={14} className="text-brand" /> Inspiring
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
