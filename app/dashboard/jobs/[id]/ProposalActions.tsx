'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { updateProposalStatus } from '@/lib/actions/proposals'
import { useToast } from '@/components/ui/Toaster'

export function ProposalActions({
  proposalId,
  currentStatus,
}: {
  proposalId: string
  currentStatus: string
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState<'accepted' | 'declined' | null>(null)

  const handle = async (status: 'accepted' | 'declined') => {
    setLoading(status)
    try {
      await updateProposalStatus(proposalId, status)
      toast(
        status === 'accepted'
          ? 'Proposal approved. The freelancer has been notified.'
          : 'Proposal declined.',
        'success'
      )
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Failed to update proposal', 'error')
    } finally {
      setLoading(null)
    }
  }

  if (currentStatus === 'accepted') {
    return (
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-black/10 pt-4 dark:border-white/10">
        <span className="rounded-full bg-green-100 px-3 py-1 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] text-green-700 dark:bg-green-900/30 dark:text-green-400">
          Approved
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => handle('declined')}
          disabled={!!loading}
          className="text-red-600 dark:text-red-400"
        >
          {loading === 'declined' ? '...' : 'Decline instead'}
        </Button>
      </div>
    )
  }

  if (currentStatus === 'declined') {
    return (
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-black/10 pt-4 dark:border-white/10">
        <span className="rounded-full bg-gray-100 px-3 py-1 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] text-gray-600 dark:bg-white/10 dark:text-gray-400">
          Declined
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => handle('accepted')}
          disabled={!!loading}
        >
          {loading === 'accepted' ? '...' : 'Approve'}
        </Button>
      </div>
    )
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t border-black/10 pt-4 dark:border-white/10">
      <Button size="sm" onClick={() => handle('accepted')} disabled={!!loading}>
        {loading === 'accepted' ? '...' : 'Approve'}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => handle('declined')}
        disabled={!!loading}
        className="text-red-600 dark:text-red-400"
      >
        {loading === 'declined' ? '...' : 'Decline'}
      </Button>
    </div>
  )
}
