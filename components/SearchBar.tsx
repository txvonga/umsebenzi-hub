'use client'

// components/SearchBar.tsx
import { useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Icon } from './icons'
import { Button } from './ui/Button'

type SearchCategory = { slug: string; name: string }

export function SearchBar({
  categories,
  basePath = '/freelancers',
}: {
  categories: SearchCategory[]
  basePath?: string
}) {
  const router = useRouter()
  const sp = useSearchParams()
  const isJobs = basePath === '/jobs'
  const thirdKey = isJobs ? 'mode' : 'availability'

  const [q, setQ] = useState(sp.get('q') ?? '')
  const [category, setCategory] = useState(sp.get('category') ?? '')
  const [third, setThird] = useState(sp.get(thirdKey) ?? '')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (category) params.set('category', category)
    if (third) params.set(thirdKey, third)
    router.push(`${basePath}${params.toString() ? `?${params}` : ''}`)
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="glass-strong rounded-2xl p-2 shadow-glass sm:p-2.5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Skill or keyword</span>
          <Icon
            name="search"
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              isJobs
                ? 'Try “developer”, “design”, “remote”…'
                : 'Try “web developer”, “logo”, “bookkeeping”…'
            }
            className="h-11 w-full rounded-xl border border-transparent bg-transparent pl-11 pr-4 font-typewriter text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none dark:text-white dark:placeholder:text-gray-500"
          />
        </label>

        <div className="hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" />

        <label className="relative sm:w-44">
          <span className="sr-only">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none rounded-xl bg-transparent pl-4 pr-9 font-typewriter text-sm text-gray-900 outline-none transition-colors hover:bg-black/[0.03] dark:text-white dark:hover:bg-white/[0.04]"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <Icon
            name="arrow-right"
            size={13}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400"
          />
        </label>

        <div className="hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" />

        <label className="relative sm:w-40">
          <span className="sr-only">{isJobs ? 'Work mode' : 'Availability'}</span>
          <select
            value={third}
            onChange={(e) => setThird(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none rounded-xl bg-transparent pl-4 pr-9 font-typewriter text-sm text-gray-900 outline-none transition-colors hover:bg-black/[0.03] dark:text-white dark:hover:bg-white/[0.04]"
          >
            <option value="">{isJobs ? 'Any work mode' : 'Any availability'}</option>
            {isJobs ? (
              <>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="on_site">On-site</option>
              </>
            ) : (
              <>
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="unavailable">Unavailable</option>
              </>
            )}
          </select>
          <Icon
            name="arrow-right"
            size={13}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400"
          />
        </label>

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="h-11 w-full px-6 text-xs shrink-0 sm:w-auto sm:min-w-[118px]"
        >
          Search
        </Button>
      </div>
    </form>
  )
}
