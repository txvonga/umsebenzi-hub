'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export function ChatMessages({ messages, currentUserId }: { messages: any[], currentUserId: string }) {
  const router = useRouter()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh()
    }, 5000)
    return () => clearInterval(interval)
  }, [router])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="glass-strong flex-1 overflow-y-auto rounded-3xl p-6 shadow-glass flex flex-col gap-4">
      {messages.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 my-auto">Send a message to start the conversation.</p>
      ) : (
        messages.map((m: any) => {
          const isMe = m.sender_id === currentUserId
          return (
            <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                isMe 
                  ? 'bg-brand text-white rounded-br-sm' 
                  : 'bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white rounded-bl-sm'
              }`}>
                {m.content}
              </div>
            </div>
          )
        })
      )}
      <div ref={bottomRef} />
    </div>
  )
}
