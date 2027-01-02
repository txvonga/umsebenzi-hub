'use client'

// components/FreelancerFilters.tsx
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Icon } from './icons'
import { Button } from './ui/Button'
import { useOverlayBackClose } from '@/lib/hooks/useOverlayBackClose'

const ZIM_CITIES = [
  'Harare',
  'Bulawayo',
  'Mutare',
  'Gweru',
  'Masvingo',
  'Victoria Falls',
  'Chinhoyi',
  'Kwekwe',
]

const WORK_MODES = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'on_site', label: 'On-site' },
] as const

export function FreelancerFilters({
  categories,
}: {
  categories: { slug: string; name: string }[]
}) {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()
  const [open, setOpen] = useState(false)

  const requestClose = useOverlayBackClose(open, () => setOpen(false))

  function commit(patch: Record<string, string | null>) {
    const next = new URLSearchParams(sp.toString())
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    next.delete('page')
    router.push(`${pathname}?${next.toString()}`, { scroll: false })
  }

  const body = (
    <div className="space-y-7">
      <fieldset>
        <legend className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Category
        </legend>
        <div className="mt-3 space-y-1">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-gray-700 transition hover:bg-gray-100/60 dark:text-white/80 dark:hover:bg-white/[0.04]">
            <input
              type="radio"
              name="category"
              checked={!sp.get('category')}
              onChange={() => commit({ category: null })}
              className="h-3.5 w-3.5 accent-brand"
            />
            All categories
          </label>
          {categories.map((c) => (
            <label
              key={c.slug}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-gray-700 transition hover:bg-gray-100/60 dark:text-white/80 dark:hover:bg-white/[0.04]"
            >
              <input
                type="radio"
                name="category"
                checked={sp.get('category') === c.slug}
                onChange={() => commit({ category: c.slug })}
                className="h-3.5 w-3.5 accent-brand"
              />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          City
        </legend>
        <select
          value={sp.get('city') ?? ''}
          onChange={(e) => commit({ city: e.target.value || null })}
          className="glass-input mt-3 h-11 w-full rounded-lg px-3 text-sm text-gray-900 outline-none dark:text-white"
        >
          <option value="">Any city</option>
          {ZIM_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Work mode
        </legend>
        <div className="mt-3 space-y-1">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-gray-700 transition hover:bg-gray-100/60 dark:text-white/80 dark:hover:bg-white/[0.04]">
            <input
              type="radio"
              name="work_mode"
              checked={!sp.get('work_mode')}
              onChange={() => commit({ work_mode: null })}
              className="h-3.5 w-3.5 accent-brand"
            />
            Any
          </label>
          {WORK_MODES.map((m) => (
            <label
              key={m.value}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-gray-700 transition hover:bg-gray-100/60 dark:text-white/80 dark:hover:bg-white/[0.04]"
            >
              <input
                type="radio"
                name="work_mode"
                checked={sp.get('work_mode') === m.value}
                onChange={() => commit({ work_mode: m.value })}
                className="h-3.5 w-3.5 accent-brand"
              />
              {m.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Availability
        </legend>
        <div className="mt-3 space-y-1">
          {(['available', 'busy', 'unavailable'] as const).map((a) => (
            <label
              key={a}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm capitalize text-gray-700 transition hover:bg-gray-100/60 dark:text-white/80 dark:hover:bg-white/[0.04]"
            >
              <input
                type="radio"
                name="availability"
                checked={sp.get('availability') === a}
                onChange={() => commit({ availability: a })}
                className="h-3.5 w-3.5 accent-brand"
              />
              {a}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl px-4 text-sm font-medium text-gray-900 lg:hidden dark:text-white"
      >
        <Icon name="grid" size={16} /> Filters
      </button>

      <aside className="glass-strong hidden rounded-2xl p-6 shadow-glass lg:block">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Filters</h2>
          <button
            type="button"
            onClick={() => router.push(pathname)}
            className="text-xs font-medium text-brand hover:underline"
          >
            Reset
          </button>
        </div>
        {body}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={requestClose}
          />
          <div className="glass-strong absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto overscroll-contain rounded-r-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Filters</h2>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close filters"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            {body}
            <div className="mt-8">
              <Button type="button" className="w-full" onClick={requestClose}>
                Show results
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
