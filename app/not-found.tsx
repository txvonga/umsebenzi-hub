import Link from 'next/link'
import { LinkButton } from '@/components/ui/Button'
import { LogoMark } from '@/components/Logo'

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="glass-strong w-full max-w-xl rounded-3xl p-10 text-center shadow-glass">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-brand/10">
          <LogoMark size={56} />
        </div>
        <h1 className="mt-8 font-display text-3xl text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 font-typewriter text-gray-500 dark:text-gray-400">
          The page you were looking for isn&apos;t here. It may have moved, or the link might be
          broken.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/">Back to home</LinkButton>
          <LinkButton href="/jobs" variant="secondary">
            Browse jobs
          </LinkButton>
        </div>
        <p className="mt-8 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Need help?{' '}
          <Link href="/contact" className="font-medium text-brand hover:underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
