import Link from 'next/link'
import { Icon } from './icons'
import type { Category } from '@/types'

export function CategoryCard({ c }: { c: Category }) {
  return (
    <Link
      href={`/freelancers?category=${c.slug}`}
      className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-gray-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_40px_-12px_rgba(229,62,62,0.15)] dark:border-white/10 dark:bg-[#121212]/60 dark:hover:border-brand/30 dark:hover:shadow-[0_12px_40px_-12px_rgba(229,62,62,0.2)]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand/[0.03] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-white to-gray-50 text-gray-700 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_4px_rgba(0,0,0,0.02)] transition-all duration-300 group-hover:scale-105 group-hover:text-brand dark:from-[#1A1A1A] dark:to-[#121212] dark:text-gray-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        <Icon name={c.icon} size={26} strokeWidth={1.5} />
      </span>
      
      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-base font-semibold text-gray-900 dark:text-white">
          {c.name}
        </span>
        <span className="mt-0.5 block text-sm font-medium text-gray-500 dark:text-gray-400">
          {c.count} {c.count === 1 ? 'professional' : 'professionals'}
        </span>
      </span>
      
      <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors duration-300 group-hover:bg-brand/10 group-hover:text-brand dark:bg-white/5 dark:text-gray-500">
        <Icon name="arrow-right" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}
