import { LinkButton } from './ui/Button'
import { Icon } from './icons'

export function ComingSoon({
  title,
  description,
  backHref = '/',
  backLabel = 'Back to home',
}: {
  title: string
  description: string
  backHref?: string
  backLabel?: string
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
        <Icon name="sparkles" size={26} />
      </span>
      <h1 className="mt-6 font-display text-3xl text-gray-900 dark:text-white">{title}</h1>
      <p className="mt-3 font-typewriter text-gray-500 dark:text-gray-400">{description}</p>
      <div className="mt-8">
        <LinkButton href={backHref} variant="secondary">
          {backLabel}
        </LinkButton>
      </div>
    </div>
  )
}
