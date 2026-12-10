// components/Pagination.tsx
import Link from 'next/link'
import { Icon } from './icons'

export function Pagination({
  page,
  hasMore,
  buildHref,
}: {
  page: number
  hasMore: boolean
  buildHref: (page: number) => string
}) {
  if (page === 1 && !hasMore) return null
  return (
    <nav className="mt-12 flex items-center justify-between" aria-label="Pagination">
      {page > 1 ? (
        <Link
          href={buildHref(page - 1)}
          className="glass inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-gray-900 transition hover:border-brand/40 dark:text-white"
        >
          <Icon name="arrow-right" size={14} className="rotate-180" /> Previous
        </Link>
      ) : (
        <span aria-hidden className="min-h-[44px]" />
      )}
      <span className="text-sm text-gray-500 dark:text-gray-400">Page {page}</span>
      {hasMore ? (
        <Link
          href={buildHref(page + 1)}
          className="glass inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-gray-900 transition hover:border-brand/40 dark:text-white"
        >
          Next <Icon name="arrow-right" size={14} />
        </Link>
      ) : (
        <span aria-hidden className="min-h-[44px]" />
      )}
    </nav>
  )
}
