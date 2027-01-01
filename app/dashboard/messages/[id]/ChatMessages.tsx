'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '@/components/icons'

export function ChatMessages({
  messages,
  currentUserId,
}: {
  messages: any[]
  currentUserId: string
}) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const prevCountRef = useRef(messages.length)
  const [isNearBottom, setIsNearBottom] = useState(true)
  const [hasUnseen, setHasUnseen] = useState(false)

  // Poll for new messages — paused while the tab is hidden (saves battery)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null

    const start = () => {
      if (interval) return
      interval = setInterval(() => {
        if (document.visibilityState === 'visible') router.refresh()
      }, 5000)
    }

    const stop = () => {
      if (interval) {
        clearInterval(interval)
        interval = null
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        router.refresh()
        start()
      } else {
        stop()
      }
    }

    start()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [router])

  // Jump to the latest message on first mount
  useEffect(() => {
    const el = containerRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'auto' })
  }, [])

  // Smart auto-scroll: only pull to bottom when new messages arrive AND
  // the user is already near the bottom (previously it scrolled on every
  // 5-second router.refresh() even if you were reading history)
  useEffect(() => {
    const prev = prevCountRef.current
    const next = messages.length
    if (next > prev) {
      if (isNearBottom) {
        const el = containerRef.current
        if (el) el.scrollTo({ top: el.scrollHeight, behavior: prev === 0 ? 'auto' : 'smooth' })
      } else {
        setHasUnseen(true)
      }
    }
    prevCountRef.current = next
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length])

  const onScroll = () => {
    const el = containerRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 120
    setIsNearBottom(near)
    if (near && hasUnseen) setHasUnseen(false)
  }

  const jumpToLatest = () => {
    const el = containerRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    setHasUnseen(false)
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={containerRef}
        onScroll={onScroll}
        role="log"
        aria-label="Conversation messages"
        className="glass-strong flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain rounded-3xl p-4 shadow-glass sm:p-6"
      >
        {messages.length === 0 ? (
          <p className="my-auto text-center font-typewriter text-sm text-gray-500 dark:text-gray-400">
            Send a message to start the conversation.
          </p>
        ) : (
          messages.map((m: any) => {
            const isMe = m.sender_id === currentUserId
            return (
              <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm [overflow-wrap:anywhere] sm:max-w-[75%] ${
                    isMe
                      ? 'rounded-br-sm bg-brand text-white'
                      : 'rounded-bl-sm bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            )
          })
        )}
      </div>

      {hasUnseen && !isNearBottom && (
        <button
          type="button"
          onClick={jumpToLatest}
          className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-lg transition-colors hover:bg-brand-600"
        >
          New message
          <Icon name="arrow-right" size={14} className="rotate-90" />
        </button>
      )}
    </div>
  )
}
