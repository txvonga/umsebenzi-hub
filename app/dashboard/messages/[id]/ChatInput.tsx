'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { sendMessage } from '@/lib/actions/messages'
import { useRouter } from 'next/navigation'

export function ChatInput({ receiverId }: { receiverId: string }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    try {
      await sendMessage(receiverId, content)
      setContent('')
      router.refresh()
    } catch (err) {
      alert('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSend} className="flex gap-2">
      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type a message..."
        className="glass-input h-12 flex-1 rounded-xl px-4 text-sm text-gray-900 outline-none dark:text-white"
      />
      <Button type="submit" disabled={loading || !content.trim()}>Send</Button>
    </form>
  )
}
