'use client'

import { useEffect } from 'react'
import { Button, LinkButton } from '@/components/ui/Button'
import { Icon } from '@/components/icons'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="glass-strong w-full max-w-xl rounded-3xl p-10 text-center shadow-glass">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400">
          <Icon name="alert" size={40} />
        </div>
        <h1 className="mt-8 font-display text-3xl text-gray-900 dark:text-white">
          Something went wrong
        </h1>
        <p className="mt-3 font-typewriter text-gray-500 dark:text-gray-400">
          Please try again. If the problem continues, refresh the page or come back in a few
          minutes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={() => reset()}>Try again</Button>
          <LinkButton href="/" variant="secondary">
            Back to home
          </LinkButton>
        </div>
      </div>
    </div>
  )
}
