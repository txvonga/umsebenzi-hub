// components/CategoryCard.tsx
import Link from 'next/link'
import { Icon } from './icons'
import type { Category } from '@/types'

export function CategoryCard({ c }: { c: Category }) {
  return (
    <Link
      href={`/freelancers?category=${c.slug}`}
      className="group glass-strong flex items-center gap-4 rounded-2xl p-5 shadow-glass transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_40px_-16px_rgba(229,62,62,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:hover:border-brand/40"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/10 to-brand/5 text-brand transition-transform duration-300 group-hover:scale-105">
        <Icon name={c.icon} size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base font-semibold text-gray-900 dark:text-white">
          {c.name}
        </span>
        <span className="mt-0.5 block text-sm text-gray-500 dark:text-gray-400">
          {c.count} {c.count === 1 ? 'pro' : 'pros'}
        </span>
      </span>
      <Icon
        name="arrow-right"
        size={18}
        className="shrink-0 text-gray-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-brand dark:text-gray-500"
      />
    </Link>
  )
}
