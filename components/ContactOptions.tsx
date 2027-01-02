'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from '@/lib/auth-client'
import { Icon } from './icons'
import { Button } from './ui/Button'
import { whatsappHref } from '@/lib/phone'
import { sendMessage } from '@/lib/actions/messages'
import { useToast } from './ui/Toaster'
import { useOverlayBackClose } from '@/lib/hooks/useOverlayBackClose'

export function ContactOptions({
  targetId,
  targetName,
  phone,
  email,
  contextTitle,
  contextUrl,
}: {
  targetId: string
  targetName: string
  phone: string | null
  email: string | null
  contextTitle: string
  contextUrl: string
}) {
  const router = useRouter()
  const { data: session } = useSession()
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const [success, setSuccess] = useState(false)

  const requestClose = useOverlayBackClose(isOpen, () => setIsOpen(false))

  const defaultMessage = `Hi ${targetName}, I found your listing "${contextTitle}" on Umsebenzi Hub (${contextUrl}). I'd like to discuss this with you.`

  const handleOpenMessage = () => {
    if (!session) {
      router.push(`/login?redirect=/dashboard/messages/${targetId}`)
      return
    }
    if (session.user.id === targetId) {
      toast('You cannot message yourself.', 'error')
      return
    }
    setIsOpen(true)
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await sendMessage(targetId, content)
      setSuccess(true)
      setTimeout(() => {
        requestClose()
        setSuccess(false)
        setContent('')
        router.push(`/dashboard/messages/${targetId}`)
      }, 1500)
    } catch (err) {
      toast('Failed to send message.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {phone && (
          <a
            href={whatsappHref(phone, defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] sm:flex-none"
          >
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        )}

        {email && (
          <a
            href={`mailto:${email}?subject=Regarding: ${contextTitle}&body=${encodeURIComponent(defaultMessage)}`}
            className="glass inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:border-brand/40 sm:flex-none dark:text-white"
          >
            <Icon name="mail" size={18} /> Email
          </a>
        )}

        <button
          type="button"
          onClick={handleOpenMessage}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#C53030] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:flex-none"
        >
          <Icon name="message-square" size={18} /> Message
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="glass-strong max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg text-gray-900 dark:text-white">
                Message {targetName}
              </h3>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close message dialog"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <Icon name="x" size={20} />
              </button>
            </div>

            {success ? (
              <div className="rounded-xl bg-green-50 p-6 text-center font-typewriter text-sm font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
                Message sent. Redirecting to chat...
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                    Your message
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={5}
                    required
                    placeholder="Write your message here..."
                    className="glass-input mt-1 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                  />
                </div>
                <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={requestClose}
                    className="w-full sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || !content.trim()}
                    className="w-full sm:w-auto"
                  >
                    {loading ? 'Sending...' : 'Send message'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
