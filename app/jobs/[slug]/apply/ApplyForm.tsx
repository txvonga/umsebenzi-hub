'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitProposal } from '@/lib/actions/proposals'
import { Button } from '@/components/ui/Button'

export function ApplyForm({ jobId }: { jobId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    
    try {
      await submitProposal(formData)
      router.push('/dashboard/proposals')
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong space-y-6 rounded-3xl p-8 shadow-glass">
      <input type="hidden" name="job_id" value={jobId} />
      
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">{error}</div>}

      <div>
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cover Letter</label>
        <textarea
          name="cover_letter"
          rows={6}
          required
          minLength={50}
          placeholder="Explain why you are the best fit for this job. Mention your relevant experience..."
          className="glass-input mt-2 w-full rounded-xl p-4 text-sm text-gray-900 focus:outline-none dark:text-white"
        />
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Minimum 50 characters.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Proposed Rate</label>
          <input name="proposed_rate" type="number" required min="1" placeholder="e.g. 200" className="glass-input mt-2 h-11 w-full rounded-xl px-4 text-sm text-gray-900 focus:outline-none dark:text-white" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Currency</label>
          <select name="currency" required className="glass-input mt-2 h-11 w-full rounded-xl px-4 text-sm text-gray-900 focus:outline-none dark:text-white">
            <option value="USD">USD ($)</option>
            <option value="ZiG">ZiG</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end border-t border-gray-200/60 pt-6 dark:border-white/10">
        <Button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Proposal'}
        </Button>
      </div>
    </form>
  )
}
