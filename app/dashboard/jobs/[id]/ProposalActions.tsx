'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { updateProposalStatus } from '@/lib/actions/proposals'
import { useRouter } from 'next/navigation'
import { useToast } from '@/components/ui/Toaster'

export function ProposalActions({ proposalId, currentStatus }: { proposalId: string, currentStatus: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleAction = async (status: 'shortlisted' | 'accepted' | 'declined') => {
    setLoading(true)
    try {
      await updateProposalStatus(proposalId, status)
      toast(`Proposal marked as ${status}`, 'success')
      router.refresh()
    } catch (error) {
      toast('Failed to update status', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (currentStatus === 'accepted' || currentStatus === 'declined') {
    return (
      <div className="mt-4 border-t border-gray-100 pt-4 dark:border-white/10">
        <p className={`text-sm font-medium capitalize ${
          currentStatus === 'accepted' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
        }`}>Proposal {currentStatus}</p>
      </div>
    )
  }

  return (
    <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4 dark:border-white/10">
      <Button size="sm" onClick={() => handleAction('accepted')} disabled={loading}>Accept</Button>
      <Button size="sm" variant="secondary" onClick={() => handleAction('shortlisted')} disabled={loading}>Shortlist</Button>
      <Button size="sm" variant="secondary" onClick={() => handleAction('declined')} disabled={loading} className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20">Decline</Button>
    </div>
  )
}
