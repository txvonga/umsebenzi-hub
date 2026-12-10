'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { submitReview } from '@/lib/actions/reviews'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

export function ReviewForm({ jobId, freelancerId }: { jobId: string, freelancerId: string }) {
  const [loading, setLoading] = useState(false)
  const [rating, setRating] = useState(5)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    formData.set('rating', rating.toString())
    formData.set('job_id', jobId)
    formData.set('freelancer_id', freelancerId)

    try {
      await submitReview(formData)
      toast('Review submitted successfully!', 'success')
    } catch (error) {
      toast('Failed to submit review', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong mt-6 rounded-2xl border-brand/20 p-6 shadow-glass">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Leave a Review</h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">How was your experience working with this freelancer?</p>
      
      <div className="mt-4 flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className={`text-2xl transition ${star <= rating ? 'text-brand' : 'text-gray-300 dark:text-gray-600'}`}
          >
            ★
          </button>
        ))}
      </div>

      <div className="mt-4">
        <textarea
          name="comment"
          rows={3}
          required
          placeholder="Share details of your experience..."
          className="glass-input w-full rounded-xl p-4 text-sm text-gray-900 focus:outline-none dark:text-white"
        />
      </div>

      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Review'}</Button>
      </div>
    </form>
  )
}
