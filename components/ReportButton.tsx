'use client'

import { useState } from 'react'
import { submitReport } from '@/lib/actions/safety'
import { Button } from './ui/Button'
import { Icon } from './icons'
import { useToast } from './ui/Toaster'
import { useOverlayBackClose } from '@/lib/hooks/useOverlayBackClose'

export function ReportButton({
  targetType,
  targetId,
}: {
  targetType: 'job' | 'freelancer'
  targetId: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const requestClose = useOverlayBackClose(isOpen, () => setIsOpen(false))

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)

    try {
      await submitReport(formData)
      toast('Thank you. Our admin team will review this shortly.', 'success')
      requestClose()
    } catch (error) {
      toast('Failed to submit report.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 font-typewriter text-sm font-medium text-gray-500 transition-colors hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
      >
        <Icon name="alert" size={16} /> Report
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="glass-strong max-h-[90dvh] w-full max-w-md overflow-y-auto overscroll-contain rounded-3xl p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg text-gray-900 dark:text-white">
                Report {targetType}
              </h3>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close report dialog"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <Icon name="x" size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="target_type" value={targetType} />
              <input type="hidden" name="target_id" value={targetId} />

              <div>
                <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                  Reason
                </label>
                <select
                  name="reason"
                  required
                  className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                >
                  <option value="">Select a reason...</option>
                  <option value="Scam or Fraud">Scam or Fraud</option>
                  <option value="Asking for payment">Asking for payment</option>
                  <option value="Inappropriate content">Inappropriate content</option>
                  <option value="Fake profile">Fake profile</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                  Details (optional)
                </label>
                <textarea
                  name="details"
                  rows={3}
                  placeholder="Please provide any additional information..."
                  className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-gray-200/60 pt-4 dark:border-white/10 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={requestClose}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                  {loading ? 'Submitting...' : 'Submit report'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
