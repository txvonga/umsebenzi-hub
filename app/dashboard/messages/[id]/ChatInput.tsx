'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { sendMessage } from '@/lib/actions/messages'
import { useRouter } from 'next/navigation'
import { useToast } from '@/components/ui/Toaster'

export function ChatInput({ receiverId }: { receiverId: string }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = content.trim()
    if (!trimmed || loading) return
    setLoading(true)
    try {
      await sendMessage(receiverId, trimmed)
      setContent('')
      router.refresh()
      // Keep focus so the mobile keyboard stays open for the next message
      inputRef.current?.focus()
    } catch (err) {
      toast('Failed to send message', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSend} className="flex items-end gap-2">
      <label className="sr-only" htmlFor="chat-message-input">
        Message
      </label>
      <input
        id="chat-message-input"
        ref={inputRef}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type a message…"
        autoComplete="off"
        enterKeyHint="send"
        aria-label="Type a message"
        className="glass-input h-12 min-w-0 flex-1 rounded-xl px-4 text-base text-gray-900 outline-none placeholder:text-gray-400 dark:text-white sm:text-sm"
      />
      <Button
        type="submit"
        size="lg"
        disabled={loading || !content.trim()}
        className="min-w-[96px] shrink-0"
      >
        {loading ? 'Sending…' : 'Send'}
      </Button>
    </form>
  )
}
