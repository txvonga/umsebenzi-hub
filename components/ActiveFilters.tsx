'use client'

// components/ActiveFilters.tsx
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Icon } from './icons'

const LABELS: Record<string, string> = {
  q: 'Search',
  category: 'Category',
  skills: 'Skills',
  city: 'City',
  availability: 'Availability',
  mode: 'Work mode',
  work_mode: 'Work mode',
  job_type: 'Job type',
  budget_type: 'Payment',
}

const IGNORE = new Set(['page', 'sort'])

export function ActiveFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()
  const entries = [...sp.entries()].filter(([k]) => !IGNORE.has(k) && LABELS[k])

  if (entries.length === 0) return null

  function remove(key: string) {
    const next = new URLSearchParams(sp.toString())
    next.delete(key)
    next.delete('page')
    router.push(`${pathname}?${next.toString()}`, { scroll: false })
  }

  function clearAll() {
    const next = new URLSearchParams()
    const sort = sp.get('sort')
    if (sort) next.set('sort', sort)
    const qs = next.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-live="polite">
      {entries.map(([k, v]) => (
        <button
          key={k}
          type="button"
          onClick={() => remove(k)}
          className="glass group inline-flex min-h-[36px] items-center gap-2 rounded-full px-3.5 text-xs font-medium text-gray-700 transition hover:border-brand/40 dark:text-white/80"
        >
          <span className="text-gray-500 dark:text-gray-400">{LABELS[k]}:</span>
          <span className="text-gray-900 dark:text-white">{v.replace(/_/g, ' ')}</span>
          <Icon name="x" size={12} className="text-gray-400 transition group-hover:text-brand" />
        </button>
      ))}
      <button
        type="button"
        onClick={clearAll}
        className="ml-1 text-xs font-medium text-brand hover:underline"
      >
        Clear all
      </button>
    </div>
  )
}
