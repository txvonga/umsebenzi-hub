'use client'

import { Icon } from './icons'
import { clsx } from 'clsx'
import { whatsappHref } from '@/lib/phone'

export function WhatsAppButton({
  phone,
  message,
  label = 'Chat on WhatsApp',
  className,
  targetType,
  targetId,
}: {
  phone: string
  message: string
  label?: string
  className?: string
  targetType?: 'job' | 'freelancer'
  targetId?: string
}) {
  const handleClick = () => {
    if (targetType && targetId) {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetType, targetId, eventType: 'whatsapp' }),
      }).catch(console.error)
    }
  }

  return (
    <a
      href={whatsappHref(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={clsx(
        'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5',
        'font-typewriter text-sm font-bold uppercase tracking-[0.08em] text-white',
        'transition hover:bg-[#20BD5A]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
        'focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950',
        className
      )}
    >
      <Icon name="whatsapp" size={18} />
      {label}
    </a>
  )
}
