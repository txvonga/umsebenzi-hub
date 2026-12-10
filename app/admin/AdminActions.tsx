'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { updateJobStatus, updateFreelancerStatus, toggleUserVerification } from '@/lib/actions/admin'
import { useToast } from '@/components/ui/Toaster'
import { useRouter } from 'next/navigation'

export function AdminActions({
  id,
  type,
  userId,
  isVerified
}: {
  id: string,
  type: 'job' | 'freelancer',
  userId?: string,
  isVerified?: boolean
}) {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleAction = async (status: 'approved' | 'rejected') => {
    setLoading(true)
    try {
      if (type === 'job') await updateJobStatus(id, status)
      else await updateFreelancerStatus(id, status)
      toast(`Successfully ${status} ${type}`, 'success')
      router.refresh()
    } catch (error) {
      toast(`Failed to update ${type}`, 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async () => {
    if (!userId) return
    setLoading(true)
    try {
      await toggleUserVerification(userId, isVerified || false)
      toast(`Successfully ${isVerified ? 'removed verification' : 'verified'} user`, 'success')
      router.refresh()
    } catch (error) {
      toast('Failed to update verification', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-200/50 pt-4 dark:border-white/10">
      <Button size="sm" onClick={() => handleAction('approved')} disabled={loading}>
        {loading ? '...' : 'Approve'}
      </Button>
      <Button size="sm" variant="secondary" onClick={() => handleAction('rejected')} disabled={loading} className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20">
        Reject
      </Button>
      {type === 'freelancer' && userId && (
        <Button size="sm" variant="secondary" onClick={handleVerify} disabled={loading} className={isVerified ? 'text-gray-500' : 'text-brand'}>
          {isVerified ? 'Remove Verification' : 'Verify User'}
        </Button>
      )}
    </div>
  )
}
